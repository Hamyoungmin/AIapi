export default function AdminDashboard() {
  const stats = [
    { label: "오늘 매출", value: "₩1,250,000", change: "+12%", color: "bg-pink-500" },
    { label: "오늘 주문", value: "47건", change: "+8%", color: "bg-blue-500" },
    { label: "신규 회원", value: "12명", change: "+5%", color: "bg-green-500" },
    { label: "재고 부족", value: "3개", change: "", color: "bg-orange-500" },
  ];

  const recentOrders = [
    { id: "ORD-001", customer: "김민수", items: "고디바 다크 크런치 외 2개", total: "₩15,500", status: "준비중", time: "5분 전" },
    { id: "ORD-002", customer: "이지은", items: "빙글 스윙트리 케이크", total: "₩28,000", status: "접수", time: "12분 전" },
    { id: "ORD-003", customer: "박서준", items: "딸기 연유라떼 블라스트", total: "₩5,500", status: "완료", time: "25분 전" },
    { id: "ORD-004", customer: "최유나", items: "엄마는 외계인 외 1개", total: "₩9,000", status: "픽업완료", time: "40분 전" },
  ];

  const popularItems = [
    { rank: 1, name: "고디바 다크 크런치", sales: 156 },
    { rank: 2, name: "엄마는 외계인", sales: 134 },
    { rank: 3, name: "팝핑 스타 라이즈", sales: 98 },
    { rank: 4, name: "딸기 연유라떼 블라스트", sales: 87 },
    { rank: 5, name: "빙글 스윙트리", sales: 76 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "접수": return "bg-yellow-100 text-yellow-800";
      case "준비중": return "bg-blue-100 text-blue-800";
      case "완료": return "bg-green-100 text-green-800";
      case "픽업완료": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                {stat.change && (
                  <p className="text-green-500 text-sm mt-1">{stat.change} 전일대비</p>
                )}
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-full`}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold">최근 주문</h2>
          </div>
          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-500 text-sm">
                  <th className="pb-4">주문번호</th>
                  <th className="pb-4">고객명</th>
                  <th className="pb-4">상품</th>
                  <th className="pb-4">금액</th>
                  <th className="pb-4">상태</th>
                  <th className="pb-4">시간</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-t">
                    <td className="py-4 text-sm font-medium">{order.id}</td>
                    <td className="py-4 text-sm">{order.customer}</td>
                    <td className="py-4 text-sm text-gray-600">{order.items}</td>
                    <td className="py-4 text-sm font-medium">{order.total}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-500">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Items */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold">인기 메뉴 TOP 5</h2>
          </div>
          <div className="p-6">
            {popularItems.map((item) => (
              <div key={item.rank} className="flex items-center gap-4 py-3 border-b last:border-0">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                  item.rank === 1 ? "bg-yellow-500" :
                  item.rank === 2 ? "bg-gray-400" :
                  item.rank === 3 ? "bg-amber-600" : "bg-gray-300"
                }`}>
                  {item.rank}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.sales}개 판매</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold mb-4">빠른 작업</h2>
        <div className="flex gap-4">
          <button className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors">
            + 새 메뉴 추가
          </button>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
            + 이벤트 등록
          </button>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors">
            매출 리포트
          </button>
        </div>
      </div>
    </div>
  );
}

