import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Brand Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">브랜드 스토리</h2>
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="bg-pink-100 rounded-full w-64 h-64 mx-auto flex items-center justify-center">
                  <Image
                    src="/icecream.png"
                    alt="배스킨라빈스"
                    width={200}
                    height={200}
                    className="w-48 h-48 object-contain"
                  />
                </div>
              </div>
              <div className="md:w-1/2 text-center md:text-left">
                <p className="text-gray-700 leading-relaxed mb-4">
                  배스킨라빈스는 1945년 미국 캘리포니아에서 버튼 배스킨과 어니 라빈스에 의해 
                  설립되었습니다. &quot;한 달 31일 동안 매일 다른 맛을 즐기자&quot;는 취지로 
                  시작된 31가지 맛의 아이스크림은 전 세계인의 사랑을 받고 있습니다.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  한국에는 1985년에 처음 소개되어, 현재 전국 1,300여 개의 매장에서 
                  프리미엄 아이스크림의 즐거움을 전하고 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🍦</span>
              </div>
              <h3 className="text-xl font-bold mb-4">프리미엄 품질</h3>
              <p className="text-gray-600">
                최고급 원료만을 사용하여 매일 신선하게 만드는 
                프리미엄 아이스크림을 제공합니다.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-4">끊임없는 혁신</h3>
              <p className="text-gray-600">
                매달 새로운 맛을 개발하여 고객들에게 
                항상 새로운 즐거움을 선사합니다.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">💝</span>
              </div>
              <h3 className="text-xl font-bold mb-4">행복의 나눔</h3>
              <p className="text-gray-600">
                아이스크림을 통해 사람들에게 
                달콤한 행복을 전달합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">History</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                { year: "1945", event: "미국 캘리포니아에서 배스킨라빈스 설립" },
                { year: "1985", event: "한국 1호점 오픈 (명동)" },
                { year: "1990", event: "아이스크림 케이크 출시" },
                { year: "2000", event: "전국 500호점 달성" },
                { year: "2010", event: "해피포인트 멤버십 도입" },
                { year: "2020", event: "해피오더 서비스 런칭" },
                { year: "2024", event: "지속적인 신메뉴 개발 및 고객 만족 추구" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="w-24 text-right">
                    <span className="text-2xl font-bold text-pink-500">{item.year}</span>
                  </div>
                  <div className="w-4 h-4 bg-pink-500 rounded-full flex-shrink-0"></div>
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 31 Flavors */}
      <section className="py-20 bg-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-6xl md:text-8xl font-bold text-white mb-4">31</h2>
          <p className="text-2xl text-white font-medium mb-4">가지 맛의 아이스크림</p>
          <p className="text-white text-lg max-w-2xl mx-auto">
            매일 다른 맛을 즐길 수 있도록, 배스킨라빈스는 항상 31가지 이상의 
            다양한 맛을 준비하고 있습니다.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">고객센터</h3>
              <p className="text-gray-600">1588-0031</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">이메일</h3>
              <p className="text-gray-600">help@baskinrobbins.co.kr</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">운영시간</h3>
              <p className="text-gray-600">평일 09:00 - 18:00</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

