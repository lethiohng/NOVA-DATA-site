-- Migration 032: mở bán khóa Power BI (199.000đ) qua SePay. Chạy sau migration_031.

-- Khóa Power BI trong bảng courses, để course_access có thể cấp quyền cho khóa này.
insert into courses (key, title) values ('power-bi', 'Power for beginners')
on conflict (key) do nothing;

-- Đơn hàng được phép mua khóa Power BI (tên "PowerBI").
alter table payment_orders drop constraint if exists payment_orders_course_check;
alter table payment_orders add constraint payment_orders_course_check
  check (course in ('Intermediate', 'Advanced', 'PowerBI'));
