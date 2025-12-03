import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Menu() {
  const icecreams = [
    { img: "/section04-2 1.png", name: "고디바 다크 초콜릿", price: "3,500원" },
    { img: "/section04-3 1.png", name: "고디바 화이트 카라멜", price: "3,500원" },
    { img: "/section04-4 1.png", name: "듀 솔티 밤시카토", price: "3,200원" },
    { img: "/section05-1 1.png", name: "고디바 아몬드 화이트", price: "3,500원" },
    { img: "/section05-3 1.png", name: "엄마는 외계인", price: "3,000원" },
    { img: "/section06-1.png", name: "블루 스카이 레몬트", price: "3,000원" },
    { img: "/section06-2.png", name: "바람과 함께 사라지다", price: "3,000원" },
    { img: "/icecream.png", name: "아이스 고디바", price: "3,800원" },
  ];

  const cakes = [
    { img: "/section07-2.png", name: "고디바 초콜릿 케이크", price: "32,000원" },
    { img: "/section07-5.png", name: "볼 스노우먼", price: "28,000원" },
    { img: "/section07-6.png", name: "행복 드럼 케이크", price: "35,000원" },
  ];

  const beverages = [
    { img: "/section08-1.png", name: "딸기 밀크쉐이크", price: "5,500원" },
    { img: "/section08-2.png", name: "초코 밀크쉐이크", price: "5,500원" },
    { img: "/section08-3.png", name: "바닐라 쉐이크", price: "5,000원" },
    { img: "/section08-4.png", name: "딸기 딜라이트 블라스트", price: "6,000원" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Category Tabs */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <a href="#icecream" className="bg-pink-500 text-white px-6 py-2 rounded-full font-medium hover:bg-pink-600 transition-colors">
              아이스크림
            </a>
            <a href="#cake" className="bg-white text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-pink-100 transition-colors border">
              아이스크림 케이크
            </a>
            <a href="#beverage" className="bg-white text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-pink-100 transition-colors border">
              음료
            </a>
          </div>
        </div>
      </section>

      {/* Ice Cream Section */}
      <section id="icecream" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">아이스크림</h2>
          <p className="text-gray-600 text-center mb-12">31가지 맛의 프리미엄 아이스크림</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {icecreams.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-gradient-to-b from-pink-50 to-white rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform shadow-sm group-hover:shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={180}
                    height={180}
                    className="w-full h-40 object-contain"
                  />
                </div>
                <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                <p className="text-pink-500 font-medium">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cake Section */}
      <section id="cake" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">아이스크림 케이크</h2>
          <p className="text-gray-600 text-center mb-12">특별한 날을 위한 달콤한 선택</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cakes.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-white rounded-2xl p-8 mb-4 transform group-hover:scale-105 transition-transform shadow-md group-hover:shadow-xl">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={250}
                    height={250}
                    className="w-full h-56 object-contain"
                  />
                </div>
                <h4 className="font-bold text-lg mb-2">{item.name}</h4>
                <p className="text-pink-500 font-bold text-xl">{item.price}</p>
                <button className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                  주문하기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beverage Section */}
      <section id="beverage" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">음료</h2>
          <p className="text-gray-600 text-center mb-12">시원하고 달콤한 쉐이크 & 블라스트</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {beverages.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform shadow-sm group-hover:shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={150}
                    height={200}
                    className="w-full h-48 object-contain"
                  />
                </div>
                <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                <p className="text-pink-500 font-medium">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

