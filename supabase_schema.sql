-- Pegá este script en el SQL Editor de Supabase y ejecutalo una vez

create table if not exists public.courses (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  image_url text,
  is_free boolean default true not null,
  price_uyu integer default 0 not null,
  duration_text text default '4 semanas',
  created_at timestamp with time zone default now()
);

create table if not exists public.lessons (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references public.courses(id) on delete cascade not null,
  title text not null,
  order_index integer not null,
  video_url text not null,
  summary text,
  pdf_url text,
  is_preview boolean default false not null
);

create table if not exists public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  status text check (status in ('free', 'paid', 'pending')) default 'free' not null,
  payment_id text,
  created_at timestamp with time zone default now(),
  unique(user_id, course_id)
);

create table if not exists public.progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  completed boolean default true not null,
  updated_at timestamp with time zone default now(),
  unique(user_id, lesson_id)
);

-- Habilitar seguridad por filas (RLS)
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.progress enable row level security;

-- Políticas básicas de lectura pública para catálogo
create policy "Cualquiera puede ver cursos" on public.courses for select using (true);
create policy "Cualquiera puede ver temario" on public.lessons for select using (true);
create policy "Usuarios ven sus inscripciones" on public.enrollments for select using (auth.uid() = user_id);
create policy "Usuarios ven su progreso" on public.progress for all using (auth.uid() = user_id);
