import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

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

      {/* Sweet Spoon Logo Banner */}
      <section className="relative w-full">
        <Image
          src="/Gemini_Generated_Image_13e1u813e1u813e1.png"
          alt="Sweet Spoon"
          width={1920}
          height={200}
          className="w-full h-[120px] object-contain bg-pink-400"
        />
      </section>

      {/* New Baskinrobbins */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">New Baskinrobbins</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { img: "/Group 64.png", name: "고디바\n다크 크런치", desc: "진한 초콜릿의 바삭함" },
              { img: "/Group 65.png", name: "고디바\n바닐라 카라멜", desc: "달콤한 카라멜" },
              { img: "/Group 66.png", name: "딥초콜릿\n블라스트", desc: "진한 초콜릿 음료" },
              { img: "/Group 67.png", name: "고디바 아이스\n마카롱 초콜릿", desc: "고급 마카롱" },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="rounded-lg p-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-contain"
                  />
                </div>
                <div className="bg-[#FADADD] rounded-lg p-4 -mt-8 mx-2 relative z-10">
                  <h4 className="font-bold text-sm mb-2 whitespace-pre-line text-gray-800">{item.name}</h4>
                  <p className="text-xs text-gray-600 mb-4">{item.desc}</p>
                  <Link href="/menu">
                    <button className="bg-pink-400 text-white px-6 py-2 rounded-full text-sm hover:bg-pink-500">
                      더보기
                    </button>
                  </Link>
                </div>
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
              { img: "/icecream.png", name: "엄마는 외계인", desc: "블루베리와 바닐라의 조화" },
              { img: "/Group 69.png", name: "팝핑 스타 라이즈", desc: "톡톡 튀는 팝핑캔디" },
              { img: "/Group 68.png", name: "바람과 함께 사라지다", desc: "딸기와 크림치즈" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-[#FADADD] rounded-lg p-6">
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
                <Link href="/monthly-flavor">
                  <button className="bg-pink-400 text-white px-6 py-2 rounded-full text-sm hover:bg-pink-500">
                    더보기
                  </button>
                </Link>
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
              { img: "/section04-4 1.png", name: "고디바 초콜릿 초콜릿 케이크", desc: "진한 초콜릿의 풍미" },
              { img: "/section04-2 1.png", name: "빙글 스윙트리", desc: "겨울 특별 케이크" },
              { img: "/section04-3 1.png", name: "팡팡 스윗 드럼", desc: "축하를 위한 특별한 케이크" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-[#FADADD] rounded-lg p-6">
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
              { img: "/section07-2.png", name: "딸기", subtitle: "딸기 밀크쉐이크" },
              { img: "/section05-1 1.png", name: "초코", subtitle: "초코 밀크쉐이크" },
              { img: "/section07-6.png", name: "초코", subtitle: "초코 밀크쉐이크" },
              { img: "/section05-3 1.png", name: "딸기 연유라떼 블라스트", subtitle: "" },
              { img: "/section07-5 1.png", name: "오레오 쉐이크", subtitle: "" },
              { img: "/section07-5.png", name: "오레오 초코 블라스트", subtitle: "" },
            ].map((item, index) => (
              <div key={index} className="text-center bg-[#FADADD] rounded-lg p-6">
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
            <Link href="/store" className="block rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
              <Image
                src="/section06-1.png"
                alt="매장 찾기"
                width={600}
                height={300}
                className="w-full h-auto object-cover"
              />
            </Link>
            <Link href="/delivery" className="block rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
              <Image
                src="/section06-2.png"
                alt="배달 서비스"
                width={600}
                height={300}
                className="w-full h-auto object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* BR Event */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8">BR Event</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { img: "/section08-1.png", title: "이달의 맛" },
              { img: "/section08-2.png", title: "사전예약" },
              { img: "/section08-3.png", title: "선물하기" },
              { img: "/section08-4.png", title: "이벤트" },
            ].map((item, index) => (
              <Link href="/event" key={index} className="rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={300}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
