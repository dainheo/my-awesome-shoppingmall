import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6">프로젝트 문의</p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-foreground tracking-tight text-balance mb-8">
          당신만의 스타일을
          <br />
          발견하세요
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10">
          Instagram에서 @maison_official을 팔로우하고 
          최신 소식과 특별한 프로모션을 가장 먼저 만나보세요.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-wide bg-foreground text-background hover:bg-foreground/90 transition-colors"
          >
            쇼핑하기
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-wide border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            문의하기
          </Link>
        </div>
      </div>
    </section>
  );
}
