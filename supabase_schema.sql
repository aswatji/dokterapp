-- Schema untuk migrasi dari Firebase ke Supabase
-- Jalankan script ini di Supabase SQL Editor

-- Enable RLS (Row Level Security)
alter table if exists public.users enable row level security;
alter table if exists public.doctors enable row level security;
alter table if exists public.messages enable row level security;
alter table if exists public.chat_messages enable row level security;
alter table if exists public.news enable row level security;
alter table if exists public.categories enable row level security;
alter table if exists public.payments enable row level security;

-- Create Users table
create table if not exists public.users (
  id uuid references auth.users on delete cascade not null primary key,
  uid text unique,
  fullname text,
  email text unique,
  profession text,
  photo text,
  token text, -- for push notifications
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Doctors table
create table if not exists public.doctors (
  id uuid default gen_random_uuid() primary key,
  uid text unique,
  fullname text not null,
  category text,
  price integer,
  photo text,
  university text,
  str_number text,
  hospital text,
  rate float default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create News table
create table if not exists public.news (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  time text,
  content text,
  image text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Categories table
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  category text not null unique,
  icon text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Messages table (for conversation threads)
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  user_id text, -- Changed to text to match uid format
  doctor_id text, -- Using text to match doctor.uid
  last_content_chat text,
  last_chat_date timestamp with time zone,
  chat_id text, -- Format: user_id_doctor_id
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Chat Messages table (individual messages)
create table if not exists public.chat_messages (
  id uuid default gen_random_uuid() primary key,
  chat_id text not null, -- Format: user_id_doctor_id
  user_id text, -- Changed to text to match uid format
  doctor_id text, -- Using text to match doctor.uid
  content text not null,
  sender_type text check (sender_type in ('user', 'doctor')) not null,
  send_by text, -- uid of sender
  chat_date text,
  chat_time text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Payments table
create table if not exists public.payments (
  id uuid default gen_random_uuid() primary key,
  order_id text not null unique,
  user_id text, -- Changed to text to match uid format
  doctor_id text not null, -- Using text to match doctor.uid
  amount integer not null,
  status text check (status in ('pending', 'settlement', 'capture', 'deny', 'cancel', 'expire', 'failure')) default 'pending',
  payment_type text,
  transaction_id text,
  transaction_time timestamp with time zone,
  midtrans_response jsonb, -- Store full Midtrans response
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create indexes for better performance
create index if not exists idx_users_uid on public.users(uid);
create index if not exists idx_doctors_uid on public.doctors(uid);
create index if not exists idx_messages_user_id on public.messages(user_id);
create index if not exists idx_messages_doctor_id on public.messages(doctor_id);
create index if not exists idx_messages_chat_id on public.messages(chat_id);
create index if not exists idx_chat_messages_chat_id on public.chat_messages(chat_id);
create index if not exists idx_chat_messages_created_at on public.chat_messages(created_at);
create index if not exists idx_chat_messages_doctor_id on public.chat_messages(doctor_id);
create index if not exists idx_payments_user_id on public.payments(user_id);
create index if not exists idx_payments_doctor_id on public.payments(doctor_id);
create index if not exists idx_payments_order_id on public.payments(order_id);
create index if not exists idx_payments_status on public.payments(status);

-- Row Level Security Policies
-- Drop existing policies if they exist
drop policy if exists "Users can view own profile" on public.users;
drop policy if exists "Users can update own profile" on public.users;
drop policy if exists "Users can insert own profile" on public.users;
drop policy if exists "Anyone can view doctors" on public.doctors;
drop policy if exists "Anyone can view news" on public.news;
drop policy if exists "Anyone can view categories" on public.categories;
drop policy if exists "Users can view own messages" on public.messages;
drop policy if exists "Users can create messages" on public.messages;
drop policy if exists "Users can update own messages" on public.messages;
drop policy if exists "Users can view chat messages they are part of" on public.chat_messages;
drop policy if exists "Users can create chat messages" on public.chat_messages;
drop policy if exists "Users can view own payments" on public.payments;
drop policy if exists "Users can create own payments" on public.payments;
drop policy if exists "Users can update own payments" on public.payments;

-- Users can only see and update their own data
create policy "Users can view own profile" on public.users
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.users
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.users
  for insert with check (auth.uid() = id OR auth.uid()::text = uid);

-- Allow users to view all doctors
create policy "Anyone can view doctors" on public.doctors
  for select using (true);

-- Allow anyone to read news and categories
create policy "Anyone can view news" on public.news
  for select using (true);

create policy "Anyone can view categories" on public.categories
  for select using (true);

-- Messages policies (Temporarily disable RLS for development)
-- Note: For production, you should implement proper authentication
alter table public.messages disable row level security;

-- Chat messages policies (Temporarily disable RLS for development)
alter table public.chat_messages disable row level security;

-- Payments policies (Temporarily disable RLS for development)
-- Note: For production, you should implement proper authentication
alter table public.payments disable row level security;

-- Alternative: Use service role key or implement custom authentication
-- create policy "Allow all operations on payments" on public.payments
--   for all using (true);

-- Function to handle updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Drop existing triggers if they exist and create new ones
drop trigger if exists handle_updated_at on public.users;
create trigger handle_updated_at before update on public.users
  for each row execute function public.handle_updated_at();

drop trigger if exists handle_updated_at on public.doctors;
create trigger handle_updated_at before update on public.doctors
  for each row execute function public.handle_updated_at();

drop trigger if exists handle_updated_at on public.messages;
create trigger handle_updated_at before update on public.messages
  for each row execute function public.handle_updated_at();

drop trigger if exists handle_updated_at on public.payments;
create trigger handle_updated_at before update on public.payments
  for each row execute function public.handle_updated_at();

-- Function to automatically create user record on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, uid, email)
  values (new.id, new.id::text, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- Drop existing trigger if exists and create new one
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Insert sample data
-- Sample categories
insert into public.categories (category, icon) values
('Umum', 'medical'),
('Anak', 'baby'),
('Mata', 'eye'),
('Jantung', 'heart'),
('Kulit', 'skin')
on conflict (category) do nothing;

-- Sample news
insert into public.news (title, time, content) values
('Tips Kesehatan Harian', 'Today', 'Berikut adalah tips kesehatan yang bisa diterapkan sehari-hari...'),
('Pentingnya Vaksinasi', 'Yesterday', 'Vaksinasi merupakan salah satu cara terbaik untuk mencegah penyakit...'),
('Pola Hidup Sehat', '2 days ago', 'Menerapkan pola hidup sehat dapat meningkatkan kualitas hidup...')
on conflict do nothing;

-- Sample doctors
insert into public.doctors (uid, fullname, category, price, photo, university, str_number, hospital, rate) values
('doctor1', 'Dr. Ahmad Wijaya', 'Umum', 150000, 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300', 'Universitas Indonesia', 'STR-001', 'RS Jakarta', 4.8),
('doctor2', 'Dr. Sarah Putri', 'Anak', 200000, 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300', 'Universitas Gadjah Mada', 'STR-002', 'RS Yogyakarta', 4.9),
('doctor3', 'Dr. Budi Santoso', 'Mata', 180000, 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300', 'Universitas Airlangga', 'STR-003', 'RS Surabaya', 4.7)
on conflict (uid) do nothing;
