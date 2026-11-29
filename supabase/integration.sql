create table if not exists subscribers (id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz default now());
alter table subscribers enable row level security;
create policy "anon insert subscribers" on subscribers for insert with check (true);
create policy "auth read subscribers" on subscribers for select using (auth.role() = 'authenticated');

create table if not exists inquiries (id uuid primary key default gen_random_uuid(), name text not null, email text not null, phone text, interest text, message text not null, status text default 'New', created_at timestamptz default now());
alter table inquiries enable row level security;
create policy "anon insert inquiries" on inquiries for insert with check (true);
create policy "auth read inquiries" on inquiries for select using (auth.role() = 'authenticated');
create policy "auth update inquiries" on inquiries for update using (auth.role() = 'authenticated');

create table if not exists properties (id uuid primary key default gen_random_uuid(), title text not null, location text not null, price text not null, type text not null, status text default 'Active', image_url text, created_at timestamptz default now());
alter table properties enable row level security;
create policy "public read properties" on properties for select using (true);
create policy "auth insert properties" on properties for insert with check (auth.role() = 'authenticated');
create policy "auth update properties" on properties for update using (auth.role() = 'authenticated');
create policy "auth delete properties" on properties for delete using (auth.role() = 'authenticated');
