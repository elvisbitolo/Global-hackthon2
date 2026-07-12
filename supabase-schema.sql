-- AI Patanisho — Safe schema script (handles existing objects)

-- Safely drop all existing objects using DO blocks
DO $$
BEGIN
  -- Drop triggers
  BEGIN DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TRIGGER IF EXISTS set_order_number ON public.orders; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TRIGGER IF EXISTS set_dispute_number ON public.disputes; EXCEPTION WHEN OTHERS THEN NULL; END;

  -- Drop functions
  BEGIN DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP FUNCTION IF EXISTS public.generate_order_number() CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP FUNCTION IF EXISTS public.generate_dispute_number() CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;

  -- Drop tables in reverse dependency order
  BEGIN DROP TABLE IF EXISTS public.disputes CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TABLE IF EXISTS public.messages CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TABLE IF EXISTS public.conversations CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TABLE IF EXISTS public.orders CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TABLE IF EXISTS public.listings CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP TABLE IF EXISTS public."PROFILE" CASCADE; EXCEPTION WHEN OTHERS THEN NULL; END;

  -- Drop sequences
  BEGIN DROP SEQUENCE IF EXISTS order_number_seq; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP SEQUENCE IF EXISTS dispute_number_seq; EXCEPTION WHEN OTHERS THEN NULL; END;
END $$;

-- =============================================
-- CREATE TABLES
-- =============================================

create table public."PROFILE" (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null default '',
  role text not null check (role in ('farmer', 'buyer', 'admin')),
  phone text default '',
  location text default '',
  avatar_url text default '',
  farm_name text default '',
  crops text[] default '{}',
  bio text default '',
  status text not null default 'active' check (status in ('active', 'suspended', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public."PROFILE" enable row level security;
create policy "Users can view own profile" on public."PROFILE" for select using (auth.uid() = id);
create policy "Users can update own profile" on public."PROFILE" for update using (auth.uid() = id);
create policy "Admins can view all" on public."PROFILE" for select using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));
create policy "Admins can update all" on public."PROFILE" for update using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public."PROFILE" (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'farmer')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references public."PROFILE"(id) on delete cascade,
  crop text not null,
  quantity numeric not null check (quantity > 0),
  unit text not null default 'kg',
  price_per_unit numeric not null check (price_per_unit > 0),
  quality_grade text not null default 'B' check (quality_grade in ('A', 'B+', 'B', 'C+', 'C')),
  description text default '',
  location text default '',
  harvest_date date,
  photo_url text default '',
  status text not null default 'active' check (status in ('active', 'sold', 'draft', 'expired')),
  ai_suggested_price numeric,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.listings enable row level security;
create policy "Anyone can view active listings" on public.listings for select using (status = 'active');
create policy "Farmers can view own listings" on public.listings for select using (auth.uid() = farmer_id);
create policy "Farmers can create listings" on public.listings for insert with check (auth.uid() = farmer_id);
create policy "Farmers can update own listings" on public.listings for update using (auth.uid() = farmer_id);
create policy "Farmers can delete own listings" on public.listings for delete using (auth.uid() = farmer_id);
create policy "Admins can manage all listings" on public.listings for all using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));

create sequence if not exists order_number_seq start with 1000;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null default ('ORD-' || lpad(('' || nextval('order_number_seq')), 5, '0')),
  buyer_id uuid not null references public."PROFILE"(id) on delete cascade,
  farmer_id uuid references public."PROFILE"(id) on delete set null,
  listing_id uuid references public.listings(id) on delete set null,
  crop text not null,
  quantity numeric not null check (quantity > 0),
  unit text not null default 'kg',
  price_per_unit numeric not null,
  total_amount numeric generated always as (quantity * price_per_unit) stored,
  quality_preference text default 'B',
  delivery_location text default '',
  notes text default '',
  status text not null default 'pending' check (status in ('pending', 'matched', 'confirmed', 'in_transit', 'delivered', 'cancelled', 'disputed')),
  payment_status text not null default 'awaiting_payment' check (payment_status in ('awaiting_payment', 'held_in_escrow', 'released', 'refunded')),
  admin_notes text default '',
  farmer_rating integer check (farmer_rating between 1 and 5),
  buyer_rating integer check (buyer_rating between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.orders enable row level security;
create policy "Buyers can view own orders" on public.orders for select using (auth.uid() = buyer_id);
create policy "Farmers can view assigned orders" on public.orders for select using (auth.uid() = farmer_id);
create policy "Buyers can create orders" on public.orders for insert with check (auth.uid() = buyer_id);
create policy "Admins can manage all orders" on public.orders for all using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  subject text default '',
  buyer_id uuid references public."PROFILE"(id) on delete cascade,
  farmer_id uuid references public."PROFILE"(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  last_message text default '',
  last_message_at timestamptz default now(),
  created_at timestamptz not null default now()
);

alter table public.conversations enable row level security;
create policy "Buyers can view own conversations" on public.conversations for select using (auth.uid() = buyer_id);
create policy "Farmers can view own conversations" on public.conversations for select using (auth.uid() = farmer_id);
create policy "Admins can manage all conversations" on public.conversations for all using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public."PROFILE"(id) on delete cascade,
  sender_role text not null check (sender_role in ('farmer', 'buyer', 'admin')),
  content text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;
create policy "Participants can view conversation messages" on public.messages for select using (exists (select 1 from public.conversations c where c.id = conversation_id and (c.buyer_id = auth.uid() or c.farmer_id = auth.uid())));
create policy "Admins can view all messages" on public.messages for select using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));
create policy "Participants can send messages" on public.messages for insert with check (auth.uid() = sender_id and (exists (select 1 from public.conversations c where c.id = conversation_id and (c.buyer_id = auth.uid() or c.farmer_id = auth.uid())) or exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin')));

create sequence if not exists dispute_number_seq start with 100;

create table public.disputes (
  id uuid primary key default gen_random_uuid(),
  dispute_number text unique not null default ('DSP-' || lpad(('' || nextval('dispute_number_seq')), 3, '0')),
  order_id uuid not null references public.orders(id) on delete cascade,
  filed_by uuid not null references public."PROFILE"(id) on delete cascade,
  filed_role text not null check (filed_role in ('farmer', 'buyer')),
  category text not null check (category in ('quality', 'quantity', 'delivery', 'payment', 'other')),
  summary text not null,
  evidence jsonb default '{}',
  status text not null default 'open' check (status in ('open', 'in_review', 'resolved', 'escalated')),
  resolution text default '',
  resolution_type text check (resolution_type in ('refund', 'partial_refund', 'replacement', 'warning', 'dismissed')),
  resolution_notes text default '',
  ai_suggestion text default '',
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.disputes enable row level security;
create policy "Users can view own disputes" on public.disputes for select using (auth.uid() = filed_by or exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = auth.uid() or o.farmer_id = auth.uid())));
create policy "Users can create disputes" on public.disputes for insert with check (auth.uid() = filed_by);
create policy "Admins can manage all disputes" on public.disputes for all using (exists (select 1 from public."PROFILE" where id = auth.uid() and role = 'admin'));

create index idx_listings_farmer on public.listings(farmer_id);
create index idx_listings_crop on public.listings(crop);
create index idx_listings_status on public.listings(status);
create index idx_orders_buyer on public.orders(buyer_id);
create index idx_orders_farmer on public.orders(farmer_id);
create index idx_orders_status on public.orders(status);
create index idx_messages_conversation on public.messages(conversation_id);
create index idx_disputes_order on public.disputes(order_id);
create index idx_disputes_status on public.disputes(status);
