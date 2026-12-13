-- A heart from the store now costs 100 Sparks (was 50; owner's decision, 11 Dec 2026).
-- Mirrored by HEART_PRICE in src/lib/learner.ts and the heart's price in src/market/catalog.ts.
update public.store_items set price = 100 where id = 'heart';
