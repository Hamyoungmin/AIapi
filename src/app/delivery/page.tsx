"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Delivery() {
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");

  const popularItems = [
    { img: "/icecream.png", name: "아이스 고디바 초콜릿", price: "3,800원" },
    { img: "/section04-2 1.png", name: "고디바 다크 초콜릿", price: "3,500원" },
    { img: "/section07-5.png", name: "볼 스노우먼 케이크", price: "28,000원" },
    { img: "/section08-1.png", name: "딸기 밀크쉐이크", price: "5,500원" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Order Type Selection */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setOrderType("delivery")}
              className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
                orderType === "delivery"
                  ? "bg-pink-500 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-pink-50"
              }`}
            >
              🛵 배달 주문
            </button>
            <button
              onClick={() => setOrderType("pickup")}
              className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
                orderType === "pickup"
                  ? "bg-pink-500 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-pink-50"
              }`}
            >
              🏪 픽업 주문
            </button>
          </div>
        </div>
      </section>

      {/* Order Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          {orderType === "delivery" ? (
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-3xl p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-center">배달 주소 입력</h2>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="주소를 검색하세요"
                      className="flex-1 px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <button className="bg-pink-500 text-white px-6 py-4 rounded-xl font-medium hover:bg-pink-600 transition-colors">
                      검색
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="상세 주소를 입력하세요"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-600 mb-4">또는 배달 앱에서 주문하세요</p>
                <div className="flex justify-center gap-4">
                  <button className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                    배달의민족
                  </button>
                  <button className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors">
                    요기요
                  </button>
                  <button className="bg-red-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-600 transition-colors">
                    쿠팡이츠
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-pink-50 rounded-3xl p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-center">픽업 매장 찾기</h2>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="매장명 또는 주소를 검색하세요"
                      className="flex-1 px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <button className="bg-pink-500 text-white px-6 py-4 rounded-xl font-medium hover:bg-pink-600 transition-colors">
                      검색
                    </button>
                  </div>
                  <button className="w-full bg-gray-100 text-gray-700 px-6 py-4 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    현재 위치로 찾기
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold mb-4">가까운 매장</h3>
                <div className="space-y-4">
                  {["강남역점", "홍대점", "신촌점"].map((store, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-pink-50 cursor-pointer transition-colors">
                      <div>
                        <h4 className="font-medium">배스킨라빈스 {store}</h4>
                        <p className="text-sm text-gray-500">도보 {5 + index * 3}분</p>
                      </div>
                      <button className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                        선택
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">인기 주문 메뉴</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {popularItems.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <div className="mb-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={150}
                    height={150}
                    className="w-full h-32 object-contain"
                  />
                </div>
                <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                <p className="text-pink-500 font-medium">{item.price}</p>
                <button className="mt-4 w-full bg-pink-500 text-white py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                  담기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download */}
      <section className="py-16 bg-pink-400">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">📱 해피오더 앱으로 더 편리하게!</h3>
          <p className="text-white mb-8">앱에서 주문하면 적립 혜택이 2배!</p>
          <div className="flex justify-center gap-4">
            <button className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              App Store
            </button>
            <button className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
              </svg>
              Google Play
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

