import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-normal tracking-wide">
              MAISON
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/50">탐색</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-sm text-background/70 hover:text-background transition-colors">
                  회사소개
                </Link>
              </li>
              <li>
                <Link href="#story" className="text-sm text-background/70 hover:text-background transition-colors">
                  브랜드 스토리
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-sm text-background/70 hover:text-background transition-colors">
                  제품
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  채용 정보
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/50">소셜 미디어</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  YouTube
                </Link>
              </li>
            </ul>
          </div>

          {/* Language */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/50">언어</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-background font-medium">한국어</span>
              </li>
              <li>
                <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  English
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/50">연락처</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <Link href="mailto:contact@maison.kr" className="hover:text-background transition-colors">
                  contact@maison.kr
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            © 2025 MAISON. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-background/40 hover:text-background transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="text-xs text-background/40 hover:text-background transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
