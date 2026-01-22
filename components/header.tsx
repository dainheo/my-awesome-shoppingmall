"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/cart-sheet";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="font-serif text-xl lg:text-2xl font-normal tracking-wide text-foreground">
            MAISON
          </Link>

          {/* Desktop Navigation - Center */}
          <nav className="hidden lg:flex items-center">
            <div className="w-8 h-px bg-foreground" />
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="#about" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                회사소개
              </Link>
              <Link href="#story" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                스토리
              </Link>
              <Link href="#products" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                제품
              </Link>
            </nav>
            <div className="hidden lg:flex items-center gap-4">
              <CartSheet />
              <Link
                href="/careers"
                className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors"
              >
                채용정보
              </Link>
              <Link
                href="#contact"
                className="text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors"
              >
                문의하기
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">메뉴</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link
                href="#about"
                className="text-base tracking-wide text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                회사소개
              </Link>
              <Link
                href="#story"
                className="text-base tracking-wide text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                브랜드 스토리
              </Link>
              <Link
                href="#products"
                className="text-base tracking-wide text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                제품
              </Link>
              <Link
                href="/careers"
                className="text-base tracking-wide text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                채용정보
              </Link>
              <Link
                href="#contact"
                className="text-base tracking-wide text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                문의하기
              </Link>
              <div className="mt-4">
                <CartSheet />
              </div>
              <Button className="mt-4 w-full bg-foreground text-background">쇼핑하기</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
