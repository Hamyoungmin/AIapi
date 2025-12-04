"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/admin", label: "대시보드" },
    { href: "/admin/menu", label: "메뉴 관리" },
    { href: "/admin/orders", label: "주문 관리" },
    { href: "/admin/events", label: "이벤트 관리" },
    { href: "/admin/stores", label: "매장 관리" },
    { href: "/admin/members", label: "회원 관리" },
    { href: "/admin/settings", label: "설정" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold">Sweet Spoon</span>
          </Link>
          <p className="text-gray-400 text-sm mt-1">관리자 페이지</p>
        </div>

        <nav className="mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-6 py-3 transition-colors ${
                pathname === item.href
                  ? "bg-pink-500 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <span>←</span>
            <span>사이트로 돌아가기</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        <header className="bg-white shadow-sm px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800">
              {menuItems.find((item) => item.href === pathname)?.label || "관리자"}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">관리자님 환영합니다</span>
              <button className="bg-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-300">
                로그아웃
              </button>
            </div>
          </div>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}

