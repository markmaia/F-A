-- F&A Real Estate schema
create table if not exists profiles (id uuid primary key default gen_random_uuid(), email text, role text default 'admin', created_at timestamptz default now());
create table if not exists properties (id uuid primary key default gen_random_uuid(), title text not null, slug text unique, description text, price numeric, location text, type text, status text, bedrooms int, bathrooms int, size text, featured boolean default false, created_at timestamptz default now());
create table if not exists property_images (id uuid primary key default gen_random_uuid(), property_id uuid references properties(id) on delete cascade, url text, sort_order int default 0);
create table if not exists property_amenities (id uuid primary key default gen_random_uuid(), property_id uuid references properties(id) on delete cascade, name text);
create table if not exists enquiries (id uuid primary key default gen_random_uuid(), name text, email text, phone text, type text, property_id uuid references properties(id), message text, status text default 'new', created_at timestamptz default now());
create table if not exists viewing_bookings (id uuid primary key default gen_random_uuid(), property_id uuid references properties(id), name text, email text, phone text, date date, status text default 'pending', created_at timestamptz default now());
create table if not exists blocked_dates (id uuid primary key default gen_random_uuid(), date date unique);
create table if not exists testimonials (id uuid primary key default gen_random_uuid(), name text, location text, text text, rating int, created_at timestamptz default now());
create table if not exists team_members (id uuid primary key default gen_random_uuid(), name text, role text, bio text, photo_url text);
create table if not exists services (id uuid primary key default gen_random_uuid(), title text, description text, sort_order int default 0);
create table if not exists locations (id uuid primary key default gen_random_uuid(), name text, description text);
create table if not exists website_settings (id uuid primary key default gen_random_uuid(), key text unique, value text);

alter table properties enable row level security;
create policy "public read properties" on properties for select using (true);
alter table property_images enable row level security;
create policy "public read images" on property_images for select using (true);
alter table enquiries enable row level security;
create policy "insert enquiries" on enquiries for insert with check (true);
