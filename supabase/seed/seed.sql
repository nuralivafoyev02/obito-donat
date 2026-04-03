insert into public.games (
  slug,
  name,
  short_name,
  description,
  accent_color,
  is_featured,
  sort_order,
  status,
  tags,
  delivery_time_min_minutes,
  delivery_time_max_minutes,
  faq,
  metadata
)
values
  (
    'mobile-legends',
    'Mobile Legends',
    'MLBB',
    'Fast diamond top-ups with direct player routing for Uzbekistan.',
    '#4a78ff',
    true,
    1,
    'active',
    array['moba', 'topup', 'popular'],
    1,
    5,
    '[
      {"question":"What account info is needed?","answer":"User ID and Zone ID."},
      {"question":"How fast is delivery?","answer":"Most orders land within a few minutes after payment confirmation."}
    ]'::jsonb,
    '{"heroTag":"Diamonds","supportsSavedAccounts":true}'::jsonb
  ),
  (
    'pubg-mobile',
    'PUBG Mobile',
    'PUBG',
    'Secure UC delivery with tracked fulfillment and fallback routing.',
    '#40d3f6',
    true,
    2,
    'active',
    array['battle-royale', 'uc', 'popular'],
    2,
    10,
    '[
      {"question":"What account info is needed?","answer":"Player ID only."},
      {"question":"Can I track the order?","answer":"Yes. Every order includes a full payment and fulfillment timeline."}
    ]'::jsonb,
    '{"heroTag":"UC","supportsSavedAccounts":true}'::jsonb
  ),
  (
    'free-fire',
    'Free Fire',
    'Free Fire',
    'Compact checkout, instant confirmation, and reliable supplier fallback.',
    '#f5c65f',
    true,
    3,
    'active',
    array['battle-royale', 'diamonds'],
    1,
    6,
    '[
      {"question":"What account info is needed?","answer":"Player ID only."}
    ]'::jsonb,
    '{"heroTag":"Diamonds","supportsSavedAccounts":true}'::jsonb
  ),
  (
    'call-of-duty-mobile',
    'Call of Duty Mobile',
    'CODM',
    'Fast CP purchases with clear status tracking and support visibility.',
    '#ff6b6b',
    true,
    4,
    'active',
    array['fps', 'cp'],
    2,
    8,
    '[
      {"question":"What account info is needed?","answer":"OpenID or Player ID depending on the selected route."}
    ]'::jsonb,
    '{"heroTag":"CP","supportsSavedAccounts":true}'::jsonb
  ),
  (
    'genshin-impact',
    'Genshin Impact',
    'Genshin',
    'Expandable premium digital goods flow for Genesis Crystals and Welkin.',
    '#9c7dff',
    false,
    5,
    'active',
    array['rpg', 'crystals'],
    2,
    12,
    '[]'::jsonb,
    '{"heroTag":"Genesis Crystals","supportsSavedAccounts":true}'::jsonb
  )
on conflict (slug) do nothing;

insert into public.game_fields (
  game_id,
  field_key,
  label,
  placeholder,
  help_text,
  field_type,
  min_length,
  max_length,
  input_mode,
  sort_order
)
select id, 'user_id', 'User ID', 'Enter your user ID', 'Found inside your game profile.', 'text', 4, 24, 'numeric', 1
from public.games
where slug = 'mobile-legends'
on conflict (game_id, field_key) do nothing;

insert into public.game_fields (
  game_id,
  field_key,
  label,
  placeholder,
  help_text,
  field_type,
  min_length,
  max_length,
  input_mode,
  sort_order
)
select id, 'zone_id', 'Zone ID', 'Enter your zone ID', 'Pair this with your user ID to avoid delivery issues.', 'text', 2, 12, 'numeric', 2
from public.games
where slug = 'mobile-legends'
on conflict (game_id, field_key) do nothing;

insert into public.game_fields (
  game_id,
  field_key,
  label,
  placeholder,
  help_text,
  field_type,
  min_length,
  max_length,
  input_mode,
  sort_order
)
select id, 'player_id', 'Player ID', 'Enter your player ID', 'Double-check your player ID before paying.', 'text', 5, 30, 'numeric', 1
from public.games
where slug in ('pubg-mobile', 'free-fire')
on conflict (game_id, field_key) do nothing;

insert into public.game_fields (
  game_id,
  field_key,
  label,
  placeholder,
  help_text,
  field_type,
  min_length,
  max_length,
  input_mode,
  sort_order
)
select id, 'openid', 'OpenID', 'Enter your OpenID', 'Use OpenID for direct CODM routing when required.', 'text', 4, 40, 'text', 1
from public.games
where slug = 'call-of-duty-mobile'
on conflict (game_id, field_key) do nothing;

insert into public.game_fields (
  game_id,
  field_key,
  label,
  placeholder,
  help_text,
  field_type,
  min_length,
  max_length,
  input_mode,
  sort_order
)
select id, 'uid', 'UID', 'Enter your UID', 'Use the UID shown inside the account details screen.', 'text', 6, 16, 'numeric', 1
from public.games
where slug = 'genshin-impact'
on conflict (game_id, field_key) do nothing;

insert into public.products (
  game_id,
  sku,
  slug,
  name,
  subtitle,
  face_value,
  bonus_value,
  base_price,
  sale_price,
  promo_badge,
  delivery_estimate_label,
  is_popular,
  sort_order,
  status,
  metadata
)
select id, slug || '-starter', slug || '-starter', short_name || ' Starter', 'Fast entry denomination', 100, 0, 12000, 11500, 'Best for quick top-up', '1-5 min', true, 1, 'active', '{"badge":"Starter"}'::jsonb
from public.games
on conflict (sku) do nothing;

insert into public.products (
  game_id,
  sku,
  slug,
  name,
  subtitle,
  face_value,
  bonus_value,
  base_price,
  sale_price,
  promo_badge,
  delivery_estimate_label,
  is_popular,
  sort_order,
  status,
  metadata
)
select id, slug || '-plus', slug || '-plus', short_name || ' Plus', 'Higher value denomination', 500, 25, 58000, 54900, 'Most picked', '1-7 min', true, 2, 'active', '{"badge":"Popular"}'::jsonb
from public.games
on conflict (sku) do nothing;

insert into public.products (
  game_id,
  sku,
  slug,
  name,
  subtitle,
  face_value,
  bonus_value,
  base_price,
  sale_price,
  promo_badge,
  delivery_estimate_label,
  is_popular,
  sort_order,
  status,
  metadata
)
select id, slug || '-max', slug || '-max', short_name || ' Max', 'High-volume pack', 1000, 80, 112000, 106900, 'Value pack', '1-10 min', false, 3, 'active', '{"badge":"Value"}'::jsonb
from public.games
on conflict (sku) do nothing;

insert into public.supplier_configs (supplier, is_enabled, priority, config)
values
  ('buypin', true, 1, '{"mode":"api"}'::jsonb),
  ('unipin', true, 2, '{"mode":"api"}'::jsonb),
  ('manual', true, 99, '{"mode":"ops"}'::jsonb)
on conflict (supplier) do nothing;

insert into public.payment_provider_configs (provider, is_enabled, sandbox_mode, fee_percent, fee_fixed, config)
values
  ('uzum', true, true, 1.4, 300, '{"label":"Uzum Bank"}'::jsonb),
  ('octo', true, true, 1.7, 250, '{"label":"Octo"}'::jsonb),
  ('wallet', true, true, 0, 0, '{"label":"Wallet"}'::jsonb)
on conflict (provider) do nothing;

insert into public.supplier_products (
  product_id,
  supplier,
  supplier_sku,
  supplier_product_name,
  priority,
  fallback_order,
  cost_price,
  is_active,
  config
)
select id, 'buypin', sku || '-bp', name || ' via BuyPin', 1, 1, sale_price * 0.9, true, '{"route":"primary"}'::jsonb
from public.products
on conflict (product_id, supplier) do nothing;

insert into public.supplier_products (
  product_id,
  supplier,
  supplier_sku,
  supplier_product_name,
  priority,
  fallback_order,
  cost_price,
  is_active,
  config
)
select id, 'unipin', sku || '-up', name || ' via UniPin', 2, 2, sale_price * 0.92, true, '{"route":"fallback"}'::jsonb
from public.products
on conflict (product_id, supplier) do nothing;

insert into public.supplier_products (
  product_id,
  supplier,
  supplier_sku,
  supplier_product_name,
  priority,
  fallback_order,
  cost_price,
  is_active,
  config
)
select id, 'manual', sku || '-mn', name || ' manual', 99, 99, sale_price, true, '{"route":"manual"}'::jsonb
from public.products
on conflict (product_id, supplier) do nothing;

insert into public.promo_codes (
  code,
  title,
  description,
  promo_type,
  amount,
  scope,
  minimum_order_amount,
  per_user_limit,
  is_active,
  metadata
)
values
  ('WELCOME7', 'Welcome 7%', 'First-order welcome discount for fast conversion.', 'percent', 7, 'global', 10000, 1, true, '{"audience":"new_users"}'::jsonb),
  ('MLBOOST', 'MLBB Booster', 'Exclusive Mobile Legends campaign.', 'flat', 4000, 'game', 30000, 3, true, '{"gameSlug":"mobile-legends"}'::jsonb)
on conflict (code) do nothing;

insert into public.site_settings (setting_key, value, description, is_public)
values
  ('support_channels', '{"telegram":"@obitohelp","email":"support@obito.uz","response":"24/7"}'::jsonb, 'Public support contact channels', true),
  ('homepage_stats', '{"completedOrders":"120k+","activeGames":"18","avgDelivery":"2.7 min","support":"24/7"}'::jsonb, 'Homepage stats cards', true),
  ('checkout_rules', '{"allowWallet":true,"promoEnabled":true,"riskChecks":["duplicate_account","rapid_retry"]}'::jsonb, 'Checkout rules and flags', false)
on conflict (setting_key) do nothing;
