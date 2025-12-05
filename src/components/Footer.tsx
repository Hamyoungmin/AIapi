import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center text-sm text-gray-600">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <Link href="/terms" className="hover:text-pink-500">이용약관</Link>
            <Link href="/privacy" className="hover:text-pink-500 font-bold">개인정보처리방침</Link>
            <Link href="/cctv" className="hover:text-pink-500">영상정보처리기기</Link>
            <Link href="/legal" className="hover:text-pink-500">법적고지</Link>
            <Link href="/sitemap-page" className="hover:text-pink-500">사이트맵</Link>
            <Link href="/customer-service" className="hover:text-pink-500">고객센터</Link>
          </div>
          <p className="text-gray-500">© 2024 Sweet Spoon. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

