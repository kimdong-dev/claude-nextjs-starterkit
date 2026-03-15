# CLAUDE.md

이 파일은 이 저장소에서 코드로 작업할 때 Claude Code(claude.ai/code)에 지침을 제공합니다.

## 프로젝트 개요

TypeScript, TailwindCSS v4, shadcn/ui 컴포넌트, lucide-react 아이콘을 포함한 Next.js 15 스타터 킷입니다. 이 프로젝트는 `public/images/cebu` 디렉토리의 이미지를 표시하는 모달 뷰어가 있는 포토 갤러리 기능을 포함합니다. README 내용은 한글입니다.

## 개발 명령어

```bash
# 핫 리로드가 있는 개발 서버
npm run dev

# 프로덕션용 빌드
npm run build

# 프로덕션 서버 시작
npm start

# ESLint로 린트 실행
npm run lint

# shadcn/ui 컴포넌트 추가
npx shadcn@latest add [component-name]
```

## 아키텍처

### 경로 별칭
`@/*`를 사용하여 `src/*`에서 가져오기:
```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

### 컴포넌트 패턴

**서버 컴포넌트 (기본값)**: 데이터를 가져오거나 클라이언트 측 상호작용이 필요 없는 컴포넌트입니다.
- 예시: `Gallery.tsx` - `getAllPhotos()`를 통해 서버 측에서 사진 가져오기

**클라이언트 컴포넌트**: 상태, 이벤트 핸들러 또는 브라우저 API가 있는 컴포넌트입니다. `'use client'` 지시문을 사용해야 합니다.
- 예시: `Header.tsx` - 모바일 메뉴 상태 관리
- 예시: `GalleryImage.tsx` - 모달의 클릭 이벤트 처리

### 포토 갤러리 시스템

갤러리는 3단계 컴포넌트 패턴을 사용합니다:
1. **API 라우트** (`src/app/api/photos/route.ts`): `fs`를 사용하여 파일 시스템에서 이미지를 읽고, 사람 사진을 감지하기 위한 휴리스틱을 적용(HDR 파일명, 파일 크기 >2MB, 타임스탬프 패턴), 사람 사진을 먼저 정렬
2. **서버 컴포넌트** (`Gallery.tsx`): `getAllPhotos()`를 통해 API에서 가져오기, 클라이언트 컴포넌트로 매핑
3. **클라이언트 컴포넌트** (`GalleryImage.tsx`): 개별 이미지와 모달 트리거

Photo 인터페이스는 `/lib/photos.ts`와 `/app/api/photos/route.ts` 둘 다에 정의되어 있습니다 - 동기화 상태를 유지하세요:
```typescript
interface Photo {
  id: string;
  filename: string;
  path: string;
  isProbablyPeople: boolean;
}
```

### 유틸리티 함수

`src/lib/utils.ts`는 조건부 Tailwind 클래스를 위한 `cn()` 함수를 내보냅니다:
```typescript
import { cn } from "@/lib/utils"

className={cn(
  "base-classes",
  condition && "conditional-classes"
)}
```

### 스타일링 규칙

- `dark:` 접두사를 통한 다크 모드 지원 (예: `bg-white dark:bg-slate-950`)
- 반응형 디자인은 중단점 접두사 사용: `sm:`, `md:`, `lg:`
- 색상 팔레트: 중립 톤을 위한 `slate` (`components.json`에 설정됨)
- 타이포그래피: Google Fonts의 Inter 글꼴 (`layout.tsx`에 설정됨)

### shadcn/ui 설정

`components.json`에 위치:
- 스타일: default
- 기본 색상: slate
- RSC (React Server Components): 활성화됨
- 컴포넌트 설치 위치: `src/components/ui/`
- 별칭 접두사: `@`

사전 설치된 컴포넌트: Button, Card, Input, Label

## Next.js 설정

`next.config.ts`에서 지정:
- 최적화를 위한 커스텀 이미지 device 크기 및 이미지 크기
- TypeScript 설정 경로

## 프로젝트 구조 패턴

```
src/
├── app/
│   ├── api/           # 서버 측 API 라우트 (파일 시스템 접근, 외부 API)
│   ├── layout.tsx     # 루트 레이아웃 (메타데이터, 글꼴, 전역 스타일)
│   └── page.tsx       # 라우트 페이지 (Next.js App Router)
├── components/
│   ├── ui/            # shadcn/ui 컴포넌트 (직접 편집하지 말고 다시 설치)
│   └── *.tsx          # 커스텀 컴포넌트 (Header, Footer, Hero, Gallery 등)
├── lib/
│   ├── utils.ts       # 공유 유틸리티 (cn 헬퍼)
│   └── *.ts           # 기능별 유틸리티 (photos.ts)
└── styles/
    └── globals.css    # TailwindCSS 가져오기 및 전역 스타일
```

## 주요 파일

- `src/app/layout.tsx` - 메타데이터 및 Inter 글꼴이 있는 루트 레이아웃
- `src/lib/utils.ts` - Tailwind 클래스를 병합하는 `cn()` 유틸리티
- `components.json` - shadcn/ui 설정
- `tsconfig.json` - 경로 별칭 설정 (`@/*` → `./src/*`)
