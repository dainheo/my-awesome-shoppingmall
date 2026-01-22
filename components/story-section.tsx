export function StorySection() {
  return (
    <section id="story" className="relative">
      {/* Hero Image with Text */}
      <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558171813-4c088753af8f?q=80&w=1887"
          alt="브랜드 스토리"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-card text-center max-w-3xl px-6 leading-relaxed">
            메종은 지속 가능한 패션의 미래를 위해
            <br />
            끊임없이 혁신하는 브랜드입니다.
          </p>
        </div>
      </div>

      {/* Story Content */}
      <div className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left Content */}
            <div>
              <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6">브랜드 스토리</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground tracking-tight mb-8">
                2015년, 작은 아틀리에에서 시작된 꿈
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  메종은 서울 한남동의 작은 아틀리에에서 시작되었습니다. 
                  대량 생산의 획일화된 패션에 지친 사람들에게 진정한 
                  개성과 품격을 전하고자 하는 마음에서 출발했습니다.
                </p>
                <p>
                  창립자 김소연 디자이너는 파리에서의 10년간 경험을 바탕으로, 
                  한국적 감성과 유럽의 세련미를 결합한 독보적인 디자인 철학을 
                  완성했습니다.
                </p>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <p className="text-muted-foreground leading-relaxed">
                오늘날 메종은 국내를 넘어 아시아 전역에서 사랑받는 
                프리미엄 패션 브랜드로 성장했지만, 여전히 첫 날의 장인 정신과 
                고객에 대한 헌신을 잃지 않고 있습니다.
              </p>

              {/* Quote */}
              <blockquote className="pt-8 border-t border-border">
                <p className="font-serif text-xl lg:text-2xl italic text-foreground mb-4">
                  {"\"패션은 자신을 표현하는 가장 개인적인 예술입니다.\""}
                </p>
                <footer className="text-sm text-muted-foreground">
                  — 김소연, 메종 창립자 겸 크리에이티브 디렉터
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Image Grid */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1770"
                alt="브랜드 스토리 이미지 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1771"
                alt="브랜드 스토리 이미지 2"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1770"
                alt="브랜드 스토리 이미지 3"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1974"
                alt="브랜드 스토리 이미지 4"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
