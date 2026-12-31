import Portfolio from "@/components/Portfolio";
import Header from "@/components/Header";
export default function HomePage() {
  // Đặt component header của bạn ngay trên <Portfolio /> (bỏ qua nếu đã có trong layout)
  return (
    <main>
      <Header/>
      <Portfolio />
    </main>
  );
}
