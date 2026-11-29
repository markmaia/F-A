-- Allow anonymous inserts into subscribers
drop policy if exists "auth read subscribers" on subscribers;
create policy "anon insert subscribers" on subscribers for insert with check (true);
create policy "anon read subscribers" on subscribers for select using (true);

-- inquiries
drop policy if exists "auth read inquiries" on inquiries;
create policy "anon insert inquiries" on inquiries for insert with check (true);
create policy "anon read inquiries" on inquiries for select using (true);
