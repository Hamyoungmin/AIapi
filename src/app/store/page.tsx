"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Store() {
  const [selectedRegion, setSelectedRegion] = useState("서울");

  const regions = ["서울", "경기", "인천", "부산", "대구", "광주", "대전", "울산", "세종", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"];

  const stores = [
    { name: "배스킨라빈스 강남역점", address: "서울특별시 강남구 강남대로 396", phone: "02-1234-5678", hours: "10:00 - 22:00" },
    { name: "배스킨라빈스 홍대점", address: "서울특별시 마포구 양화로 188", phone: "02-2345-6789", hours: "10:00 - 23:00" },
    { name: "배스킨라빈스 명동점", address: "서울특별시 중구 명동길 74", phone: "02-3456-7890", hours: "09:00 - 22:00" },
    { name: "배스킨라빈스 잠실점", address: "서울특별시 송파구 올림픽로 240", phone: "02-4567-8901", hours: "10:00 - 22:00" },
    { name: "배스킨라빈스 신촌점", address: "서울특별시 서대문구 신촌로 129", phone: "02-5678-9012", hours: "10:00 - 22:00" },
    { name: "배스킨라빈스 건대입구점", address: "서울특별시 광진구 능동로 120", phone: "02-6789-0123", hours: "10:00 - 23:00" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Search Section */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="매장명 또는 주소를 검색하세요"
                className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
              <button className="bg-pink-500 text-white px-8 py-3 rounded-full font-medium hover:bg-pink-600 transition-colors">
                검색
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Region Filter */}
      <section className="py-6 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedRegion === region
                    ? "bg-pink-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-pink-100"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Store List & Map */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Store List */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-6">{selectedRegion} 지역 매장</h2>
              {stores.map((store, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-100">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{store.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {store.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {store.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {store.hours}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 bg-pink-500 text-white py-2 rounded-full text-sm hover:bg-pink-600 transition-colors">
                      길찾기
                    </button>
                    <button className="flex-1 border border-pink-500 text-pink-500 py-2 rounded-full text-sm hover:bg-pink-50 transition-colors">
                      전화하기
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-xl h-[600px] flex items-center justify-center sticky top-24">
              <div className="text-center text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-lg font-medium">지도 영역</p>
                <p className="text-sm">매장을 선택하면 위치가 표시됩니다</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

