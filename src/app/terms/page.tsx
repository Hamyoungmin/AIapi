import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">이용약관</h1>
          
          <div className="bg-gray-50 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제1조 (목적)</h2>
              <p className="text-gray-600 leading-relaxed">
                본 약관은 Sweet Spoon (이하 "회사")이 운영하는 웹사이트에서 제공하는 서비스(이하 "서비스")의 이용과 관련하여 
                회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제2조 (정의)</h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>"서비스"란 회사가 운영하는 웹사이트를 통해 제공하는 모든 서비스를 의미합니다.</li>
                <li>"이용자"란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 회원 및 비회원을 말합니다.</li>
                <li>"회원"이란 회사에 개인정보를 제공하여 회원등록을 한 자를 말합니다.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제3조 (약관의 효력 및 변경)</h2>
              <p className="text-gray-600 leading-relaxed">
                ① 본 약관은 서비스를 이용하고자 하는 모든 이용자에게 적용됩니다.<br />
                ② 회사는 필요한 경우 관련 법령을 위배하지 않는 범위에서 본 약관을 변경할 수 있습니다.<br />
                ③ 변경된 약관은 웹사이트에 공지함으로써 효력이 발생합니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제4조 (서비스의 제공)</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                회사는 다음과 같은 서비스를 제공합니다:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>아이스크림 및 관련 제품 정보 제공</li>
                <li>온라인 주문 및 배달 서비스</li>
                <li>매장 찾기 서비스</li>
                <li>이벤트 및 프로모션 정보 제공</li>
                <li>기타 회사가 정하는 서비스</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제5조 (이용자의 의무)</h2>
              <p className="text-gray-600 leading-relaxed">
                이용자는 다음 행위를 하여서는 안 됩니다:<br />
                ① 타인의 정보 도용<br />
                ② 회사가 게시한 정보의 변경<br />
                ③ 회사가 정한 정보 이외의 정보 송신 또는 게시<br />
                ④ 회사 및 제3자의 저작권 등 지적재산권에 대한 침해<br />
                ⑤ 회사 및 제3자의 명예를 손상시키거나 업무를 방해하는 행위
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">제6조 (면책조항)</h2>
              <p className="text-gray-600 leading-relaxed">
                ① 회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 경우에는 책임이 면제됩니다.<br />
                ② 회사는 이용자의 귀책사유로 인한 서비스 이용의 장애에 대하여 책임을 지지 않습니다.
              </p>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                본 약관은 2024년 1월 1일부터 시행됩니다.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
