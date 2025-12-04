"use client";

import { useState } from "react";

type Order = {
  id: string;
  customer: string;
  phone: string;
  items: string[];
  total: number;
  status: "접수" | "준비중" | "완료" | "픽업완료" | "취소";
  orderType: "매장" | "픽업" | "배달";
  address?: string;
  createdAt: string;
};

export default function OrderManagement() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      customer: "김민수",
      phone: "010-1234-5678",
      items: ["고디바 다크 크런치 x2", "엄마는 외계인 x1"],
      total: 10500,
      status: "준비중",
      orderType: "픽업",
      createdAt: "2024-12-04 14:30",
    },
    {
      id: "ORD-002",
      customer: "이지은",
      phone: "010-2345-6789",
      items: ["빙글 스윙트리 케이크 x1"],
      total: 28000,
      status: "접수",
      orderType: "배달",
      address: "서울시 강남구 테헤란로 123",
      createdAt: "2024-12-04 14:25",
    },
    {
      id: "ORD-003",
      customer: "박서준",
      phone: "010-3456-7890",
      items: ["딸기 연유라떼 블라스트 x1"],
      total: 5500,
      status: "완료",
      orderType: "매장",
      createdAt: "2024-12-04 14:15",
    },
    {
      id: "ORD-004",
      customer: "최유나",
      phone: "010-4567-8901",
      items: ["팝핑 스타 라이즈 x2", "오레오 초코 블라스트 x1"],
      total: 12000,
      status: "픽업완료",
      orderType: "픽업",
      createdAt: "2024-12-04 13:50",
    },
    {
      id: "ORD-005",
      customer: "정다은",
      phone: "010-5678-9012",
      items: ["고디바 아이스 마카롱 초콜릿 x3"],
      total: 10500,
      status: "취소",
      orderType: "배달",
      address: "서울시 서초구 반포대로 456",
      createdAt: "2024-12-04 13:30",
    },
  ]);

  const statusOptions = ["접수", "준비중", "완료", "픽업완료", "취소"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "접수": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "준비중": return "bg-blue-100 text-blue-800 border-blue-300";
      case "완료": return "bg-green-100 text-green-800 border-green-300";
      case "픽업완료": return "bg-gray-100 text-gray-800 border-gray-300";
      case "취소": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getOrderTypeColor = (type: string) => {
    switch (type) {
      case "매장": return "bg-purple-100 text-purple-800";
      case "픽업": return "bg-blue-100 text-blue-800";
      case "배달": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(orders =>
      orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const filteredOrders = filterStatus === "all"
    ? orders
    : orders.filter(order => order.status === filterStatus);

  const orderCounts = {
    all: orders.length,
    접수: orders.filter(o => o.status === "접수").length,
    준비중: orders.filter(o => o.status === "준비중").length,
    완료: orders.filter(o => o.status === "완료").length,
    픽업완료: orders.filter(o => o.status === "픽업완료").length,
    취소: orders.filter(o => o.status === "취소").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">주문 관리</h2>
        <p className="text-gray-500">실시간 주문을 확인하고 처리합니다.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "전체", value: orderCounts.all, color: "bg-gray-500" },
          { label: "접수", value: orderCounts.접수, color: "bg-yellow-500" },
          { label: "준비중", value: orderCounts.준비중, color: "bg-blue-500" },
          { label: "완료", value: orderCounts.완료, color: "bg-green-500" },
          { label: "픽업완료", value: orderCounts.픽업완료, color: "bg-gray-400" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
              <span className="text-gray-600">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold mt-2">{stat.value}건</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex border-b overflow-x-auto">
          {["all", ...statusOptions].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? "border-b-2 border-pink-500 text-pink-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {status === "all" ? "전체" : status}
              <span className="ml-2 bg-gray-100 px-2 py-0.5 rounded-full text-xs">
                {orderCounts[status as keyof typeof orderCounts]}
              </span>
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="p-6">
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <div
                key={order.id}
                className={`border rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedOrder?.id === order.id ? "ring-2 ring-pink-500" : ""
                }`}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-bold text-lg">{order.id}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${getOrderTypeColor(order.orderType)}`}>
                        {order.orderType}
                      </span>
                      <span className={`px-2 py-0.5 rounded border text-xs ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-gray-600">{order.customer} · {order.phone}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {order.items.join(", ")}
                    </p>
                    {order.address && (
                      <p className="text-sm text-orange-600 mt-1">📍 {order.address}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₩{order.total.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{order.createdAt}</p>
                  </div>
                </div>

                {/* Status Change Buttons */}
                {order.status !== "픽업완료" && order.status !== "취소" && (
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    {order.status === "접수" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateOrderStatus(order.id, "준비중");
                        }}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600"
                      >
                        준비 시작
                      </button>
                    )}
                    {order.status === "준비중" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateOrderStatus(order.id, "완료");
                        }}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600"
                      >
                        준비 완료
                      </button>
                    )}
                    {order.status === "완료" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateOrderStatus(order.id, "픽업완료");
                        }}
                        className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm hover:bg-gray-600"
                      >
                        픽업 완료
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("주문을 취소하시겠습니까?")) {
                          updateOrderStatus(order.id, "취소");
                        }
                      }}
                      className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200"
                    >
                      주문 취소
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

