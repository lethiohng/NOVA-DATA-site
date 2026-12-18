-- migration_026: tài khoản CHỈ ĐỌC để Power BI kết nối PostgreSQL (Supabase) lấy dữ liệu NOVA MANUFACTURING.
-- Chạy trong SQL Editor của Supabase, SAU khi đã chạy manufacturing_schema.sql.
-- Trước khi chạy: thay 'THAY_MAT_KHAU_MANH' bằng mật khẩu thật. KHÔNG commit mật khẩu thật vào repo.
-- Tài khoản này chỉ đọc 15 bảng sản xuất, không có quyền ghi, không đọc bảng người dùng của website.

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'power_bi_reader') then
    create role power_bi_reader login password 'THAY_MAT_KHAU_MANH' noinherit;
  end if;
end $$;

grant usage on schema public to power_bi_reader;

grant select on
  departments,
  shifts,
  employees,
  production_lines,
  machines,
  products,
  production_orders,
  production_records,
  machine_cycles,
  defect_types,
  quality_inspections,
  downtime_reasons,
  downtime_events,
  materials,
  material_transactions
to power_bi_reader;

-- Đổi mật khẩu sau này (nếu cần):
-- alter role power_bi_reader password 'MAT_KHAU_MOI';
