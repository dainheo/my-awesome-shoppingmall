export function AboutSection() {
  const values = [
    { 
      number: "1", 
      title: "고객 중심",
      description: "고객의 만족을 최우선으로 생각하며, 개인화된 스타일링 서비스와 최고의 품질을 제공합니다." 
    },
    { 
      number: "2", 
      title: "지속가능성",
      description: "환경을 생각하는 지속 가능한 패션을 추구하며, 윤리적 생산 방식을 고수합니다." 
    },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 lg:mb-16">
          <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">우리의 핵심 가치</p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-border mb-24">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-background p-8 lg:p-12"
            >
              <span className="font-serif text-6xl lg:text-8xl text-foreground">{value.number}</span>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground tracking-tight text-balance">
            혁신과 지속가능성,
            <br />
            그리고 효율성의 조화
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1974"
              alt="지속 가능한 패션"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070"
              alt="패션 컬렉션"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-muted-foreground leading-relaxed mb-8">
            메종은 지속 가능한 패션의 미래를 위해 끊임없이 혁신합니다.
            환경과 사회에 긍정적인 영향을 미치는 브랜드가 되고자,
            최고 품질의 친환경 소재와 윤리적 생산 방식을 추구합니다.
          </p>
          <button className="inline-flex items-center justify-center px-6 py-3 text-sm tracking-wide border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors">
            우리의 철학
          </button>
        </div>
      </div>
    </section>
  );
}
