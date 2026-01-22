import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CareersPage() {
  return (
    <main>
      <Header />
      <div className="pt-20 lg:pt-24 min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          {/* Back Button */}
          <Link href="/">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="h-4 w-4 mr-2" />
              돌아가기
            </Button>
          </Link>

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-foreground tracking-tight mb-4">
              채용정보
            </h1>
            <p className="text-lg text-muted-foreground">
              MAISON과 함께 성장할 인재를 찾습니다
            </p>
          </div>

          {/* Job Posting */}
          <div className="space-y-8">
            <article className="border-t border-border pt-8">
              <div className="mb-6">
                <h2 className="font-serif text-2xl md:text-3xl font-normal text-foreground mb-2">
                  마케팅 디렉터 (Marketing Director)
                </h2>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <span>정규직</span>
                  <span>•</span>
                  <span>서울</span>
                  <span>•</span>
                  <span>경력 7년 이상</span>
                </div>
              </div>

              {/* Job Description */}
              <div className="prose prose-neutral max-w-none">
                <section className="mb-8">
                  <h3 className="text-xl font-medium text-foreground mb-4">주요 업무</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 글로벌 브랜드 마케팅 전략 수립 및 실행</li>
                    <li>• 디지털 마케팅 캠페인 기획 및 운영</li>
                    <li>• 브랜드 포지셔닝 및 커뮤니케이션 전략 개발</li>
                    <li>• 마케팅 예산 관리 및 성과 분석</li>
                    <li>• 크로스 펑셔널 팀과의 협업 및 프로젝트 관리</li>
                    <li>• 시장 트렌드 분석 및 경쟁사 벤치마킹</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-medium text-foreground mb-4">자격 요건</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">필수 요건</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• 마케팅 관련 학사 학위 이상</li>
                        <li>• 패션/럭셔리 브랜드 마케팅 경력 7년 이상</li>
                        <li>• 글로벌 브랜드 마케팅 전략 수립 및 실행 경험</li>
                        <li>• 디지털 마케팅 플랫폼 운영 경험 (SNS, 이커머스 등)</li>
                        <li>• 데이터 분석 및 마케팅 성과 측정 역량</li>
                        <li>• 영어 업무 가능 (TOEIC 850점 이상 또는 동등 수준)</li>
                        <li>• 크리에이티브 감각 및 트렌드 파악 능력</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">우대 사항</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• MBA 또는 마케팅 관련 석사 학위</li>
                        <li>• 글로벌 럭셔리 브랜드 근무 경험</li>
                        <li>• 중국, 일본 등 아시아 시장 마케팅 경험</li>
                        <li>• 인플루언서 마케팅 및 콘텐츠 마케팅 경험</li>
                        <li>• Adobe Creative Suite, Google Analytics 등 마케팅 도구 활용 능력</li>
                        <li>• 추가 외국어 가능 (중국어, 일본어 등)</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-medium text-foreground mb-4">근무 조건</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 근무지: 서울시 강남구</li>
                    <li>• 근무 형태: 정규직 (수습 3개월)</li>
                    <li>• 근무 시간: 주 5일 (09:00 - 18:00, 유연근무제)</li>
                    <li>• 급여: 경력에 따라 협의</li>
                    <li>• 복리후생: 4대보험, 퇴직금, 건강검진, 교육비 지원 등</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-medium text-foreground mb-4">지원 방법</h3>
                  <div className="bg-muted p-6 rounded-lg">
                    <p className="text-muted-foreground mb-4">
                      이메일로 지원서를 보내주시기 바랍니다.
                    </p>
                    <p className="font-medium text-foreground mb-2">이메일: careers@maison.com</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      제목: [마케팅 디렉터] 지원자명
                    </p>
                    <p className="text-sm text-muted-foreground">
                      첨부 파일: 이력서, 자기소개서, 포트폴리오 (선택)
                    </p>
                  </div>
                </section>
              </div>

              {/* CTA Button */}
              <div className="mt-8 pt-8 border-t border-border">
                <Button asChild className="w-full sm:w-auto">
                  <a href="mailto:careers@maison.com?subject=[마케팅 디렉터] 지원">
                    지원하기
                  </a>
                </Button>
              </div>
            </article>
          </div>

          {/* Additional Info */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              다른 포지션에 관심이 있으신가요?{" "}
              <Link href="#contact" className="underline hover:text-foreground">
                문의하기
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
