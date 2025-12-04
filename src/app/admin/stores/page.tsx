"use client";

import { useState } from "react";

type Store = {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
  isOpen: boolean;
  manager: string;
};

export default function StoreManagement() {
  const [showModal, setShowModal] = useState(false);
  const [editingStore, setEditingStore] = useState<Store | null>(null);

  const [stores, setStores] = useState<Store[]>([
    {
      id: 1,
      name: "강남역점",
      address: "서울시 강남구 강남대로 396",
      phone: "02-1234-5678",
      hours: "10:00 - 22:00",
      isOpen: true,
      manager: "김지훈",
    },
    {
      id: 2,
      name: "홍대입구점",
      address: "서울시 마포구 양화로 188",
      phone: "02-2345-6789",
      hours: "10:00 - 23:00",
      isOpen: true,
      manager: "이수진",
    },
    {
      id: 3,
      name: "명동점",
      address: "서울시 중구 명동길 74",
      phone: "02-3456-7890",
      hours: "09:00 - 22:00",
      isOpen: false,
      manager: "박민수",
    },
    {
      id: 4,
      name: "잠실점",
      address: "서울시 송파구 올림픽로 300",
      phone: "02-4567-8901",
      hours: "10:00 - 21:00",
      isOpen: true,
      manager: "최영희",
    },
  ]);

  const toggleOpen = (id: number) => {
    setStores(stores =>
      stores.map(store =>
        store.id === id ? { ...store, isOpen: !store.isOpen } : store
      )
    );
  };

  const deleteStore = (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      setStores(stores => stores.filter(store => store.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">매장 관리</h2>
          <p className="text-gray-500">매장 정보 및 운영 상태를 관리합니다.</p>
        </div>
        <button
          onClick={() => {
            setEditingStore(null);
            setShowModal(true);
          }}
          className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <span>+</span>
          <span>새 매장 등록</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">전체 매장</p>
          <p className="text-3xl font-bold mt-2">{stores.length}개</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">영업중</p>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {stores.filter(s => s.isOpen).length}개
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">휴무</p>
          <p className="text-3xl font-bold mt-2 text-red-600">
            {stores.filter(s => !s.isOpen).length}개
          </p>
        </div>
      </div>

      {/* Stores List */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h3 className="font-bold">매장 목록</h3>
        </div>
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="pb-4">매장명</th>
                <th className="pb-4">주소</th>
                <th className="pb-4">연락처</th>
                <th className="pb-4">영업시간</th>
                <th className="pb-4">담당자</th>
                <th className="pb-4">상태</th>
                <th className="pb-4">관리</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(store => (
                <tr key={store.id} className="border-b last:border-0">
                  <td className="py-4">
                    <p className="font-medium">{store.name}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-gray-600 text-sm">{store.address}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm">{store.phone}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm">{store.hours}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm">{store.manager}</p>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => toggleOpen(store.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        store.isOpen
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {store.isOpen ? "영업중" : "휴무"}
                    </button>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingStore(store);
                          setShowModal(true);
                        }}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => deleteStore(store.id)}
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
          <div className="bg-white rounded-xl p-8 w-full max-w-lg">
            <h3 className="text-xl font-bold mb-6">
              {editingStore ? "매장 수정" : "새 매장 등록"}
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  매장명
                </label>
                <input
                  type="text"
                  defaultValue={editingStore?.name}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="매장명을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  주소
                </label>
                <input
                  type="text"
                  defaultValue={editingStore?.address}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="주소를 입력하세요"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    연락처
                  </label>
                  <input
                    type="tel"
                    defaultValue={editingStore?.phone}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    placeholder="02-0000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    담당자
                  </label>
                  <input
                    type="text"
                    defaultValue={editingStore?.manager}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    placeholder="담당자명"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  영업시간
                </label>
                <input
                  type="text"
                  defaultValue={editingStore?.hours}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="10:00 - 22:00"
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
                  {editingStore ? "수정" : "등록"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

