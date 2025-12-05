import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CustomerServicePage() {
  const faqItems = [
    {
      question: "배달 주문은 어떻게 하나요?",
      answer: "배달 주문은 홈페이지의 '배달주문' 메뉴 또는 배달 앱(배달의민족, 요기요 등)을 통해 주문하실 수 있습니다."
    },
    {
      question: "매장 영업시간은 어떻게 되나요?",
      answer: "매장별로 영업시간이 다를 수 있습니다. '매장찾기' 메뉴에서 원하시는 매장을 검색하여 영업시간을 확인해주세요."
    },
    {
      question: "아이스크림 케이크 예약은 어떻게 하나요?",
      answer: "아이스크림 케이크는 매장 방문 또는 전화로 예약하실 수 있습니다. 최소 3일 전 예약을 권장드립니다."
    },
    {
      question: "멤버십 포인트는 어떻게 적립하나요?",
      answer: "결제 시 멤버십 번호를 제시하시면 구매 금액의 5%가 포인트로 적립됩니다."
    },
    {
      question: "알레르기 정보는 어디서 확인할 수 있나요?",
      answer: "각 제품의 상세 페이지에서 알레르기 유발 성분을 확인하실 수 있습니다. 또한 매장 직원에게 문의하시면 자세한 안내를 받으실 수 있습니다."
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">고객센터</h1>
          
          {/* 연락처 정보 */}
          <div className="bg-pink-50 rounded-lg p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-2">전화 상담</h3>
                <p className="text-pink-500 font-bold text-xl">1588-1234</p>
                <p className="text-sm text-gray-500 mt-2">평일 09:00 - 18:00</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-2">이메일 문의</h3>
                <p className="text-pink-500 font-bold">cs@sweetspoon.co.kr</p>
                <p className="text-sm text-gray-500 mt-2">24시간 접수 가능</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-2">카카오톡 상담</h3>
                <p className="text-pink-500 font-bold">@sweetspoon</p>
                <p className="text-sm text-gray-500 mt-2">평일 09:00 - 18:00</p>
              </div>
            </div>
          </div>

          {/* 자주 묻는 질문 */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">자주 묻는 질문</h2>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <details key={index} className="bg-white rounded-lg shadow-sm">
                  <summary className="p-4 cursor-pointer font-semibold text-gray-800 hover:text-pink-500 transition-colors">
                    <span className="text-pink-500 mr-2">Q.</span>
                    {item.question}
                  </summary>
                  <div className="px-4 pb-4 text-gray-600">
                    <span className="text-pink-400 font-semibold mr-2">A.</span>
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* 문의하기 폼 */}
          <div className="bg-white rounded-lg p-8 mt-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">1:1 문의하기</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none"
                    placeholder="이름을 입력하세요"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">연락처</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none"
                    placeholder="연락처를 입력하세요"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none"
                  placeholder="이메일을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">문의 유형</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none">
                  <option value="">선택하세요</option>
                  <option value="product">제품 문의</option>
                  <option value="order">주문/배송 문의</option>
                  <option value="store">매장 문의</option>
                  <option value="membership">멤버십 문의</option>
                  <option value="other">기타 문의</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">문의 내용</label>
                <textarea 
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none resize-none"
                  placeholder="문의 내용을 입력하세요"
                />
              </div>
              <div className="text-center">
                <button 
                  type="submit"
                  className="bg-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600 transition-colors"
                >
                  문의하기
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
