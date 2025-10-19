"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e8eaed] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f7dc6f]">
            <span className="text-2xl font-bold text-[#2c3e50]">🍋</span>
          </div>
          <span className="font-heading text-xl font-bold text-[#2c3e50]">Lemon Energy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]">
            About
          </Link>
          <Link href="/products" className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]">
            Products
          </Link>
          <Link href="/blog" className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]">
            Blog
          </Link>
          <Link href="/contact" className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]">
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button asChild className="bg-[#1e8449] text-white hover:bg-[#186a3b]">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="h-6 w-6 text-[#2c3e50]" /> : <Menu className="h-6 w-6 text-[#2c3e50]" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e8eaed] bg-white md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="/"
              className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#1e8449]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="bg-[#1e8449] text-white hover:bg-[#186a3b]">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Get a Quote
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
