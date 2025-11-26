import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/icecream.png"
                alt="Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                이달의맛
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                MENU
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                EVENT
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                STORE
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                ABOUT
              </Link>
              <Link href="#" className="text-gray-700 hover:text-pink-500 font-medium">
                배달주문
              </Link>
            </nav>

            {/* Search Icon */}
            <button className="text-gray-700 hover:text-pink-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-pink-400 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-white mb-8 md:mb-0">
              <div className="inline-block bg-white text-pink-500 px-4 py-1 rounded-full text-sm font-bold mb-4">
                12월 이달의 맛
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                아이스<br />고디바 초콜릿
              </h1>
              <p className="text-lg md:text-xl mb-2">
                고디바 초콜릿 아이스크림과<br />
                초콜릿 토핑이 어우러져
              </p>
              <p className="text-lg md:text-xl">
                깊고 진한 고디바 초콜릿 아이스크림
              </p>
            </div>
            <div className="relative">
              <div className="bg-white rounded-full w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                <Image
                  src="/icecream.png"
                  alt="이달의 맛 아이스크림"
                  width={300}
                  height={300}
                  className="w-56 h-56 md:w-72 md:h-72 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Title */}
      <section className="py-8 bg-gray-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Menu</h2>
        </div>
      </section>

      {/* Baskin Robbins Logo Banner */}
      <section className="bg-pink-400 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl font-bold text-white" style={{fontFamily: 'Arial Black, sans-serif'}}>
              baskin<span className="text-blue-600">BR</span>robbins
            </h2>
          </div>
        </div>
      </section>

      {/* New Baskinrobbins */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">New Baskinrobbins</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { img: "/section04-2 1.png", name: "고디바\n다크 초콜릿", desc: "프리미엄 초콜릿" },
              { img: "/section04-3 1.png", name: "고디바\n화이트 카라멜", desc: "스위트한맛" },
              { img: "/section04-4 1.png", name: "듀 솔티 밤시카토", desc: "바삭한 캐러멜" },
              { img: "/section05-1 1.png", name: "고디바 아몬드\n화이트 초콜릿", desc: "프리미엄 화이트 초콜릿" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-amber-100 rounded-lg p-6 mb-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-contain"
                  />
                </div>
                <h4 className="font-bold text-sm mb-2 whitespace-pre-line">{item.name}</h4>
                <p className="text-xs text-gray-600 mb-4">{item.desc}</p>
                <button className="bg-pink-400 text-white px-6 py-2 rounded-full text-sm hover:bg-pink-500">
                  더보기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Best Icecream */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">Monthly Best Icecream</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "/section05-3 1.png", name: "엄마는 외계인", desc: "블루베리와 바닐라의 조화" },
              { img: "/section06-1.png", name: "블루 스카이 레몬트", desc: "상큼한 레몬 아이스크림" },
              { img: "/section06-2.png", name: "바람과 함께 사라지다", desc: "딸기와 크림치즈" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-white rounded-lg p-6">
                <div className="mb-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={250}
                    height={250}
                    className="w-full h-56 object-contain"
                  />
                </div>
                <h4 className="font-bold text-base mb-2">{item.name}</h4>
                <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                <button className="bg-pink-400 text-white px-6 py-2 rounded-full text-sm hover:bg-pink-500">
                  더보기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Icecream Cake */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">Best Icecream Cake</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "/section07-2.png", name: "고디바 초콜릿 초콜릿 케이크", desc: "진한 초콜릿의 풍미" },
              { img: "/section07-5.png", name: "볼 스노우먼", desc: "겨울 특별 케이크" },
              { img: "/section07-6.png", name: "행복 드럼 케이크", desc: "축하를 위한 특별한 케이크" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-gray-50 rounded-lg p-6">
                <div className="mb-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={250}
                    height={250}
                    className="w-full h-56 object-contain"
                  />
                </div>
                <h4 className="font-bold text-base mb-2">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beverage */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">Beverage</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { img: "/section08-1.png", name: "딸기", subtitle: "딸기 밀크쉐이크" },
              { img: "/section08-2.png", name: "초코", subtitle: "초코 밀크쉐이크" },
              { img: "/section08-3.png", name: "초코", subtitle: "초코 밀크쉐이크" },
              { img: "/section08-4.png", name: "딸기 딜라이트블라스트", subtitle: "" },
              { img: "/section08-2.png", name: "오레오 쉐이크", subtitle: "" },
              { img: "/section08-3.png", name: "초코 칩 쉐이크", subtitle: "" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-white rounded-lg p-6">
                <div className="mb-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={150}
                    height={200}
                    className="w-full h-48 object-contain"
                  />
                </div>
                <h4 className="font-bold text-sm">{item.name}</h4>
                {item.subtitle && <p className="text-xs text-gray-600">{item.subtitle}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Order & Delivery */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">Happy order & Delivery</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-gray-300 to-gray-200 rounded-lg p-8 text-center">
              <h4 className="text-xl font-bold mb-4">
                내주변 가장 가까운 배스킨라빈스 매장을 찾아보세요!
              </h4>
              <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-100">
                🔍 매장 찾기
              </button>
            </div>
            <div className="bg-pink-50 rounded-lg p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🛵</div>
                <h4 className="text-xl font-bold mb-2">배스킨라빈스</h4>
                <p className="text-gray-700 mb-2">모바일에서 주문 후 매장에서 픽업</p>
                <p className="text-sm text-gray-600">픽업 시간: 10:00-21:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BR Event */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">BR Event</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { img: "/Group 64.png", title: "이달의 맛", color: "bg-amber-800" },
              { img: "/Group 65.png", title: "사전예약", color: "bg-pink-500" },
              { img: "/Group 66.png", title: "선물하기", color: "bg-green-900" },
              { img: "/Group 67.png", title: "이벤트", color: "bg-teal-700" },
            ].map((item, index) => (
              <div key={index} className={`${item.color} rounded-lg overflow-hidden`}>
                <div className="aspect-square relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-gray-600">
            <div className="flex justify-center space-x-4 mb-4">
              <Link href="#" className="hover:text-pink-500">이용약관</Link>
              <Link href="#" className="hover:text-pink-500">개인정보처리방침</Link>
              <Link href="#" className="hover:text-pink-500">영상정보처리기기</Link>
              <Link href="#" className="hover:text-pink-500">법적고지</Link>
              <Link href="#" className="hover:text-pink-500">사이트맵</Link>
              <Link href="#" className="hover:text-pink-500">고객센터</Link>
            </div>
            <p className="text-gray-500">© 2024 Baskin Robbins. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
