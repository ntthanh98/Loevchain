-- =========================================================================
-- LoveChain: SQL cho game Phỏm 2 người (phom.html)
-- Chạy 1 lần trong Supabase SQL Editor (an toàn khi chạy lại nhiều lần)
-- =========================================================================

create table if not exists public.wallets (
  player_id text primary key,
  balance bigint not null default 0 check (balance >= 0),
  last_claim date
);

create table if not exists public.phom_rooms (
  code text primary key,
  state jsonb not null,
  version int not null default 1,
  updated_at timestamptz not null default now()
);

-- Bật Realtime cho 2 bảng (bỏ qua nếu đã bật)
do $$
begin
  alter publication supabase_realtime add table public.phom_rooms;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.wallets;
exception when duplicate_object then null;
end $$;

-- Bật RLS + policy mở cho bản web tĩnh (dùng chung publishable key)
alter table public.wallets enable row level security;
alter table public.phom_rooms enable row level security;

drop policy if exists "Allow all on wallets" on public.wallets;
create policy "Allow all on wallets"
  on public.wallets for all
  using (true) with check (true);

drop policy if exists "Allow all on phom_rooms" on public.phom_rooms;
create policy "Allow all on phom_rooms"
  on public.phom_rooms for all
  using (true) with check (true);

-- 1) Nhận thưởng 1.000.000 xu ảo mỗi ngày (tính theo giờ Việt Nam)
create or replace function public.phom_claim(p_player text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_balance bigint;
begin
  insert into public.wallets (player_id, balance, last_claim)
  values (p_player, 1000000, v_today)
  on conflict (player_id) do update
    set balance = case
        when public.wallets.last_claim is distinct from v_today
          then public.wallets.balance + 1000000
        else public.wallets.balance
      end,
      last_claim = case
        when public.wallets.last_claim is distinct from v_today
          then v_today
        else public.wallets.last_claim
      end
  returning balance into v_balance;

  return v_balance;
end;
$$;

-- 2) Vào phòng (khóa dòng FOR UPDATE + tăng version tránh mất dữ liệu)
create or replace function public.phom_join(p_code text, p_player text, p_name text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_room public.phom_rooms%rowtype;
  v_ids jsonb;
  v_names jsonb;
  v_state jsonb;
begin
  select * into v_room
  from public.phom_rooms
  where code = upper(trim(p_code))
  for update;

  if not found then
    return 'missing';
  end if;

  v_state := v_room.state;
  v_ids := coalesce(v_state->'ids', '[]'::jsonb);
  v_names := coalesce(v_state->'names', '[]'::jsonb);

  -- Người cũ vào lại
  if (v_ids->>0 = p_player) or (v_ids->>1 = p_player) then
    return 'ok';
  end if;

  -- Đã đủ 2 người
  if jsonb_array_length(v_ids) >= 2 then
    return 'full';
  end if;

  v_ids := v_ids || jsonb_build_array(p_player);
  v_names := v_names || jsonb_build_array(coalesce(nullif(trim(p_name), ''), 'Người chơi 2'));
  v_state := jsonb_set(v_state, '{ids}', v_ids);
  v_state := jsonb_set(v_state, '{names}', v_names);
  if (v_state->>'phase') = 'lobby' then
    v_state := jsonb_set(v_state, '{phase}', '"bet"'::jsonb);
  end if;

  update public.phom_rooms
  set state = v_state,
      version = v_room.version + 1,
      updated_at = now()
  where code = v_room.code;

  return 'ok';
end;
$$;

-- 3) Ghi nước đi & chuyển xu nguyên tử (kiểm tra version + chống deadlock + trả actual_paid)
create or replace function public.phom_commit(
  p_code text,
  p_version int,
  p_state jsonb,
  p_from text default null,
  p_to text default null,
  p_amount bigint default 0
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_room public.phom_rooms%rowtype;
  v_paid bigint := 0;
  v_req bigint := greatest(0, coalesce(p_amount, 0));
  v_from_bal bigint := 0;
  v_next_state jsonb := p_state;
  v_new_ver int;
begin
  select * into v_room
  from public.phom_rooms
  where code = upper(trim(p_code))
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'reason', 'missing', 'paid', 0);
  end if;

  if v_room.version <> p_version then
    return jsonb_build_object('ok', false, 'reason', 'conflict', 'version', v_room.version, 'paid', 0);
  end if;

  if v_req > 0 and p_from is not null and p_to is not null and p_from <> p_to then
    insert into public.wallets (player_id, balance) values (p_from, 0) on conflict (player_id) do nothing;
    insert into public.wallets (player_id, balance) values (p_to, 0) on conflict (player_id) do nothing;

    -- Khóa 2 ví theo thứ tự alphabet cố định để tránh deadlock
    perform 1 from public.wallets where player_id = least(p_from, p_to) for update;
    perform 1 from public.wallets where player_id = greatest(p_from, p_to) for update;

    select balance into v_from_bal from public.wallets where player_id = p_from;

    v_paid := least(greatest(v_from_bal, 0), v_req);
    if v_paid > 0 then
      update public.wallets set balance = balance - v_paid where player_id = p_from;
      update public.wallets set balance = balance + v_paid where player_id = p_to;
    end if;

    if v_next_state ? 'result' and jsonb_typeof(v_next_state->'result') = 'object' then
      v_next_state := jsonb_set(v_next_state, '{result,paid}', to_jsonb(v_paid), true);
    end if;
  end if;

  v_new_ver := v_room.version + 1;
  update public.phom_rooms
  set state = v_next_state,
      version = v_new_ver,
      updated_at = now()
  where code = v_room.code;

  return jsonb_build_object('ok', true, 'version', v_new_ver, 'paid', v_paid);
end;
$$;

-- Cấp quyền gọi RPC cho publishable key (anon) và authenticated
grant execute on function public.phom_claim(text) to anon, authenticated;
grant execute on function public.phom_join(text, text, text) to anon, authenticated;
grant execute on function public.phom_commit(text, int, jsonb, text, text, bigint) to anon, authenticated;
