# 현우 - Next.js 개인 포트폴리오

Next.js와 TypeScript로 구축된 현대적이고 반응형 개인 포트폴리오 웹사이트입니다.

## 🚀 기능

- **Next.js 14**: 최신 App Router 사용
- **TypeScript**: 타입 안정성
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크
- **Framer Motion**: 부드러운 애니메이션
- **반응형 디자인**: 모든 디바이스에서 완벽하게 작동
- **SEO 최적화**: 메타데이터 및 구조화된 데이터

## 📁 프로젝트 구조

```
hyunwoo/
├── app/
│   ├── globals.css         # 전역 스타일
│   ├── layout.tsx          # 루트 레이아웃
│   └── page.tsx            # 메인 페이지
├── components/
│   ├── Navigation.tsx      # 네비게이션 컴포넌트
│   ├── Hero.tsx           # 히어로 섹션
│   ├── About.tsx          # 소개 섹션
│   ├── Skills.tsx         # 기술 스택 섹션
│   ├── Projects.tsx       # 프로젝트 섹션
│   ├── Contact.tsx        # 연락처 섹션
│   ├── Footer.tsx         # 푸터
│   └── ScrollToTop.tsx    # 스크롤 투 탑 버튼
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🛠️ 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **스타일링**: Tailwind CSS
- **애니메이션**: Framer Motion
- **아이콘**: Lucide React
- **폰트**: Google Fonts (Noto Sans KR)

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
# 또는
yarn install
```

### 2. 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 3. 빌드

```bash
npm run build
# 또는
yarn build
```

### 4. 프로덕션 실행

```bash
npm start
# 또는
yarn start
```

## ✏️ 커스터마이징

### 개인 정보 수정

각 컴포넌트 파일에서 다음 정보들을 수정하세요:

- **Hero.tsx**: 이름, 소개 문구
- **About.tsx**: 자기소개, 통계 정보
- **Skills.tsx**: 기술 스택 및 도구
- **Projects.tsx**: 프로젝트 정보, 링크
- **Contact.tsx**: 연락처 정보

### 색상 테마 변경

`tailwind.config.js`에서 색상을 수정할 수 있습니다:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#3b82f6',  // 메인 색상
        600: '#2563eb',
        700: '#1d4ed8',
      }
    }
  }
}
```

### 애니메이션 커스터마이징

각 컴포넌트에서 Framer Motion의 `initial`, `animate`, `transition` 속성을 수정하여 애니메이션을 조정할 수 있습니다.

## 📱 반응형 브레이크포인트

- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+

## 🎨 주요 컴포넌트

### Navigation
- 고정 네비게이션 바
- 모바일 햄버거 메뉴
- 활성 섹션 하이라이트

### Hero
- 그라디언트 배경
- 타이핑 애니메이션
- CTA 버튼

### Skills
- 카테고리별 기술 분류
- 호버 효과
- 아이콘과 함께 표시

### Projects
- 카드 기반 레이아웃
- 호버 애니메이션
- 기술 태그 표시

### Contact
- 연락처 정보
- 문의 폼 (프론트엔드만)
- 유효성 검사

## 🔧 추가 개발 아이디어

- [ ] 다크 모드 구현
- [ ] 블로그 섹션 추가
- [ ] CMS 연동 (Contentful, Strapi)
- [ ] 이메일 전송 API 연동
- [ ] 다국어 지원 (i18n)
- [ ] 성능 최적화 (이미지 최적화, 코드 스플리팅)
- [ ] PWA 기능 추가
- [ ] 방문자 분석 (Google Analytics)

## 📦 배포

### Vercel (권장)

1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 import
3. 자동 배포 완료

### Netlify

1. `npm run build` 실행
2. `out` 폴더를 Netlify에 업로드

## 📄 라이센스

이 프로젝트는 개인 사용을 위한 것입니다. 자유롭게 수정하고 사용하세요.

## 📞 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 언제든 연락주세요!

---

**Made with ❤️ by 현우 using Next.js**
