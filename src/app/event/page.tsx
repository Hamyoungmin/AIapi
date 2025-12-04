import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Event() {
  const events = [
    {
      img: "/Rectangle 371.png",
      title: "이달의 맛 출시 기념",
      desc: "고디바 초콜릿 아이스크림 출시를 기념하여 싱글 레귤러 1+1",
      period: "2024.12.01 ~ 2024.12.31",
      badge: "진행중",
    },
    {
      img: "/section04-4 1.png",
      title: "크리스마스 케이크 사전예약",
      desc: "아이스크림 케이크 사전예약 시 최대 25% 할인",
      period: "2024.12.01 ~ 2024.12.20",
      badge: "진행중",
    },
    {
      img: "/b8a1c48b0e4a9e2e512301db4425286c.png",
      title: "해피포인트 2배 적립",
      desc: "해피오더로 주문 시 해피포인트 2배 적립",
      period: "2024.12.01 ~ 2024.12.15",
      badge: "진행중",
    },
    {
      img: "/84c5e992f7cb7b08b61e5da6bc33f64e.png",
      title: "선물하기 이벤트",
      desc: "선물하기로 케이크 구매 시 아이스크림 쿠폰 증정",
      period: "2024.11.15 ~ 2024.12.31",
      badge: "진행중",
    },
  ];

  const pastEvents = [
    {
      img: "/45fe5c525fba0ae0a32631513a356ff4.jpg",
      title: "스위트 스푼에서 초청한 아티스트",
      desc: "특별한 아티스트와 함께한 시간",
      period: "2024.10.15 ~ 2024.10.31",
      badge: "종료",
    },
    {
      img: "/4606a73565d95a7c578c9d217ec7c86e.png",
      title: "가을 맞이 이벤트 시음회",
      desc: "가을 시즌 아이스크림 시음회",
      period: "2024.09.01 ~ 2024.09.30",
      badge: "종료",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Current Events */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">진행중인 이벤트</h2>
          <p className="text-gray-600 text-center mb-12">지금 참여할 수 있는 이벤트를 확인하세요</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer hover:shadow-xl transition-shadow">
                <div className={`relative h-64 overflow-hidden flex items-center justify-center ${index !== 0 ? 'bg-gray-100' : ''}`}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={400}
                    className={`group-hover:scale-105 transition-transform duration-300 ${
                      index === 0 
                        ? 'w-full h-full object-cover' 
                        : 'w-72 h-60 object-contain'
                    }`}
                  />
                  <span className="absolute top-4 left-4 bg-pink-500 text-white text-sm px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{item.period}</span>
                    <button className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                      자세히 보기
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">지난 이벤트</h2>
          <p className="text-gray-600 text-center mb-12">종료된 이벤트를 확인하세요</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-70">
            {pastEvents.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={300}
                    className="w-full h-full object-cover grayscale"
                  />
                  <span className="absolute top-4 left-4 bg-gray-500 text-white text-sm px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-600">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{item.desc}</p>
                  <span className="text-sm text-gray-400">{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Notice */}
      <section className="py-16 bg-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">이벤트 알림 신청</h3>
          <p className="text-white mb-8">새로운 이벤트 소식을 가장 먼저 받아보세요!</p>
          <button className="bg-white text-pink-500 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
            알림 신청하기
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

