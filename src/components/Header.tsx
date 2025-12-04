"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/monthly-flavor", label: "이달의맛" },
    { href: "/menu", label: "MENU" },
    { href: "/event", label: "EVENT" },
    { href: "/store", label: "LOCATION" },
    { href: "/about", label: "ABOUT" },
    { href: "/delivery", label: "배달주문" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Gemini_Generated_Image_lr3diwlr3diwlr3d.png"
              alt="Sweet Spoon Logo"
              width={50}
              height={50}
              className="h-12 w-12 object-contain"
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors ${
                  pathname === item.href
                    ? "text-pink-500"
                    : "text-gray-700 hover:text-pink-500"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Search Icon */}
          <button className="text-gray-700 hover:text-pink-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

