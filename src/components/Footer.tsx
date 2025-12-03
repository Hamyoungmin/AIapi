import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center text-sm text-gray-600">
          <div className="flex justify-center space-x-4 mb-4">
            <Link href="#" className="hover:text-pink-500">이용약관</Link>
            <Link href="#" className="hover:text-pink-500">개인정보처리방침</Link>
            <Link href="#" className="hover:text-pink-500">영상정보처리기기</Link>
            <Link href="#" className="hover:text-pink-500">법적고지</Link>
            <Link href="#" className="hover:text-pink-500">사이트맵</Link>
            <Link href="#" className="hover:text-pink-500">고객센터</Link>
          </div>
          <p className="text-gray-500">© 2024 Baskin Robbins. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

