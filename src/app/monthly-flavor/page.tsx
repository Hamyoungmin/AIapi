import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MonthlyFlavor() {
  const monthlyFlavors = [
    { img: "/section04-2 1.png", name: "고디바 다크 초콜릿", desc: "프리미엄 초콜릿의 깊은 맛", month: "12월" },
    { img: "/section04-3 1.png", name: "고디바 화이트 카라멜", desc: "달콤한 화이트 초콜릿", month: "11월" },
    { img: "/section04-4 1.png", name: "듀 솔티 밤시카토", desc: "바삭한 캐러멜의 풍미", month: "10월" },
    { img: "/section05-1 1.png", name: "고디바 아몬드 화이트", desc: "고소한 아몬드의 조화", month: "9월" },
    { img: "/section05-3 1.png", name: "엄마는 외계인", desc: "블루베리와 바닐라의 조화", month: "8월" },
    { img: "/section06-1.png", name: "블루 스카이 레몬트", desc: "상큼한 레몬 아이스크림", month: "7월" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Current Month Feature */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="bg-white rounded-full w-72 h-72 flex items-center justify-center shadow-xl">
              <Image
                src="/icecream.png"
                alt="이달의 맛 아이스크림"
                width={280}
                height={280}
                className="w-64 h-64 object-contain"
              />
            </div>
            <div className="text-center md:text-left">
              <div className="inline-block bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
                12월 이달의 맛
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                아이스 고디바 초콜릿
              </h2>
              <p className="text-gray-600 text-lg mb-2">
                고디바 초콜릿 아이스크림과
              </p>
              <p className="text-gray-600 text-lg mb-6">
                초콜릿 토핑이 어우러져 깊고 진한 맛
              </p>
              <button className="bg-pink-500 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-600 transition-colors">
                자세히 보기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Months */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-12">지난 이달의 맛</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {monthlyFlavors.map((item, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform">
                  <div className="absolute top-4 left-4 bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
                    {item.month}
                  </div>
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-contain"
                  />
                </div>
                <span className="inline-block bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full mb-2">
                  {item.month}
                </span>
                <h4 className="font-bold text-base mb-1">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">이달의 맛 알림 받기</h3>
          <p className="text-white mb-8">매달 새로운 맛을 가장 먼저 만나보세요!</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              className="flex-1 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <button className="bg-white text-pink-500 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
              구독하기
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

