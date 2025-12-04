"use client";

import { useState } from "react";
import Image from "next/image";

type Event = {
  id: number;
  title: string;
  description: string;
  image: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
};

export default function EventManagement() {
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      title: "이달의 맛 출시 기념",
      description: "고디바 초콜릿 아이스크림 출시를 기념하여 싱글 레귤러 1+1",
      image: "/section08-1.png",
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      isActive: true,
    },
    {
      id: 2,
      title: "크리스마스 케이크 사전예약",
      description: "아이스크림 케이크 사전예약 시 최대 25% 할인",
      image: "/section08-2.png",
      startDate: "2024-12-01",
      endDate: "2024-12-20",
      isActive: true,
    },
    {
      id: 3,
      title: "해피포인트 2배 적립",
      description: "해피오더로 주문 시 해피포인트 2배 적립",
      image: "/section08-3.png",
      startDate: "2024-12-01",
      endDate: "2024-12-15",
      isActive: true,
    },
    {
      id: 4,
      title: "선물하기 이벤트",
      description: "선물하기로 케이크 구매 시 아이스크림 쿠폰 증정",
      image: "/section08-4.png",
      startDate: "2024-11-15",
      endDate: "2024-12-31",
      isActive: true,
    },
  ]);

  const toggleActive = (id: number) => {
    setEvents(events =>
      events.map(event =>
        event.id === id ? { ...event, isActive: !event.isActive } : event
      )
    );
  };

  const deleteEvent = (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      setEvents(events => events.filter(event => event.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">이벤트 관리</h2>
          <p className="text-gray-500">프로모션 및 이벤트를 관리합니다.</p>
        </div>
        <button
          onClick={() => {
            setEditingEvent(null);
            setShowModal(true);
          }}
          className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <span>+</span>
          <span>새 이벤트 등록</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">전체 이벤트</p>
          <p className="text-3xl font-bold mt-2">{events.length}개</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">진행중</p>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {events.filter(e => e.isActive).length}개
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">종료됨</p>
          <p className="text-3xl font-bold mt-2 text-gray-400">
            {events.filter(e => !e.isActive).length}개
          </p>
        </div>
      </div>

      {/* Events List */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h3 className="font-bold">이벤트 목록</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map(event => (
              <div
                key={event.id}
                className={`border rounded-xl overflow-hidden ${
                  event.isActive ? "" : "opacity-60"
                }`}
              >
                <div className="relative h-48">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                      event.isActive
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {event.isActive ? "진행중" : "종료"}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-2">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                  <p className="text-sm text-gray-500 mb-4">
                    📅 {event.startDate} ~ {event.endDate}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleActive(event.id)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm ${
                        event.isActive
                          ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          : "bg-green-100 text-green-600 hover:bg-green-200"
                      }`}
                    >
                      {event.isActive ? "종료하기" : "활성화"}
                    </button>
                    <button
                      onClick={() => {
                        setEditingEvent(event);
                        setShowModal(true);
                      }}
                      className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm hover:bg-blue-200"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-lg">
            <h3 className="text-xl font-bold mb-6">
              {editingEvent ? "이벤트 수정" : "새 이벤트 등록"}
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  이벤트명
                </label>
                <input
                  type="text"
                  defaultValue={editingEvent?.title}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="이벤트명을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  설명
                </label>
                <textarea
                  defaultValue={editingEvent?.description}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  rows={3}
                  placeholder="이벤트 설명을 입력하세요"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    시작일
                  </label>
                  <input
                    type="date"
                    defaultValue={editingEvent?.startDate}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    종료일
                  </label>
                  <input
                    type="date"
                    defaultValue={editingEvent?.endDate}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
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
                  {editingEvent ? "수정" : "등록"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

