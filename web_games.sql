-- LoveChain v8: Kho Game Web chia sẻ chung (External Web Games)
-- Chạy file này 1 lần trong Supabase -> SQL Editor

create table if not exists public.web_games (
  id bigserial primary key,
  url text not null,
  normalized_url text not null unique,
  title text not null,
  icon_url text,
  added_by text,
  created_at timestamptz not null default now()
);

alter table public.web_games enable row level security;

drop policy if exists "web_games_public_read" on public.web_games;
create policy "web_games_public_read"
  on public.web_games
  for select
  using (true);

create or replace function public.lc_share_web_game(
  p_url text,
  p_title text,
  p_icon_url text default null,
  p_added_by text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_raw text := btrim(coalesce(p_url, ''));
  v_norm text;
  v_title text := left(btrim(coalesce(p_title, '')), 80);
  v_icon text := nullif(btrim(coalesce(p_icon_url, '')), '');
  v_by text := left(nullif(btrim(coalesce(p_added_by, '')), ''), 40);
  v_row public.web_games%rowtype;
begin
  if v_raw = '' or (v_raw !~* '^https?://') then
    return jsonb_build_object('ok', false, 'message', 'Link game phải bắt đầu bằng https:// hoặc http://');
  end if;

  -- Chuẩn hóa URL để chặn trùng (bỏ khoảng trắng, bỏ "/" cuối, hạ chữ thường)
  v_norm := lower(regexp_replace(regexp_replace(v_raw, '#.*$', ''), '/+$', ''));

  if v_title = '' then
    v_title := v_norm;
  end if;

  if exists (select 1 from public.web_games where normalized_url = v_norm) then
    return jsonb_build_object(
      'ok', false,
      'exists', true,
      'message', 'Game này đã tồn tại trong kho chung!'
    );
  end if;

  insert into public.web_games (url, normalized_url, title, icon_url, added_by)
  values (v_raw, v_norm, v_title, v_icon, v_by)
  returning * into v_row;

  return jsonb_build_object(
    'ok', true,
    'game', jsonb_build_object(
      'id', v_row.id,
      'url', v_row.url,
      'title', v_row.title,
      'icon_url', v_row.icon_url,
      'added_by', v_row.added_by,
      'created_at', v_row.created_at
    )
  );
end;
$$;

grant execute on function public.lc_share_web_game(text, text, text, text) to anon, authenticated;
