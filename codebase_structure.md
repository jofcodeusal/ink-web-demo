# Codebase Structure

- `src/main.tsx`: React entry point wrapping the app with `BrowserRouter`.
- `src/App.tsx`: 라우팅 정의 (`/` 랜딩, `/ink` 보호 라우트).
- `src/auth/`: Supabase 클라이언트(`supabaseClient.ts`)와 전역 인증 컨텍스트(`AuthContext.tsx`).
- `src/pages/`: `LandingPage`와 `InkPage` 컴포넌트 및 전용 스타일 파일.
- `src/index.css`: 전역 리셋과 페이지 배경/타이포 설정.


