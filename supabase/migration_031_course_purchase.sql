-- Migration 031: mua từng khóa bằng chuyển khoản tự động qua SePay (BIDV, VA 96247NOVA).
-- Chạy trong Supabase SQL Editor sau migration_030.

-- Quyền theo khóa có thể hết hạn. expires_at null = truy cập trọn đời.
alter table course_access add column if not exists expires_at timestamptz;

-- Đơn thanh toán. Người dùng chỉ đọc đơn của mình; tạo và cập nhật đơn do API (service role) làm.
create table if not exists payment_orders (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references profiles(id) on delete cascade,
  course      text not null check (course in ('Intermediate', 'Advanced')),
  amount      integer not null check (amount > 0),
  memo        text not null unique,
  status      text not null default 'pending' check (status in ('pending', 'paid')),
  sepay_id    bigint unique,
  paid_at     timestamptz,
  created_at  timestamptz not null default now()
);

alter table payment_orders enable row level security;

drop policy if exists "users read own orders" on payment_orders;
create policy "users read own orders" on payment_orders
  for select to authenticated using (auth.uid() = user_id);
