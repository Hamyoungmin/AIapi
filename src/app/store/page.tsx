"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Store() {
  const [selectedRegion, setSelectedRegion] = useState("서울");
  const [selectedStore, setSelectedStore] = useState<string | null>(null);

  const regions = ["서울", "경기", "인천", "부산", "대구", "광주", "대전", "울산", "세종", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"];

  const storesByRegion: { [key: string]: { name: string; address: string; phone: string; hours: string }[] } = {
    "서울": [
      { name: "스위트스푼 강남역점", address: "서울특별시 강남구 강남대로 396", phone: "02-1234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 홍대점", address: "서울특별시 마포구 양화로 188", phone: "02-2345-6789", hours: "10:00 - 23:00" },
      { name: "스위트스푼 명동점", address: "서울특별시 중구 명동길 74", phone: "02-3456-7890", hours: "09:00 - 22:00" },
      { name: "스위트스푼 잠실점", address: "서울특별시 송파구 올림픽로 240", phone: "02-4567-8901", hours: "10:00 - 22:00" },
      { name: "스위트스푼 신촌점", address: "서울특별시 서대문구 신촌로 129", phone: "02-5678-9012", hours: "10:00 - 22:00" },
      { name: "스위트스푼 건대입구점", address: "서울특별시 광진구 능동로 120", phone: "02-6789-0123", hours: "10:00 - 23:00" },
    ],
    "경기": [
      { name: "스위트스푼 수원역점", address: "경기도 수원시 팔달구 덕영대로 924", phone: "031-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 분당서현점", address: "경기도 성남시 분당구 서현로 180", phone: "031-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 일산점", address: "경기도 고양시 일산동구 중앙로 1261", phone: "031-345-6789", hours: "10:00 - 23:00" },
      { name: "스위트스푼 평택점", address: "경기도 평택시 평택로 39", phone: "031-456-7890", hours: "10:00 - 22:00" },
      { name: "스위트스푼 용인수지점", address: "경기도 용인시 수지구 포은대로 536", phone: "031-567-8901", hours: "10:00 - 22:00" },
    ],
    "인천": [
      { name: "스위트스푼 부평역점", address: "인천광역시 부평구 부평대로 301", phone: "032-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 송도점", address: "인천광역시 연수구 송도과학로 32", phone: "032-234-5678", hours: "10:00 - 23:00" },
      { name: "스위트스푼 구월동점", address: "인천광역시 남동구 구월로 177", phone: "032-345-6789", hours: "10:00 - 22:00" },
      { name: "스위트스푼 주안역점", address: "인천광역시 미추홀구 주안로 70", phone: "032-456-7890", hours: "09:00 - 22:00" },
    ],
    "부산": [
      { name: "스위트스푼 서면점", address: "부산광역시 부산진구 서면로 68", phone: "051-123-4567", hours: "10:00 - 23:00" },
      { name: "스위트스푼 해운대점", address: "부산광역시 해운대구 해운대로 570", phone: "051-234-5678", hours: "10:00 - 23:00" },
      { name: "스위트스푼 광복동점", address: "부산광역시 중구 광복로 62", phone: "051-345-6789", hours: "10:00 - 22:00" },
      { name: "스위트스푼 센텀시티점", address: "부산광역시 해운대구 센텀중앙로 97", phone: "051-456-7890", hours: "10:00 - 22:00" },
    ],
    "대구": [
      { name: "스위트스푼 동성로점", address: "대구광역시 중구 동성로2가 141", phone: "053-123-4567", hours: "10:00 - 23:00" },
      { name: "스위트스푼 수성점", address: "대구광역시 수성구 달구벌대로 2489", phone: "053-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 반월당점", address: "대구광역시 중구 중앙대로 412", phone: "053-345-6789", hours: "10:00 - 22:00" },
    ],
    "광주": [
      { name: "스위트스푼 충장로점", address: "광주광역시 동구 충장로 50", phone: "062-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 상무지구점", address: "광주광역시 서구 상무중앙로 110", phone: "062-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 수완점", address: "광주광역시 광산구 수완로 128", phone: "062-345-6789", hours: "10:00 - 23:00" },
    ],
    "대전": [
      { name: "스위트스푼 둔산점", address: "대전광역시 서구 둔산로 121", phone: "042-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 은행동점", address: "대전광역시 중구 중앙로 136", phone: "042-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 유성점", address: "대전광역시 유성구 대학로 56", phone: "042-345-6789", hours: "10:00 - 23:00" },
    ],
    "울산": [
      { name: "스위트스푼 삼산점", address: "울산광역시 남구 삼산로 288", phone: "052-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 성남동점", address: "울산광역시 중구 성남로 97", phone: "052-234-5678", hours: "10:00 - 22:00" },
    ],
    "세종": [
      { name: "스위트스푼 세종시청점", address: "세종특별자치시 한누리대로 2130", phone: "044-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 조치원점", address: "세종특별자치시 조치원읍 군청로 91", phone: "044-234-5678", hours: "10:00 - 21:00" },
    ],
    "강원": [
      { name: "스위트스푼 춘천명동점", address: "강원도 춘천시 중앙로 67", phone: "033-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 원주점", address: "강원도 원주시 중앙로 100", phone: "033-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 강릉점", address: "강원도 강릉시 경강로 2065", phone: "033-345-6789", hours: "09:00 - 22:00" },
    ],
    "충북": [
      { name: "스위트스푼 청주성안길점", address: "충청북도 청주시 상당구 상당로 64", phone: "043-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 충주점", address: "충청북도 충주시 중앙로 50", phone: "043-234-5678", hours: "10:00 - 21:00" },
    ],
    "충남": [
      { name: "스위트스푼 천안신부점", address: "충청남도 천안시 동남구 신부광장로 16", phone: "041-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 아산점", address: "충청남도 아산시 배방읍 장재로 158", phone: "041-234-5678", hours: "10:00 - 22:00" },
    ],
    "전북": [
      { name: "스위트스푼 전주객사점", address: "전라북도 전주시 완산구 전주객사3길 22", phone: "063-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 군산점", address: "전라북도 군산시 중앙로 177", phone: "063-234-5678", hours: "10:00 - 21:00" },
    ],
    "전남": [
      { name: "스위트스푼 여수점", address: "전라남도 여수시 좌수영로 270", phone: "061-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 순천점", address: "전라남도 순천시 장천로 65", phone: "061-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 목포점", address: "전라남도 목포시 원산로 29", phone: "061-345-6789", hours: "10:00 - 21:00" },
    ],
    "경북": [
      { name: "스위트스푼 포항점", address: "경상북도 포항시 북구 중앙로 248", phone: "054-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 경주점", address: "경상북도 경주시 원화로 272", phone: "054-234-5678", hours: "10:00 - 22:00" },
    ],
    "경남": [
      { name: "스위트스푼 창원상남점", address: "경상남도 창원시 성산구 상남로 133", phone: "055-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 김해점", address: "경상남도 김해시 분성로 229", phone: "055-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 진주점", address: "경상남도 진주시 진양호로 597", phone: "055-345-6789", hours: "10:00 - 21:00" },
    ],
    "제주": [
      { name: "스위트스푼 제주연동점", address: "제주특별자치도 제주시 연동 312", phone: "064-123-4567", hours: "10:00 - 22:00" },
      { name: "스위트스푼 서귀포점", address: "제주특별자치도 서귀포시 중앙로 55", phone: "064-234-5678", hours: "10:00 - 22:00" },
      { name: "스위트스푼 제주공항점", address: "제주특별자치도 제주시 공항로 2", phone: "064-345-6789", hours: "07:00 - 21:00" },
    ],
  };

  const stores = storesByRegion[selectedRegion] || [];

  const getGoogleMapsUrl = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    return `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
  };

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
                <div 
                  key={index} 
                  className={`bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer border-2 ${
                    selectedStore === store.address ? "border-pink-500" : "border-gray-100"
                  }`}
                  onClick={() => setSelectedStore(store.address)}
                >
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

            {/* Google Maps */}
            <div className="bg-gray-200 rounded-xl h-[600px] overflow-hidden sticky top-24">
              {selectedStore ? (
                <iframe
                  src={getGoogleMapsUrl(selectedStore)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <p className="text-lg font-medium">지도 영역</p>
                    <p className="text-sm">매장을 선택하면 위치가 표시됩니다</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

