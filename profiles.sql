-- =========================================================================
-- LoveChain WebApp: Bảng profiles & đăng nhập bằng Tên + Mã PIN 4 số
-- Chạy 1 lần trong Supabase SQL Editor (an toàn khi chạy lại nhiều lần)
-- =========================================================================

create table if not exists public.profiles (
  player_id text primary key,
  name text not null,
  name_key text not null unique,
  pin_hash text not null,
  avatar text not null default 'cat',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Allow all on profiles" on public.profiles;
create policy "Allow all on profiles"
  on public.profiles for all
  using (true) with check (true);

-- Hàm tạo / đăng nhập tài khoản gọn (Tên + PIN 4 số) để đổi máy vẫn giữ nguyên tên & ví xu
create or replace function public.lc_login(
  p_name text,
  p_pin text,
  p_avatar text default 'cat',
  p_player_id text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := trim(coalesce(p_name, ''));
  v_key text := lower(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'));
  v_pin text := trim(coalesce(p_pin, ''));
  v_hash text;
  v_avt text := coalesce(nullif(trim(p_avatar), ''), 'cat');
  v_prof public.profiles%rowtype;
  v_pid text;
  v_bal bigint := 0;
begin
  if length(v_name) < 2 then
    return jsonb_build_object('ok', false, 'reason', 'short_name');
  end if;
  if v_pin !~ '^\d{4}$' then
    return jsonb_build_object('ok', false, 'reason', 'bad_pin');
  end if;

  v_hash := md5(v_key || ':' || v_pin || ':lovechain_v1');

  select * into v_prof from public.profiles where name_key = v_key;

  if not found then
    v_pid := coalesce(nullif(trim(p_player_id), ''), 'p_' || substr(md5(random()::text || clock_timestamp()::text), 1, 10));
    insert into public.profiles (player_id, name, name_key, pin_hash, avatar, updated_at)
    values (v_pid, v_name, v_key, v_hash, v_avt, now());

    select coalesce(balance, 0) into v_bal from public.wallets where player_id = v_pid;
    return jsonb_build_object(
      'ok', true,
      'mode', 'created',
      'player_id', v_pid,
      'name', v_name,
      'avatar', v_avt,
      'balance', coalesce(v_bal, 0)
    );
  end if;

  if v_prof.pin_hash <> v_hash then
    return jsonb_build_object('ok', false, 'reason', 'wrong_pin');
  end if;

  select coalesce(balance, 0) into v_bal from public.wallets where player_id = v_prof.player_id;
  return jsonb_build_object(
    'ok', true,
    'mode', 'login',
    'player_id', v_prof.player_id,
    'name', v_prof.name,
    'avatar', v_prof.avatar,
    'balance', coalesce(v_bal, 0)
  );
end;
$$;

-- Cập nhật avatar (hoặc tên nếu không trùng) cho tài khoản đã đăng nhập
create or replace function public.lc_update_profile(
  p_player_id text,
  p_avatar text default null,
  p_name text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prof public.profiles%rowtype;
  v_name text;
  v_key text;
  v_avt text;
begin
  select * into v_prof from public.profiles where player_id = p_player_id;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'missing');
  end if;

  v_name := coalesce(nullif(trim(p_name), ''), v_prof.name);
  v_key := lower(regexp_replace(v_name, '\s+', ' ', 'g'));
  v_avt := coalesce(nullif(trim(p_avatar), ''), v_prof.avatar);

  if v_key <> v_prof.name_key and exists(select 1 from public.profiles where name_key = v_key) then
    return jsonb_build_object('ok', false, 'reason', 'name_taken');
  end if;

  update public.profiles
  set name = v_name,
      name_key = v_key,
      avatar = v_avt,
      updated_at = now()
  where player_id = p_player_id;

  return jsonb_build_object('ok', true, 'player_id', p_player_id, 'name', v_name, 'avatar', v_avt);
end;
$$;

grant execute on function public.lc_login(text, text, text, text) to anon, authenticated;
grant execute on function public.lc_update_profile(text, text, text) to anon, authenticated;
