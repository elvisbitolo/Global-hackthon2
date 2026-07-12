-- =============================================
-- STEP 1: Drop everything first
-- =============================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users CASCADE;
DROP TRIGGER IF EXISTS set_order_number ON public.orders CASCADE;
DROP TRIGGER IF EXISTS set_dispute_number ON public.disputes CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.generate_order_number() CASCADE;
DROP FUNCTION IF EXISTS public.generate_dispute_number() CASCADE;
DROP TABLE IF EXISTS public.disputes CASCADE;
DROP TABLE IF EXISTS public.messages CASCADE;
DROP TABLE IF EXISTS public.conversations CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.listings CASCADE;
DROP TABLE IF EXISTS public."PROFILE" CASCADE;
DROP SEQUENCE IF EXISTS order_number_seq CASCADE;
DROP SEQUENCE IF EXISTS dispute_number_seq CASCADE;
