-- FoodTruth — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL editor after creating a project

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (auto-created from auth.users via trigger)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text not null,
  college text,
  role text default 'student' check (role in ('student', 'parent')),
  avatar text,
  review_count integer default 0,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users can view all profiles" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Hostels table
create table public.hostels (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  address text not null,
  area text,
  city text not null,
  state text,
  type text check (type in ('pg', 'hostel')),
  gender text check (gender in ('boys', 'girls', 'mixed')),
  monthly_rent integer,
  security_deposit integer,
  food_included boolean default true,
  food_type text check (food_type in ('veg', 'nonveg', 'both')),
  meals_per_day integer default 3,
  images text[],
  near_colleges text[],
  amenities text[],
  lat decimal,
  lng decimal,
  owner_id uuid references public.profiles,
  is_verified boolean default false,
  created_at timestamptz default now()
);

alter table public.hostels enable row level security;
create policy "Anyone can view hostels" on public.hostels for select using (true);
create policy "Authenticated users can insert hostels" on public.hostels for insert with check (auth.role() = 'authenticated');

-- Reviews table
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  hostel_id uuid references public.hostels on delete cascade not null,
  user_id uuid references public.profiles on delete cascade not null,
  overall_rating integer check (overall_rating between 1 and 5) not null,
  taste integer check (taste between 1 and 5) not null,
  hygiene integer check (hygiene between 1 and 5) not null,
  variety integer check (variety between 1 and 5) not null,
  quantity integer check (quantity between 1 and 5) not null,
  value_for_money integer check (value_for_money between 1 and 5) not null,
  freshness integer check (freshness between 1 and 5) not null,
  meal_highlight text check (meal_highlight in ('breakfast', 'lunch', 'dinner')),
  stay_duration text,
  is_verified_resident boolean default false,
  is_anonymous boolean default false,
  comment text not null,
  helpful_count integer default 0,
  photos text[],
  created_at timestamptz default now()
);

alter table public.reviews enable row level security;
create policy "Anyone can view non-anonymous reviews" on public.reviews for select using (true);
create policy "Authenticated users can insert reviews" on public.reviews for insert with check (auth.uid() = user_id);
create policy "Users can update own reviews" on public.reviews for update using (auth.uid() = user_id);

-- Food Pulses table (real-time meal updates)
create table public.food_pulses (
  id uuid default uuid_generate_v4() primary key,
  hostel_id uuid references public.hostels on delete cascade not null,
  user_id uuid references public.profiles on delete cascade not null,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner')) not null,
  description text,
  photo_url text,
  quick_rating integer check (quick_rating between 1 and 5) not null,
  is_verified boolean default false,
  helpful_count integer default 0,
  created_at timestamptz default now()
);

alter table public.food_pulses enable row level security;
create policy "Anyone can view food pulses" on public.food_pulses for select using (true);
create policy "Authenticated users can insert pulses" on public.food_pulses for insert with check (auth.uid() = user_id);

-- Complaints table
create table public.complaints (
  id uuid default uuid_generate_v4() primary key,
  hostel_id uuid references public.hostels on delete cascade not null,
  user_id uuid references public.profiles on delete cascade not null,
  category text check (category in ('hygiene', 'quality', 'quantity', 'variety', 'other')) not null,
  description text not null,
  status text default 'open' check (status in ('open', 'acknowledged', 'resolved')),
  management_response text,
  resolved_at timestamptz,
  created_at timestamptz default now()
);

alter table public.complaints enable row level security;
create policy "Users can view own complaints" on public.complaints for select using (auth.uid() = user_id);
create policy "Authenticated users can insert complaints" on public.complaints for insert with check (auth.uid() = user_id);

-- Saved hostels (wishlist)
create table public.saved_hostels (
  user_id uuid references public.profiles on delete cascade,
  hostel_id uuid references public.hostels on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, hostel_id)
);

alter table public.saved_hostels enable row level security;
create policy "Users can manage own saved hostels" on public.saved_hostels using (auth.uid() = user_id);

-- Helpful votes on reviews
create table public.helpful_votes (
  user_id uuid references public.profiles on delete cascade,
  review_id uuid references public.reviews on delete cascade,
  primary key (user_id, review_id)
);

alter table public.helpful_votes enable row level security;
create policy "Authenticated users can vote" on public.helpful_votes using (auth.uid() = user_id);

-- Trigger to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, avatar)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    'https://ui-avatars.com/api/?name=' || encode(coalesce(new.raw_user_meta_data->>'name', 'User')::bytea, 'escape') || '&background=f97316&color=fff'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Function to increment helpful count
create or replace function increment_helpful(review_id uuid)
returns void as $$
  update public.reviews set helpful_count = helpful_count + 1 where id = review_id;
$$ language sql security definer;
