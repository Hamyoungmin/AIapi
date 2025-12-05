import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CCTVPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">영상정보처리기기 운영·관리 방침</h1>
          
          <div className="bg-gray-50 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">1. 영상정보처리기기 설치 근거 및 목적</h2>
              <p className="text-gray-600 leading-relaxed">
                Sweet Spoon은 개인정보보호법 제25조 제1항에 따라 다음과 같은 목적으로 
                영상정보처리기기를 설치·운영합니다.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                <li>시설안전 및 화재예방</li>
                <li>고객의 안전을 위한 범죄 예방</li>
                <li>매장 내 도난 및 분실 예방</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">2. 설치 대수, 설치 위치 및 촬영범위</h2>
              <div className="bg-white p-4 rounded-lg">
                <table className="w-full text-gray-600">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">설치 대수</td>
                      <td className="py-2">매장별 4~8대</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">설치 위치</td>
                      <td className="py-2">매장 출입구, 계산대, 매장 내부, 주차장</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-semibold">촬영 범위</td>
                      <td className="py-2">매장 출입구 및 내부 전체, 주차장 전체</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">3. 관리책임자 및 접근권한자</h2>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>관리책임자:</strong> 시설관리팀장<br />
                  <strong>연락처:</strong> 02-1234-5678<br />
                  <strong>접근권한자:</strong> 시설관리팀 담당자, 매장 점장
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">4. 영상정보의 촬영시간, 보관기간 및 보관장소</h2>
              <div className="bg-white p-4 rounded-lg">
                <table className="w-full text-gray-600">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">촬영시간</td>
                      <td className="py-2">24시간 연속 촬영</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">보관기간</td>
                      <td className="py-2">촬영일로부터 30일</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-semibold">보관장소</td>
                      <td className="py-2">각 매장 내 보안구역</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">5. 영상정보의 확인 방법 및 장소</h2>
              <p className="text-gray-600 leading-relaxed">
                영상정보의 확인이 필요한 경우, 관리책임자에게 미리 연락하여 방문 일시를 
                협의하시기 바랍니다. 확인 장소는 각 매장 또는 본사 보안실입니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">6. 정보주체의 영상정보 열람 등 요구에 대한 조치</h2>
              <p className="text-gray-600 leading-relaxed">
                개인영상정보에 관하여 열람 또는 존재확인·삭제를 원하시는 경우 언제든지 
                영상정보처리기기 운영자에게 요구하실 수 있습니다. 단, 본인이 촬영된 
                영상정보에 한정되며, 법령에 의해 보관이 필요한 경우 삭제 요구가 거절될 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">7. 영상정보의 안전성 확보조치</h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>영상정보 접근권한 관리</li>
                <li>접속기록 보관 및 위·변조 방지</li>
                <li>영상정보의 암호화</li>
                <li>물리적 접근 방지를 위한 시건장치 설치</li>
              </ul>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                본 영상정보처리기기 운영·관리 방침은 2024년 1월 1일부터 적용됩니다.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
