# 📤 GitHub에 프로젝트 업로드하기

저장소 주소: https://github.com/dainheo/my-awesome-shoppingmall

---

## 방법 1: GitHub Desktop 사용 (가장 쉬움! 추천! ⭐)

### 1단계: GitHub Desktop 설치

1. https://desktop.github.com 접속
2. **"Download for Windows"** 클릭
3. 다운로드한 파일 실행하여 설치
4. 설치 후 GitHub Desktop 실행

### 2단계: GitHub 계정 로그인

1. GitHub Desktop 실행
2. **"Sign in to GitHub.com"** 클릭
3. GitHub 계정으로 로그인 (dainheo 계정)

### 3단계: 프로젝트 폴더 추가

1. GitHub Desktop에서 **"File"** → **"Add Local Repository"** 클릭
2. **"Choose..."** 버튼 클릭
3. 다음 폴더 선택:
   ```
   C:\DEV\cursorstudy\PROJECT\my-awesome-shoppingmall
   ```
4. **"Add repository"** 클릭

### 4단계: 파일 커밋하기

1. 왼쪽 아래에 변경된 파일들이 보임
2. **"Summary"** 입력란에 메시지 입력:
   ```
   Initial commit - MAISON shopping mall
   ```
3. **"Commit to main"** 버튼 클릭

### 5단계: GitHub에 업로드하기

1. 상단 메뉴에서 **"Repository"** → **"Repository Settings"** 클릭
2. 또는 상단에 **"Publish repository"** 버튼이 보이면 클릭
3. **"Repository name"** 확인: `my-awesome-shoppingmall`
4. **"Keep this code private"** 체크 해제 (Public으로 공개)
5. **"Publish repository"** 클릭
6. 완료! 🎉

**참고:** 이미 저장소가 있다면 "Publish repository" 대신 "Push origin" 버튼이 보일 수 있습니다.

---

## 방법 2: 명령어 사용 (터미널/명령 프롬프트)

### 1단계: Git 설치 확인

1. **Windows 키 + R** 누르기
2. `cmd` 입력 후 Enter
3. 다음 명령어 입력:
   ```bash
   git --version
   ```
4. 버전이 나오면 설치됨 ✅
5. 안 나오면: https://git-scm.com 에서 다운로드 및 설치

### 2단계: 프로젝트 폴더로 이동

명령 프롬프트에서:
```bash
cd C:\DEV\cursorstudy\PROJECT\my-awesome-shoppingmall
```

### 3단계: Git 초기화 (처음 한 번만)

```bash
git init
```

### 4단계: 모든 파일 추가

```bash
git add .
```

### 5단계: 커밋하기

```bash
git commit -m "Initial commit - MAISON shopping mall"
```

### 6단계: GitHub 저장소 연결

```bash
git branch -M main
git remote add origin https://github.com/dainheo/my-awesome-shoppingmall.git
```

**참고:** 이미 연결되어 있다면 다음 명령어로 확인:
```bash
git remote -v
```
이미 연결되어 있으면 "git remote set-url" 명령어 사용:
```bash
git remote set-url origin https://github.com/dainheo/my-awesome-shoppingmall.git
```

### 7단계: GitHub에 업로드

```bash
git push -u origin main
```

**로그인 요청 시:**
- 사용자 이름: `dainheo`
- 비밀번호: GitHub Personal Access Token 필요 (아래 참고)

---

## 🔐 GitHub Personal Access Token 만들기 (명령어 사용 시 필요)

GitHub에서 비밀번호 대신 토큰을 사용해야 합니다.

### 토큰 만들기:

1. GitHub.com 로그인
2. 오른쪽 위 프로필 클릭 → **"Settings"**
3. 왼쪽 메뉴에서 **"Developer settings"** 클릭
4. **"Personal access tokens"** → **"Tokens (classic)"** 클릭
5. **"Generate new token"** → **"Generate new token (classic)"** 클릭
6. 설정:
   - **Note**: "Vercel 배포용" (아무거나)
   - **Expiration**: 90 days (또는 원하는 기간)
   - **Select scopes**: `repo` 체크
7. **"Generate token"** 클릭
8. **토큰 복사** (한 번만 보여줌! 저장해두기)
9. 명령어 사용 시 비밀번호 대신 이 토큰 입력

---

## ✅ 업로드 확인하기

1. 브라우저에서 https://github.com/dainheo/my-awesome-shoppingmall 접속
2. 파일들이 보이면 성공! ✅
3. 다음 파일들이 보여야 함:
   - `package.json`
   - `app/` 폴더
   - `components/` 폴더
   - 등등...

---

## 🚀 다음 단계: Vercel 배포

GitHub에 업로드가 완료되면:

1. https://vercel.com 접속
2. GitHub 계정으로 로그인
3. **"Add New Project"** 클릭
4. `my-awesome-shoppingmall` 저장소 선택
5. **Root Directory** 설정: `PROJECT/my-awesome-shoppingmall` (중요!)
6. **"Deploy"** 클릭
7. 완료! 🎉

---

## ❓ 문제 해결

### 문제 1: "Repository already exists" 에러

**해결:**
- 이미 Git 저장소가 초기화되어 있을 수 있음
- 다음 명령어로 확인:
  ```bash
  git remote -v
  ```
- 이미 연결되어 있으면 `git push -u origin main`만 실행

### 문제 2: "Authentication failed" 에러

**해결:**
- Personal Access Token 사용하기
- 또는 GitHub Desktop 사용하기 (더 쉬움)

### 문제 3: 파일이 너무 많아요

**해결:**
- `.gitignore` 파일이 이미 있어서 불필요한 파일은 자동으로 제외됨
- `node_modules`, `.next` 등은 업로드되지 않음

---

## 💡 추천

**초보자라면 GitHub Desktop 사용을 강력 추천합니다!**
- 시각적으로 쉽게 이해 가능
- 명령어 외울 필요 없음
- 에러 발생 시 메시지가 명확함
