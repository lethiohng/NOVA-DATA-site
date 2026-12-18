-- Migration 030: cho phép admin xóa bài viết (content_items) từ trang quản trị.
-- Chạy trong SQL Editor. Bản dịch (content_translations) và các dữ liệu liên quan
-- được xóa theo nhờ khóa ngoại "on delete cascade" đã có sẵn.
-- Xóa là vĩnh viễn: chỉ admin (is_admin() = true) mới xóa được.

drop policy if exists "admin delete content items" on content_items;
create policy "admin delete content items" on content_items
  for delete to authenticated using (is_admin());
