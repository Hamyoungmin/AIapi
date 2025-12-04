import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Menu() {
  const icecreams = [
    { img: "/Group 64.png", name: "고디바 다크 크런치", price: "3,500원" },
    { img: "/Group 65.png", name: "고디바 바닐라 카라멜", price: "3,500원" },
    { img: "/Group 66.png", name: "딥초콜릿 블라스트", price: "3,200원" },
    { img: "/Group 67.png", name: "고디바 아이스 마카롱 초콜릿", price: "3,500원" },
    { img: "/icecream.png", name: "엄마는 외계인", price: "3,000원" },
    { img: "/Group 69.png", name: "팝핑 스타 라이즈", price: "3,000원" },
    { img: "/Group 68.png", name: "바람과 함께 사라지다", price: "3,000원" },
    { img: "/icecream.png", name: "아이스 고디바", price: "3,800원" },
  ];

  const cakes = [
    { img: "/section04-4 1.png", name: "고디바 초콜릿 초콜릿 케이크", price: "32,000원" },
    { img: "/section04-2 1.png", name: "빙글 스윙트리", price: "28,000원" },
    { img: "/section04-3 1.png", name: "팡팡 스윗 드럼", price: "35,000원" },
  ];

  const beverages = [
    { img: "/section07-2.png", name: "딸기 밀크쉐이크", price: "5,500원" },
    { img: "/section05-1 1.png", name: "초코 밀크쉐이크", price: "5,500원" },
    { img: "/section05-3 1.png", name: "딸기 연유라떼 블라스트", price: "5,000원" },
    { img: "/section07-5.png", name: "오레오 초코 블라스트", price: "6,000원" },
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

