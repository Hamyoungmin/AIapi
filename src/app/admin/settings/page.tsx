"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "일반 설정" },
    { id: "delivery", label: "배달 설정" },
    { id: "notification", label: "알림 설정" },
    { id: "admin", label: "관리자 계정" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">설정</h2>
        <p className="text-gray-500">사이트 및 서비스 설정을 관리합니다.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-64">
          <div className="bg-white rounded-xl shadow-sm p-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? "bg-pink-500 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl shadow-sm p-6">
          {activeTab === "general" && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">일반 설정</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    사이트명
                  </label>
                  <input
                    type="text"
                    defaultValue="Sweet Spoon"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    대표 연락처
                  </label>
                  <input
                    type="tel"
                    defaultValue="1588-1234"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    대표 이메일
                  </label>
                  <input
                    type="email"
                    defaultValue="contact@sweetspoon.kr"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    사업자등록번호
                  </label>
                  <input
                    type="text"
                    defaultValue="123-45-67890"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
              </div>
              <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
                저장하기
              </button>
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">배달 설정</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    기본 배달비
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue="3000"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <span className="text-gray-500">원</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    무료 배달 기준 금액
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue="20000"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <span className="text-gray-500">원 이상</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    최소 주문 금액
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue="10000"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <span className="text-gray-500">원</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    배달 가능 시간
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      defaultValue="10:00"
                      className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                    <span className="text-gray-500">~</span>
                    <input
                      type="time"
                      defaultValue="21:00"
                      className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>
              </div>
              <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
                저장하기
              </button>
            </div>
          )}

          {activeTab === "notification" && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">알림 설정</h3>
              <div className="space-y-4">
                {[
                  { label: "새 주문 알림", desc: "새로운 주문이 들어올 때 알림", defaultChecked: true },
                  { label: "재고 부족 알림", desc: "재고가 5개 미만일 때 알림", defaultChecked: true },
                  { label: "리뷰 알림", desc: "새로운 리뷰가 등록될 때 알림", defaultChecked: false },
                  { label: "회원가입 알림", desc: "새로운 회원이 가입할 때 알림", defaultChecked: false },
                  { label: "일일 리포트", desc: "매일 자정에 일일 리포트 전송", defaultChecked: true },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
                    </label>
                  </div>
                ))}
              </div>
              <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
                저장하기
              </button>
            </div>
          )}

          {activeTab === "admin" && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">관리자 계정</h3>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-pink-100 rounded-full"></div>
                      <div>
                        <p className="font-medium">관리자</p>
                        <p className="text-sm text-gray-500">admin@sweetspoon.kr</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">슈퍼 관리자</span>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full"></div>
                      <div>
                        <p className="font-medium">매장 관리자</p>
                        <p className="text-sm text-gray-500">store@sweetspoon.kr</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">매장 관리자</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
                  + 관리자 추가
                </button>
                <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50">
                  비밀번호 변경
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

