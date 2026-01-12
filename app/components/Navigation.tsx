"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isPortfolio = pathname === "/portfolio";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
          <span className="text-[#3B9EFF]">&gt;</span>
          <span className="text-white">Eyitope Asegbeloyin</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link 
            href="/portfolio" 
            className={isPortfolio 
              ? "px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors font-medium" 
              : "text-white/80 hover:text-white transition-colors"
            }
          >
            Portfolio
          </Link>
          <Link 
            href="/" 
            className={isHome 
              ? "px-4 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition-colors font-medium" 
              : "text-white/80 hover:text-white transition-colors"
            }
          >
            Contact US
          </Link>
        </div>
      </div>
    </nav>
  );
}
