# Next.js 스타터 킷

Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui, lucide-react를 사용하여 웹 애플리케이션을 구축하기 위한 현대적이고 프로덕션 준비된 스타터 킷입니다.

## 🚀 기능

- **Next.js 15** App Router를 통한 현대적인 React 개발
- **TypeScript** 타입 안전 코드 및 더 나은 개발자 경험
- **TailwindCSS v4** - 최소 설정으로 유틸리티 중심 CSS
- **shadcn/ui** - 고품질의 커스터마이징 가능한 UI 컴포넌트
- **lucide-react** - 아름답고 일관성 있는 아이콘 라이브러리
- **ESLint** - 코드 품질 및 일관성
- **반응형 디자인** - TailwindCSS 유틸리티를 사용한 모바일 우선 접근
- **다크 모드 지원** - 기본 제공 다크 모드 지원

## 📋 기술 스택

| 기술 | 버전 | 목적 |
|------|------|------|
| Next.js | 15+ | App Router가 있는 React 프레임워크 |
| React | 19+ | UI 라이브러리 |
| TypeScript | 5.7+ | 타입 안전성 |
| TailwindCSS | 4.0+ | 유틸리티 중심 CSS 프레임워크 |
| shadcn/ui | Latest | 컴포넌트 라이브러리 |
| lucide-react | Latest | 아이콘 라이브러리 |

## 📁 프로젝트 구조

```
/src
  /app
    /api          # API 라우트
    layout.tsx    # 루트 레이아웃 및 메타데이터
    page.tsx      # 홈 페이지
  /components
    /ui           # shadcn/ui 컴포넌트
      button.tsx
      card.tsx
      input.tsx
      label.tsx
    Header.tsx    # 네비게이션 헤더
    Footer.tsx    # 페이지 푸터
    Hero.tsx      # 히어로 섹션 컴포넌트
  /lib
    utils.ts      # 유틸리티 함수 (cn 헬퍼)
  /styles
    globals.css   # TailwindCSS를 사용한 글로벌 스타일

package.json
tsconfig.json
next.config.ts
postcss.config.mjs
components.json   # shadcn/ui 설정
.eslintrc.json
```

## 🎯 시작하기

### 필수 요구사항

- Node.js 20.9 이상
- npm 또는 yarn

### 설치

1. **저장소 클론**
   ```bash
   git clone <repository-url>
   cd nextjs-starterkit
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. **브라우저에서 열기**
   - [http://localhost:3000](http://localhost:3000)으로 이동
   - 예제 컴포넌트가 포함된 시작 페이지가 표시됩니다

## 🛠️ 사용 가능한 스크립트

```bash
# 핫 리로드가 있는 개발 서버
npm run dev

# 프로덕션용 빌드
npm run build

# 프로덕션 서버 시작
npm start

# ESLint 실행
npm run lint
```

## 📦 컴포넌트 추가하기

### shadcn/ui 사용

스타터 킷에는 Button, Card, Input, Label 컴포넌트가 미리 설치되어 있습니다. 더 많은 컴포넌트를 추가하려면:

```bash
# 대화형 컴포넌트 선택
npx shadcn@latest add [component-name]

# 예제
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
```

사용 가능한 컴포넌트: https://ui.shadcn.com/docs/components/accordion

### 커스텀 컴포넌트 생성

컴포넌트는 `/src/components`에 위치합니다. 예제:

```typescript
// src/components/MyComponent.tsx
'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MyIcon } from "lucide-react"

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>나의 컴포넌트</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>
          <MyIcon className="mr-2 h-4 w-4" />
          클릭하세요
        </Button>
      </CardContent>
    </Card>
  )
}
```

## 🎨 스타일링

### TailwindCSS 유틸리티

프로젝트는 최소 설정이 필요한 TailwindCSS v4를 사용합니다. 모든 스타일은 유틸리티 기반입니다:

```tsx
// 예제: Tailwind 유틸리티 사용
<div className="flex items-center gap-4 p-6 rounded-lg bg-slate-50 dark:bg-slate-900">
  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
    안녕하세요 세계
  </h2>
</div>
```

### 다크 모드

다크 모드는 Tailwind의 다크 모드 유틸리티를 통해 자동으로 지원됩니다:

```tsx
<div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50">
  라이트 모드와 다크 모드에 맞게 조정됩니다
</div>
```

### 글로벌 스타일

글로벌 스타일은 `/src/styles/globals.css`에 있습니다:

```css
@import "tailwindcss";

@layer base {
  html {
    @apply scroll-smooth;
  }
}
```

## 🔤 타이포그래피

프로젝트는 루트 레이아웃에서 구성된 Google Fonts의 Inter 글꼴 제품군을 사용합니다:

```typescript
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })
```

글꼴을 변경하려면 `/src/app/layout.tsx`를 수정하세요.

## 🚀 배포

### Vercel (권장)

1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에 저장소 연결
3. Vercel이 자동으로 Next.js를 감지하고 배포합니다

### 다른 플랫폼

#### Docker

`Dockerfile` 생성:

```dockerfile
FROM node:20-alpine AS base

FROM base AS installer
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=installer /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["node_modules/.bin/next", "start"]
```

그런 다음 원하는 컨테이너 플랫폼(AWS, Google Cloud 등)을 사용하여 배포합니다.

## 📚 문서

### 공식 문서
- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [TypeScript 문서](https://www.typescriptlang.org/docs)
- [TailwindCSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [lucide-react 문서](https://lucide.dev)

### 포함된 컴포넌트

#### UI 컴포넌트 (shadcn/ui)
- **Button** - 다양한 변형이 있는 커스터마이징 가능한 버튼
- **Card** - 콘텐츠 그룹화를 위한 컨테이너
- **Input** - 텍스트 입력 필드
- **Label** - 폼 레이블

#### 커스텀 컴포넌트
- **Header** - 모바일 메뉴가 있는 반응형 네비게이션
- **Footer** - 링크와 소셜 미디어가 있는 푸터
- **Hero** - 기능과 CTA가 있는 랜딩 페이지 히어로 섹션

## 🔒 보안 모범 사례

1. **환경 변수**: `.env.local`에 민감한 데이터 저장
   ```env
   NEXT_PUBLIC_API_URL=https://api.example.com
   SECRET_API_KEY=your_secret_key
   ```

2. **입력 검증**: 항상 사용자 입력 검증
   ```typescript
   // React Hook Form을 사용한 예제
   import { useForm } from "react-hook-form"

   export function MyForm() {
     const { register, handleSubmit } = useForm()
     return <form onSubmit={handleSubmit(onSubmit)}>...</form>
   }
   ```

3. **API 라우트**: API 라우트 보안
   ```typescript
   // src/app/api/users/route.ts
   export async function GET(req: Request) {
     // 요청 검증
     const auth = req.headers.get('authorization')
     if (!auth) return new Response('미승인', { status: 401 })

     // 요청 처리
     return Response.json({ users: [] })
   }
   ```

## 🧪 테스트

### 단위 테스트

테스트 의존성 설치:
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

테스트 파일 생성:
```typescript
// src/components/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('렌더링된다', () => {
    render(<Button>클릭하세요</Button>)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })
})
```

테스트 실행:
```bash
npm test
```

## 📈 성능 최적화

### 이미지 최적화
```typescript
import Image from 'next/image'

export function MyComponent() {
  return (
    <Image
      src="/path/to/image.jpg"
      alt="설명"
      width={400}
      height={300}
      priority // 뷰포트 위의 이미지용
    />
  )
}
```

### 코드 분할
Next.js는 페이지 레벨에서 자동으로 코드를 분할합니다. 무거운 컴포넌트의 경우 동적 가져오기를 사용하세요:

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <p>로딩 중...</p>,
})
```

## 🤝 기여

기여는 환영합니다! 다음 단계를 따르세요:

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경 사항 커밋 (`git commit -m 'Add amazing feature'`)
4. 브랜치에 푸시 (`git push origin feature/amazing-feature`)
5. Pull Request 열기

## 📄 라이선스

이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다 - 자세한 내용은 LICENSE 파일을 참조하세요.

## 🆘 지원

질문 및 지원의 경우:
- GitHub에서 이슈 열기
- 기존 문서 확인
- Next.js 및 컴포넌트 라이브러리 문서 검토

## 🎓 학습 리소스

- [Next.js App Router 가이드](https://nextjs.org/docs/app)
- [React 서버 컴포넌트](https://react.dev/reference/rsc/use-server)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/handbook)
- [Tailwind CSS 유틸리티](https://tailwindcss.com/docs/utility-first)
- [shadcn/ui 컴포넌트 가이드](https://ui.shadcn.com/docs)

---

**웹 개발 커뮤니티를 위해 ❤️로 만들었습니다**
