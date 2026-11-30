-- The Fully Credible banner comes with a gifted Pro subscription: a redeemed
-- Pro access key (pro_access_keys). `redeem-beta-code` grants it from now on;
-- this gives it to every account that redeemed a key before it did.

INSERT INTO user_banners (user_id, banner_id, unlocked_at)
SELECT redeemed_by, 'fully_credible', redeemed_at
FROM pro_access_keys
WHERE redeemed_by IS NOT NULL
ON CONFLICT (user_id, banner_id) DO NOTHING;
