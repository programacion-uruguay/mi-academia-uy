-- Pegá este script en el SQL Editor de Supabase y ejecutalo una vez

create table if not exists public.courses (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  subtitle text,
  description text not null,
  audience text check (audience in ('personas', 'empresas', 'ambos')) default 'ambos' not null,
  image_url text,
  is_free boolean default true not null,
  price_uyu integer default 0 not null,
  duration_text text default '3 módulos',
  created_at timestamp with time zone default now()
);

create table if not exists public.modules (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references public.courses(id) on delete cascade not null,
  week_label text not null,
  title text not null,
  objective text,
  order_index integer not null
);

create table if not exists public.lessons (
  id uuid default gen_random_uuid() primary key,
  module_id uuid references public.modules(id) on delete cascade not null,
  title text not null,
  order_index integer not null,
  duration_text text default '8 min',
  video_url text not null,
  summary text,
  pdf_url text,
  is_preview boolean default false not null
);

create table if not exists public.prompts (
  id uuid default gen_random_uuid() primary key,
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  title text not null,
  tool text default 'ChatGPT',
  context text,
  prompt_text text not null,
  safety_tip text
);

create table if not exists public.companies (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  rut text,
  access_code text unique not null,
  total_seats integer default 10 not null,
  created_at timestamp with time zone default now()
);

create table if not exists public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  company_id uuid references public.companies(id) on delete set null,
  status text check (status in ('free', 'paid', 'corporate', 'pending')) default 'free' not null,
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

create table if not exists public.certificates (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  student_name text not null,
  issued_at timestamp with time zone default now(),
  unique(user_id, course_id)
);

-- Habilitar seguridad por filas (RLS)
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.prompts enable row level security;
alter table public.companies enable row level security;
alter table public.enrollments enable row level security;
alter table public.progress enable row level security;
alter table public.certificates enable row level security;

-- Políticas básicas de lectura pública para catálogo
create policy "Cualquiera puede ver cursos" on public.courses for select using (true);
create policy "Cualquiera puede ver módulos" on public.modules for select using (true);
create policy "Cualquiera puede ver temario" on public.lessons for select using (true);
create policy "Cualquiera puede ver prompts de muestra" on public.prompts for select using (true);
create policy "Usuarios ven sus inscripciones" on public.enrollments for select using (auth.uid() = user_id);
create policy "Usuarios ven su progreso" on public.progress for all using (auth.uid() = user_id);
create policy "Usuarios ven sus certificados" on public.certificates for select using (auth.uid() = user_id);
