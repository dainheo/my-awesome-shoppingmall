import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col pt-20 lg:pt-24 bg-background">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 lg:px-8 text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[6rem] xl:text-[7rem] font-normal text-foreground tracking-tight text-balance leading-[1.1]">
          Optimal elegance
          <br />
          meets <span className="italic">modern style</span>
        </h1>
        <p className="mt-8 lg:mt-10 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
          시대를 초월한 우아함과 현대적 세련미가 어우러진
          <br className="hidden md:block" />
          메종만의 특별한 컬렉션을 만나보세요.
        </p>
      </div>

      {/* Bottom Section */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pb-12 lg:pb-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left CTA */}
          <Link
            href="#story"
            className="group flex flex-col items-center lg:items-start gap-3 text-center lg:text-left"
          >
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Learn Our</span>
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Untold Story</span>
            <div className="mt-2 w-10 h-10 rounded-full border border-accent flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          {/* Center Image */}
          <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/3] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070"
              alt="Fashion collection showcase"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right CTA */}
          <Link
            href="#products"
            className="group flex flex-col items-center lg:items-end gap-3 text-center lg:text-right"
          >
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Purchase Our</span>
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Stellar Products</span>
            <div className="mt-2 w-10 h-10 rounded-full border border-accent flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
