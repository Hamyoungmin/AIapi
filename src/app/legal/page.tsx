import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl font-bold text-center mb-8 text-pink-500">법적고지</h1>
          
          <div className="bg-gray-50 rounded-lg p-8 space-y-6">
            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">저작권 안내</h2>
              <p className="text-gray-600 leading-relaxed">
                Sweet Spoon 웹사이트에 게시된 모든 콘텐츠(텍스트, 이미지, 영상, 그래픽 등)의 
                저작권은 Sweet Spoon 또는 해당 저작권자에게 있습니다. 이 콘텐츠는 저작권법에 
                의해 보호받으며, 무단 복제, 배포, 전송, 수정, 대여할 수 없습니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">상표권 안내</h2>
              <p className="text-gray-600 leading-relaxed">
                Sweet Spoon, 로고 및 관련 마크는 Sweet Spoon의 등록상표입니다. 
                당사의 서면 동의 없이 상표를 사용할 수 없습니다. 기타 본 사이트에서 
                언급된 제품명 및 회사명은 각 소유자의 상표일 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">면책조항</h2>
              <div className="space-y-4 text-gray-600">
                <p className="leading-relaxed">
                  <strong>1. 정보의 정확성:</strong> 본 웹사이트의 정보는 참고용으로 제공되며, 
                  회사는 정보의 정확성, 완전성, 적시성에 대해 보증하지 않습니다.
                </p>
                <p className="leading-relaxed">
                  <strong>2. 제품 정보:</strong> 실제 제품은 사진과 다를 수 있으며, 
                  가격 및 메뉴는 매장별로 상이할 수 있습니다.
                </p>
                <p className="leading-relaxed">
                  <strong>3. 외부 링크:</strong> 본 사이트에서 연결되는 외부 사이트의 
                  콘텐츠에 대해서는 책임지지 않습니다.
                </p>
                <p className="leading-relaxed">
                  <strong>4. 서비스 중단:</strong> 회사는 시스템 점검, 통신장애 등의 사유로 
                  서비스가 일시 중단될 수 있으며, 이에 대한 책임을 지지 않습니다.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">준거법 및 관할법원</h2>
              <p className="text-gray-600 leading-relaxed">
                본 법적고지의 해석 및 적용은 대한민국 법률에 따르며, 분쟁이 발생할 경우 
                서울중앙지방법원을 제1심 관할법원으로 합니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 text-gray-800">회사 정보</h2>
              <div className="bg-white p-4 rounded-lg">
                <table className="w-full text-gray-600">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2 font-semibold w-1/3">상호</td>
                      <td className="py-2">Sweet Spoon</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">대표자</td>
                      <td className="py-2">홍길동</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">사업자등록번호</td>
                      <td className="py-2">123-45-67890</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">주소</td>
                      <td className="py-2">서울특별시 강남구 테헤란로 123</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-semibold">대표전화</td>
                      <td className="py-2">02-1234-5678</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-semibold">이메일</td>
                      <td className="py-2">contact@sweetspoon.co.kr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                본 법적고지는 2024년 1월 1일부터 적용됩니다.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
