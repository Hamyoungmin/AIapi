"use client";

import { useState } from "react";
import Image from "next/image";

type MenuItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  isAvailable: boolean;
  isMonthlyFlavor: boolean;
};

export default function MenuManagement() {
  const [activeTab, setActiveTab] = useState("icecream");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: 1, name: "고디바 다크 크런치", category: "icecream", price: 3500, image: "/Group 64.png", isAvailable: true, isMonthlyFlavor: true },
    { id: 2, name: "고디바 바닐라 카라멜", category: "icecream", price: 3500, image: "/Group 65.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 3, name: "딥초콜릿 블라스트", category: "icecream", price: 3200, image: "/Group 66.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 4, name: "고디바 아이스 마카롱 초콜릿", category: "icecream", price: 3500, image: "/Group 67.png", isAvailable: false, isMonthlyFlavor: false },
    { id: 5, name: "엄마는 외계인", category: "icecream", price: 3000, image: "/icecream.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 6, name: "팝핑 스타 라이즈", category: "icecream", price: 3000, image: "/Group 69.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 7, name: "고디바 초콜릿 초콜릿 케이크", category: "cake", price: 32000, image: "/section04-4 1.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 8, name: "빙글 스윙트리", category: "cake", price: 28000, image: "/section04-2 1.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 9, name: "팡팡 스윗 드럼", category: "cake", price: 35000, image: "/section04-3 1.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 10, name: "딸기 밀크쉐이크", category: "beverage", price: 5500, image: "/section07-2.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 11, name: "딸기 연유라떼 블라스트", category: "beverage", price: 5000, image: "/section05-3 1.png", isAvailable: true, isMonthlyFlavor: false },
    { id: 12, name: "오레오 초코 블라스트", category: "beverage", price: 6000, image: "/section07-5.png", isAvailable: true, isMonthlyFlavor: false },
  ]);

  const tabs = [
    { id: "icecream", label: "아이스크림", icon: "🍦" },
    { id: "cake", label: "케이크", icon: "🎂" },
    { id: "beverage", label: "음료", icon: "🥤" },
  ];

  const filteredItems = menuItems.filter(item => item.category === activeTab);

  const toggleAvailability = (id: number) => {
    setMenuItems(items =>
      items.map(item =>
        item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
      )
    );
  };

  const toggleMonthlyFlavor = (id: number) => {
    setMenuItems(items =>
      items.map(item =>
        item.id === id ? { ...item, isMonthlyFlavor: !item.isMonthlyFlavor } : item
      )
    );
  };

  const deleteItem = (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      setMenuItems(items => items.filter(item => item.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">메뉴 관리</h2>
          <p className="text-gray-500">아이스크림, 케이크, 음료 메뉴를 관리합니다.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setShowModal(true);
          }}
          className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <span>+</span>
          <span>새 메뉴 추가</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-b-2 border-pink-500 text-pink-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
              <span className="ml-2 bg-gray-100 px-2 py-1 rounded-full text-xs">
                {menuItems.filter(item => item.category === tab.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Menu List */}
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="pb-4">이미지</th>
                <th className="pb-4">메뉴명</th>
                <th className="pb-4">가격</th>
                <th className="pb-4">상태</th>
                <th className="pb-4">이달의 맛</th>
                <th className="pb-4">관리</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="py-4">
                    <p className="font-medium">{item.name}</p>
                  </td>
                  <td className="py-4">
                    <p className="font-medium">₩{item.price.toLocaleString()}</p>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.isAvailable
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.isAvailable ? "판매중" : "품절"}
                    </button>
                  </td>
                  <td className="py-4">
                    {item.category === "icecream" && (
                      <button
                        onClick={() => toggleMonthlyFlavor(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.isMonthlyFlavor
                            ? "bg-pink-100 text-pink-800"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.isMonthlyFlavor ? "⭐ 이달의 맛" : "일반"}
                      </button>
                    )}
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingItem(item);
                          setShowModal(true);
                        }}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="px-3 py-1 bg-red-100 text-red-600 rounded text-sm hover:bg-red-200"
                      >
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md">
            <h3 className="text-xl font-bold mb-6">
              {editingItem ? "메뉴 수정" : "새 메뉴 추가"}
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  메뉴명
                </label>
                <input
                  type="text"
                  defaultValue={editingItem?.name}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="메뉴명을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카테고리
                </label>
                <select
                  defaultValue={editingItem?.category || activeTab}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                >
                  <option value="icecream">아이스크림</option>
                  <option value="cake">케이크</option>
                  <option value="beverage">음료</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  가격
                </label>
                <input
                  type="number"
                  defaultValue={editingItem?.price}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="가격을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  이미지
                </label>
                <input
                  type="file"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
                >
                  {editingItem ? "수정" : "추가"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

