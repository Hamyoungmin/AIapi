"use client";

import { useState } from "react";

type Member = {
  id: number;
  name: string;
  email: string;
  phone: string;
  grade: "일반" | "실버" | "골드" | "VIP";
  points: number;
  totalOrders: number;
  createdAt: string;
};

export default function MemberManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showPointModal, setShowPointModal] = useState(false);

  const [members] = useState<Member[]>([
    {
      id: 1,
      name: "김민수",
      email: "minsu@email.com",
      phone: "010-1234-5678",
      grade: "VIP",
      points: 15000,
      totalOrders: 52,
      createdAt: "2023-05-15",
    },
    {
      id: 2,
      name: "이지은",
      email: "jieun@email.com",
      phone: "010-2345-6789",
      grade: "골드",
      points: 8500,
      totalOrders: 28,
      createdAt: "2023-08-22",
    },
    {
      id: 3,
      name: "박서준",
      email: "seojun@email.com",
      phone: "010-3456-7890",
      grade: "실버",
      points: 3200,
      totalOrders: 12,
      createdAt: "2024-01-10",
    },
    {
      id: 4,
      name: "최유나",
      email: "yuna@email.com",
      phone: "010-4567-8901",
      grade: "일반",
      points: 800,
      totalOrders: 3,
      createdAt: "2024-09-05",
    },
    {
      id: 5,
      name: "정다은",
      email: "daeun@email.com",
      phone: "010-5678-9012",
      grade: "골드",
      points: 7200,
      totalOrders: 24,
      createdAt: "2023-11-18",
    },
  ]);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "VIP": return "bg-purple-100 text-purple-800";
      case "골드": return "bg-yellow-100 text-yellow-800";
      case "실버": return "bg-gray-200 text-gray-800";
      default: return "bg-blue-100 text-blue-800";
    }
  };

  const filteredMembers = members.filter(member =>
    member.name.includes(searchTerm) ||
    member.email.includes(searchTerm) ||
    member.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">회원 관리</h2>
        <p className="text-gray-500">회원 정보 및 포인트를 관리합니다.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">전체 회원</p>
          <p className="text-3xl font-bold mt-2">{members.length}명</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">VIP 회원</p>
          <p className="text-3xl font-bold mt-2 text-purple-600">
            {members.filter(m => m.grade === "VIP").length}명
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">골드 회원</p>
          <p className="text-3xl font-bold mt-2 text-yellow-600">
            {members.filter(m => m.grade === "골드").length}명
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">총 적립 포인트</p>
          <p className="text-3xl font-bold mt-2 text-pink-600">
            {members.reduce((sum, m) => sum + m.points, 0).toLocaleString()}P
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
              placeholder="이름, 이메일, 전화번호로 검색..."
            />
          </div>
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300">
            <option value="">전체 등급</option>
            <option value="VIP">VIP</option>
            <option value="골드">골드</option>
            <option value="실버">실버</option>
            <option value="일반">일반</option>
          </select>
        </div>
      </div>

      {/* Members List */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h3 className="font-bold">회원 목록</h3>
        </div>
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b">
                <th className="pb-4">회원명</th>
                <th className="pb-4">이메일</th>
                <th className="pb-4">연락처</th>
                <th className="pb-4">등급</th>
                <th className="pb-4">포인트</th>
                <th className="pb-4">총 주문</th>
                <th className="pb-4">가입일</th>
                <th className="pb-4">관리</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id} className="border-b last:border-0">
                  <td className="py-4">
                    <p className="font-medium">{member.name}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-gray-600 text-sm">{member.email}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm">{member.phone}</p>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getGradeColor(member.grade)}`}>
                      {member.grade}
                    </span>
                  </td>
                  <td className="py-4">
                    <p className="font-medium">{member.points.toLocaleString()}P</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm">{member.totalOrders}건</p>
                  </td>
                  <td className="py-4">
                    <p className="text-sm text-gray-500">{member.createdAt}</p>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedMember(member);
                          setShowPointModal(true);
                        }}
                        className="px-3 py-1 bg-pink-100 text-pink-600 rounded text-sm hover:bg-pink-200"
                      >
                        포인트
                      </button>
                      <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200">
                        상세
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Point Modal */}
      {showPointModal && selectedMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md">
            <h3 className="text-xl font-bold mb-6">포인트 관리</h3>
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600">회원: <span className="font-medium text-gray-900">{selectedMember.name}</span></p>
              <p className="text-gray-600 mt-1">현재 포인트: <span className="font-bold text-pink-600">{selectedMember.points.toLocaleString()}P</span></p>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  구분
                </label>
                <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300">
                  <option value="add">적립</option>
                  <option value="deduct">차감</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  포인트
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="포인트를 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  사유
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  placeholder="포인트 적립/차감 사유"
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPointModal(false)}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
                >
                  확인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

