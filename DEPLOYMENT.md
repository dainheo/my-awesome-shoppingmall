# 배포 가이드 (Deployment Guide)

이 프로젝트를 무료로 배포하는 여러 방법을 안내합니다.

## 🚀 추천 방법: Vercel (가장 쉬움)

### 장점
- ✅ Next.js 제작사가 만든 플랫폼 (최적화됨)
- ✅ 무료 티어 제공 (개인 프로젝트에 충분)
- ✅ GitHub 연동으로 자동 배포
- ✅ 커스텀 도메인 지원
- ✅ SSL 인증서 자동 제공
- ✅ 이미 `@vercel/analytics` 포함됨

### 배포 방법

#### 방법 1: Vercel 웹사이트에서 배포 (추천)

1. **GitHub에 프로젝트 푸시**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Vercel 가입 및 배포**
   - https://vercel.com 접속
   - "Sign Up" 클릭 (GitHub 계정으로 가입 권장)
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지)
     - Root Directory: `PROJECT/my-awesome-shoppingmall` (또는 프로젝트 루트)
     - Build Command: `npm run build` (자동)
     - Output Directory: `.next` (자동)
   - "Deploy" 클릭
   - 배포 완료 후 자동으로 URL 제공 (예: `your-project.vercel.app`)

#### 방법 2: Vercel CLI로 배포

1. **Vercel CLI 설치**
   ```bash
   npm install -g vercel
   ```

2. **배포**
   ```bash
   cd PROJECT/my-awesome-shoppingmall
   vercel
   ```
   - 첫 배포 시 로그인 필요
   - 질문에 답변하면 자동 배포

3. **프로덕션 배포**
   ```bash
   vercel --prod
   ```

### Vercel 무료 티어 제한사항
- 월 100GB 대역폭
- 무제한 프로젝트
- 자동 HTTPS
- 커스텀 도메인 지원

---

## 🌐 다른 무료 배포 옵션

### 1. Netlify

**장점:**
- 무료 티어 제공
- GitHub 연동 쉬움
- 폼 처리 기능 포함

**배포 방법:**
1. https://netlify.com 접속 및 가입
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 연결
4. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. "Deploy site" 클릭

---

### 2. Railway

**장점:**
- 무료 크레딧 제공 ($5/월)
- 데이터베이스 쉽게 추가 가능
- Docker 지원

**배포 방법:**
1. https://railway.app 접속 및 가입
2. "New Project" → "Deploy from GitHub repo"
3. 저장소 선택
4. 자동으로 배포 시작

---

### 3. Render

**장점:**
- 무료 티어 제공
- 자동 SSL
- GitHub 연동

**배포 방법:**
1. https://render.com 접속 및 가입
2. "New" → "Web Service"
3. GitHub 저장소 연결
4. 설정:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. "Create Web Service" 클릭

---

### 4. GitHub Pages (정적 사이트용)

**주의:** Next.js를 정적 사이트로 export해야 함

**설정 필요:**
1. `next.config.ts` 수정:
   ```typescript
   const nextConfig: NextConfig = {
     output: 'export',
     images: {
       unoptimized: true
     }
   };
   ```

2. GitHub Actions로 자동 배포 설정

---

## 📝 배포 전 체크리스트

- [ ] 프로젝트가 정상적으로 빌드되는지 확인
  ```bash
  npm run build
  ```
- [ ] 환경 변수가 필요한 경우 `.env` 파일 설정
- [ ] 이미지 최적화 확인 (외부 이미지 사용 시)
- [ ] SEO 메타데이터 확인 (`app/layout.tsx`)

---

## 🔧 배포 후 확인사항

1. **빌드 에러 확인**
   - Vercel 대시보드에서 빌드 로그 확인

2. **환경 변수 설정**
   - Vercel: Project Settings → Environment Variables

3. **커스텀 도메인 연결** (선택사항)
   - Vercel: Project Settings → Domains

4. **성능 모니터링**
   - Vercel Analytics 자동 활성화됨

---

## 💡 추천 순서

1. **Vercel** (가장 쉬움, Next.js 최적화)
2. **Netlify** (대안, 쉬운 설정)
3. **Railway** (데이터베이스 필요 시)
4. **Render** (다른 옵션)

---

## 🆘 문제 해결

### 빌드 실패 시
- 로컬에서 `npm run build` 실행하여 에러 확인
- Node.js 버전 확인 (Vercel은 자동 감지)

### 이미지 로딩 문제
- 외부 이미지 사용 시 `next.config.ts`에 도메인 추가:
  ```typescript
  images: {
    domains: ['images.unsplash.com']
  }
  ```

### 환경 변수 문제
- Vercel 대시보드에서 환경 변수 설정 확인
