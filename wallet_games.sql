-- =========================================================================
-- LoveChain v8: Chuyển xu ảo cho Nối Từ, Rút Gỗ 3D và Gỡ Bom
-- Dùng chung bảng public.wallets sẵn có của Phỏm (phom.sql)
-- Chạy 1 lần trong Supabase SQL Editor (an toàn khi chạy lại nhiều lần)
-- =========================================================================

create table if not exists public.wallets (
  player_id text primary key,
  balance bigint not null default 0 check (balance >= 0),
  last_claim date
);

-- Chuyển xu nguyên tử 1v1 cho Nối Từ & Rút Gỗ 3D
create or replace function public.lc_settle(
  p_from text,
  p_to text,
  p_amount bigint
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_req bigint := greatest(0, coalesce(p_amount, 0));
  v_from_bal bigint := 0;
  v_paid bigint := 0;
begin
  if v_req = 0 or p_from is null or p_to is null or p_from = p_to then
    return jsonb_build_object('ok', true, 'paid', 0);
  end if;

  insert into public.wallets (player_id, balance) values (p_from, 0) on conflict (player_id) do nothing;
  insert into public.wallets (player_id, balance) values (p_to, 0) on conflict (player_id) do nothing;

  perform 1 from public.wallets where player_id = least(p_from, p_to) for update;
  perform 1 from public.wallets where player_id = greatest(p_from, p_to) for update;

  select balance into v_from_bal from public.wallets where player_id = p_from;
  v_paid := least(greatest(v_from_bal, 0), v_req);

  if v_paid > 0 then
    update public.wallets set balance = balance - v_paid where player_id = p_from;
    update public.wallets set balance = balance + v_paid where player_id = p_to;
  end if;

  return jsonb_build_object('ok', true, 'paid', v_paid);
end;
$$;

-- Cộng / trừ xu cho game solo-nhóm (Gỡ Bom)
create or replace function public.lc_adjust_wallet(
  p_player text,
  p_delta bigint
)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_bal bigint;
begin
  insert into public.wallets (player_id, balance)
  values (p_player, 0)
  on conflict (player_id) do nothing;

  update public.wallets
  set balance = greatest(0, balance + coalesce(p_delta, 0))
  where player_id = p_player
  returning balance into v_bal;

  return v_bal;
end;
$$;

grant execute on function public.lc_settle(text, text, bigint) to anon, authenticated;
grant execute on function public.lc_adjust_wallet(text, bigint) to anon, authenticated;
