# 🚀 Vercel 배포 완벽 가이드 (초보자용)

이 가이드는 완전 초보자를 위한 단계별 배포 가이드입니다. 차근차근 따라하시면 됩니다!

---

## 📋 준비물

1. **GitHub 계정** (없으면 만들어야 함)
2. **인터넷 연결**
3. **이 프로젝트 파일들**

---

## 1단계: GitHub에 프로젝트 올리기

Vercel은 GitHub에 있는 프로젝트를 가져와서 배포합니다. 먼저 GitHub에 프로젝트를 올려야 합니다.

### 1-1. GitHub 계정 만들기 (이미 있으면 건너뛰기)

1. 브라우저에서 https://github.com 접속
2. 오른쪽 위 "Sign up" 클릭
3. 이메일, 비밀번호 입력하고 계정 만들기
4. 이메일 인증 완료하기

### 1-2. GitHub에 새 저장소 만들기

1. GitHub에 로그인한 상태에서
2. 오른쪽 위 **"+"** 버튼 클릭 → **"New repository"** 클릭
3. 저장소 설정:
   - **Repository name**: `my-awesome-shoppingmall` (또는 원하는 이름)
   - **Description**: "MAISON 패션 쇼핑몰" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public이어야 함)
   - **"Add a README file"** 체크 해제 (이미 파일이 있으므로)
   - **"Add .gitignore"** 체크 해제 (이미 있음)
   - **"Choose a license"** 선택 안 해도 됨
4. **"Create repository"** 버튼 클릭

### 1-3. 프로젝트를 GitHub에 올리기

#### 방법 A: GitHub Desktop 사용 (가장 쉬움, 추천!)

1. **GitHub Desktop 다운로드**
   - https://desktop.github.com 접속
   - "Download for Windows" 클릭하여 다운로드
   - 설치 후 실행

2. **GitHub Desktop 설정**
   - GitHub 계정으로 로그인
   - 이름과 이메일 설정 (GitHub 계정 정보 사용)

3. **프로젝트 추가**
   - GitHub Desktop에서 **"File"** → **"Add Local Repository"** 클릭
   - **"Choose..."** 버튼 클릭
   - `C:\DEV\cursorstudy\PROJECT\my-awesome-shoppingmall` 폴더 선택
   - **"Add repository"** 클릭

4. **커밋하기**
   - 왼쪽 아래에 변경된 파일들이 보임
   - **"Summary"**에 "Initial commit" 입력
   - **"Commit to main"** 버튼 클릭

5. **GitHub에 올리기**
   - 상단 **"Publish repository"** 버튼 클릭
   - 저장소 이름 확인 (이미 만든 저장소 이름과 같게)
   - **"Keep this code private"** 체크 해제 (Public으로)
   - **"Publish repository"** 클릭
   - 완료! 🎉

#### 방법 B: 명령어 사용 (터미널/명령 프롬프트)

1. **Git 설치 확인**
   - Windows 키 + R → `cmd` 입력 → Enter
   - `git --version` 입력
   - 버전이 나오면 설치됨, 안 나오면 https://git-scm.com 에서 설치

2. **프로젝트 폴더로 이동**
   ```bash
   cd C:\DEV\cursorstudy\PROJECT\my-awesome-shoppingmall
   ```

3. **Git 초기화 및 커밋**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

4. **GitHub 저장소 연결**
   - GitHub에서 만든 저장소 페이지로 가기
   - 초록색 **"Code"** 버튼 클릭
   - HTTPS 주소 복사 (예: `https://github.com/사용자이름/my-awesome-shoppingmall.git`)
   
   ```bash
   git branch -M main
   git remote add origin https://github.com/사용자이름/my-awesome-shoppingmall.git
   git push -u origin main
   ```
   - GitHub 사용자 이름과 비밀번호 입력 (또는 토큰)

---

## 2단계: Vercel 계정 만들기

1. 브라우저에서 https://vercel.com 접속
2. 오른쪽 위 **"Sign Up"** 클릭
3. **"Continue with GitHub"** 클릭 (가장 쉬움!)
4. GitHub 계정으로 로그인 허용
5. Vercel 대시보드로 이동됨

---

## 3단계: Vercel에서 프로젝트 배포하기

### 3-1. 새 프로젝트 추가

1. Vercel 대시보드에서 **"Add New..."** 버튼 클릭
2. **"Project"** 선택

### 3-2. GitHub 저장소 선택

1. **"Import Git Repository"** 섹션에서
2. 방금 올린 GitHub 저장소 찾기 (`my-awesome-shoppingmall`)
3. 저장소 클릭

### 3-3. 프로젝트 설정

Vercel이 자동으로 Next.js를 감지합니다. 다음 설정을 확인하세요:

#### ⚠️ 중요: Root Directory 설정

프로젝트가 `PROJECT/my-awesome-shoppingmall` 폴더 안에 있으므로:

1. **"Root Directory"** 옆 **"Edit"** 클릭
2. **"Set Root Directory"** 클릭
3. `PROJECT/my-awesome-shoppingmall` 선택
4. **"Continue"** 클릭

#### 나머지 설정 (자동으로 설정됨, 확인만)

- **Framework Preset**: Next.js (자동 감지)
- **Build Command**: `npm run build` (자동)
- **Output Directory**: `.next` (자동)
- **Install Command**: `npm install` (자동)

### 3-4. 배포 시작!

1. 모든 설정 확인 후
2. **"Deploy"** 버튼 클릭
3. 배포가 시작됩니다! (1-3분 정도 소요)

### 3-5. 배포 완료 확인

1. 배포가 완료되면 **"Congratulations!"** 메시지가 나타남
2. **"Visit"** 버튼을 클릭하면 사이트가 열림!
3. URL은 `https://my-awesome-shoppingmall-xxxxx.vercel.app` 형태

---

## 4단계: 자동 배포 설정 (선택사항)

이제부터는:
- GitHub에 코드를 푸시하면
- Vercel이 자동으로 새 버전을 배포합니다!

**테스트 방법:**
1. 프로젝트 파일 하나 수정
2. GitHub Desktop에서 커밋 & 푸시
3. Vercel 대시보드에서 자동 배포 확인

---

## 🎉 완료!

축하합니다! 이제 전 세계 어디서나 접속 가능한 웹사이트가 생겼습니다!

### 배포된 사이트 확인하기

- Vercel 대시보드 → 프로젝트 클릭 → "Visit" 버튼
- 또는 직접 URL로 접속

### 사이트 관리하기

- Vercel 대시보드에서 언제든지 확인 가능
- 배포 내역, 로그, 설정 등 모든 것을 관리할 수 있음

---

## ❓ 문제 해결

### 문제 1: "Build Failed" 에러

**해결 방법:**
1. Vercel 대시보드에서 "Deployments" 클릭
2. 실패한 배포 클릭
3. "Build Logs" 확인하여 에러 메시지 읽기
4. 로컬에서 `npm run build` 실행하여 같은 에러 확인

### 문제 2: 이미지가 안 보여요

**해결 방법:**
- 외부 이미지(Unsplash)를 사용 중이므로 인터넷 연결 확인
- 또는 이미지를 프로젝트 `public` 폴더에 넣고 사용

### 문제 3: GitHub 저장소를 못 찾아요

**해결 방법:**
1. Vercel 대시보드 → Settings → Git
2. 저장소 다시 연결

### 문제 4: Root Directory 설정이 안 돼요

**해결 방법:**
- 프로젝트를 GitHub 루트에 올리기 (권장)
- 또는 Vercel 설정에서 Root Directory를 `PROJECT/my-awesome-shoppingmall`로 설정

---

## 💡 추가 팁

### 커스텀 도메인 연결하기 (나중에)

1. Vercel 대시보드 → 프로젝트 → Settings → Domains
2. 원하는 도메인 입력
3. DNS 설정 안내 따르기

### 환경 변수 설정하기 (필요한 경우)

1. Vercel 대시보드 → 프로젝트 → Settings → Environment Variables
2. 변수 추가

---

## 📞 도움이 필요하신가요?

- Vercel 문서: https://vercel.com/docs
- GitHub 문서: https://docs.github.com
- Next.js 문서: https://nextjs.org/docs

---

**행운을 빕니다! 🚀**
