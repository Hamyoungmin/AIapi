"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Menu() {
  const [activeSection, setActiveSection] = useState("icecream");

  // 부드러운 스크롤 함수
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId); // 클릭 시 즉시 활성화
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 120; // 헤더 높이 고려
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // 스크롤 위치에 따라 활성 섹션 감지
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["icecream", "cake", "beverage"];
      const scrollPosition = window.scrollY + 200;
      
      // 페이지 맨 아래에 도달했는지 확인 (Footer 전)
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200;
      
      if (isAtBottom) {
        setActiveSection("beverage");
        return;
      }

      // 음료 섹션 시작점 체크
      const beverageElement = document.getElementById("beverage");
      if (beverageElement) {
        const beverageTop = beverageElement.offsetTop - 200;
        if (scrollPosition >= beverageTop) {
          setActiveSection("beverage");
          return;
        }
      }

      // 케이크 섹션 체크
      const cakeElement = document.getElementById("cake");
      if (cakeElement) {
        const cakeTop = cakeElement.offsetTop - 200;
        if (scrollPosition >= cakeTop) {
          setActiveSection("cake");
          return;
        }
      }

      // 아이스크림 섹션 (기본)
      setActiveSection("icecream");
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // 초기 실행

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
            <button 
              onClick={() => scrollToSection("icecream")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeSection === "icecream" 
                  ? "bg-pink-500 text-white shadow-lg scale-105" 
                  : "bg-white text-gray-700 hover:bg-pink-100 border"
              }`}
            >
              아이스크림
            </button>
            <button 
              onClick={() => scrollToSection("cake")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeSection === "cake" 
                  ? "bg-pink-500 text-white shadow-lg scale-105" 
                  : "bg-white text-gray-700 hover:bg-pink-100 border"
              }`}
            >
              아이스크림 케이크
            </button>
            <button 
              onClick={() => scrollToSection("beverage")}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeSection === "beverage" 
                  ? "bg-pink-500 text-white shadow-lg scale-105" 
                  : "bg-white text-gray-700 hover:bg-pink-100 border"
              }`}
            >
              음료
            </button>
          </div>
        </div>
      </section>

      {/* Ice Cream Section */}
      <section id="icecream" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">아이스크림</h2>
            <p className="text-gray-600">31가지 맛의 프리미엄 아이스크림</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {icecreams.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-gradient-to-b from-pink-50 to-white rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform shadow-sm group-hover:shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={180}
                    height={180}
                    className="w-full h-44 object-contain"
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
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">아이스크림 케이크</h2>
            <p className="text-gray-600">특별한 날을 위한 달콤한 선택</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cakes.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-white rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform shadow-md group-hover:shadow-xl">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={220}
                    height={220}
                    className="w-full h-52 object-contain"
                  />
                </div>
                <h4 className="font-bold text-base mb-1">{item.name}</h4>
                <p className="text-pink-500 font-bold text-lg">{item.price}</p>
                <button className="mt-3 bg-pink-500 text-white px-5 py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                  주문하기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beverage Section */}
      <section id="beverage" className="pt-16 pb-64 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">음료</h2>
            <p className="text-gray-600">시원하고 달콤한 쉐이크 & 블라스트</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {beverages.map((item, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-6 mb-4 transform group-hover:scale-105 transition-transform shadow-sm group-hover:shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={180}
                    height={220}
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

