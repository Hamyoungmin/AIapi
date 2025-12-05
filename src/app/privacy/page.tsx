import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">개인정보처리방침</h1>
          
          <div className="bg-gray-50 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">1. 개인정보의 처리 목적</h2>
              <p className="text-gray-600 leading-relaxed">
                Sweet Spoon은 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 
                다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 
                별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                <li>회원 가입 및 관리</li>
                <li>서비스 제공 및 배달 서비스 이용</li>
                <li>마케팅 및 광고에 활용</li>
                <li>고객 문의 및 불만 처리</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">2. 처리하는 개인정보 항목</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                회사는 다음의 개인정보 항목을 처리하고 있습니다:
              </p>
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-2">필수항목</h3>
                <p className="text-gray-600">이름, 연락처, 이메일, 주소, 생년월일</p>
              </div>
              <div className="bg-white p-4 rounded-lg mt-2">
                <h3 className="font-semibold text-gray-700 mb-2">선택항목</h3>
                <p className="text-gray-600">성별, 관심분야, 마케팅 수신 동의</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">3. 개인정보의 보유 및 이용기간</h2>
              <p className="text-gray-600 leading-relaxed">
                회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 
                동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                <li>회원 가입 정보: 회원 탈퇴 시까지</li>
                <li>주문 및 결제 정보: 5년</li>
                <li>고객 문의 기록: 3년</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">4. 개인정보의 제3자 제공</h2>
              <p className="text-gray-600 leading-relaxed">
                회사는 정보주체의 동의, 법률의 특별한 규정 등 개인정보 보호법 제17조 및 제18조에 
                해당하는 경우에만 개인정보를 제3자에게 제공합니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">5. 정보주체의 권리·의무</h2>
              <p className="text-gray-600 leading-relaxed">
                이용자는 개인정보주체로서 다음과 같은 권리를 행사할 수 있습니다:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                <li>개인정보 열람 요구</li>
                <li>오류 등이 있을 경우 정정 요구</li>
                <li>삭제 요구</li>
                <li>처리정지 요구</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">6. 개인정보 보호책임자</h2>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>성명:</strong> 홍길동<br />
                  <strong>직책:</strong> 개인정보보호팀장<br />
                  <strong>연락처:</strong> 02-1234-5678<br />
                  <strong>이메일:</strong> privacy@sweetspoon.co.kr
                </p>
              </div>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                본 개인정보처리방침은 2024년 1월 1일부터 적용됩니다.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
