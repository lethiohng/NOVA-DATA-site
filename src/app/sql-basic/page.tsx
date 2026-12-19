import { getBasicLessons } from "@/lib/sql-basic/db";
import SqlBasicView from "./SqlBasicView";

// Danh sách bài lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;

export default async function SqlBasicPage() {
  const lessons = await getBasicLessons();
  return <SqlBasicView lessons={lessons} />;
}
