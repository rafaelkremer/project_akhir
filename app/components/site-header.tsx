"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "../../public/image/logo.png";

export default function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  if (pathname === "/login" || pathname.startsWith("/login/")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b text-gray-900 transition-colors duration-200 ${
        isScrolled
          ? "border-white/40 bg-white/60 shadow-sm backdrop-blur-md"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:gap-8 lg:px-10">
        <Link href="/" aria-label="Beranda" className="flex shrink-0 items-center">
          <Image src={logo} alt="Logo toko" priority className="h-10 w-auto object-contain" />
        </Link>

        <nav aria-label="Kategori" className="hidden shrink-0 items-center gap-6 md:flex">
          {["WANITA", "PRIA", "ANAK", "BAYI"].map((kategori) => (
            <Link
              key={kategori}
              href="/"
              className="text-sm font-bold text-white transition-opacity hover:opacity-75"
            >
              {kategori}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden h-10 w-full max-w-[380px] items-center rounded-full bg-white/95 pl-4 text-[#777] sm:flex">
          <input
            type="search"
            aria-label="Cari produk"
            placeholder="Apa yang Anda cari?"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#888]"
          />
          <button type="button" aria-label="Cari" className="flex size-10 shrink-0 items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.6" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-3 sm:ml-0 sm:gap-4">
          <button type="button" aria-label="Cari" className="flex size-8 items-center justify-center sm:hidden">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.6" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" aria-label="Favorit" className="flex size-8 items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
              <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </button>
          <Link href="/login" aria-label="Akun" className="flex size-8 items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
              <circle cx="12" cy="7.5" r="3.3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5.5 20v-1.7a6.5 6.5 0 0 1 13 0V20h-13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </Link>
          <button type="button" aria-label="Keranjang" className="flex size-8 items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
              <path d="M3 4h2l2.2 11.2h10.9L21 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="19" r="1" fill="currentColor" />
              <circle cx="17" cy="19" r="1" fill="currentColor" />
            </svg>
          </button>
          <button type="button" aria-label="Menu" className="flex size-8 items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
