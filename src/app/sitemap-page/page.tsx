import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function SitemapPage() {
  const siteLinks = [
    {
      category: "메인",
      links: [
        { name: "홈", href: "/" },
        { name: "이달의 맛", href: "/monthly-flavor" },
      ]
    },
    {
      category: "메뉴",
      links: [
        { name: "전체 메뉴", href: "/menu" },
      ]
    },
    {
      category: "이벤트",
      links: [
        { name: "이벤트", href: "/event" },
      ]
    },
    {
      category: "매장",
      links: [
        { name: "매장 찾기", href: "/store" },
        { name: "배달 주문", href: "/delivery" },
      ]
    },
    {
      category: "회사 소개",
      links: [
        { name: "About", href: "/about" },
      ]
    },
    {
      category: "고객 지원",
      links: [
        { name: "고객센터", href: "/customer-service" },
        { name: "이용약관", href: "/terms" },
        { name: "개인정보처리방침", href: "/privacy" },
        { name: "영상정보처리기기", href: "/cctv" },
        { name: "법적고지", href: "/legal" },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">사이트맵</h1>
          
          <div className="bg-gray-50 rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {siteLinks.map((section, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-pink-500 mb-4 pb-2 border-b border-pink-200">
                    {section.category}
                  </h2>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link 
                          href={link.href}
                          className="text-gray-600 hover:text-pink-500 transition-colors flex items-center"
                        >
                          <span className="text-pink-300 mr-2">›</span>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              원하시는 페이지를 찾지 못하셨나요?{" "}
              <Link href="/customer-service" className="text-pink-500 hover:underline">
                고객센터
              </Link>
              로 문의해주세요.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
