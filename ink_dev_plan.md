# Ink Dev Plan

1. 기본 Vite + React + Supabase 인증 골격을 유지한다.
2. 랜딩 페이지 상단 고정 캡슐 헤더와 구글 로그인 버튼만 구현한다 (추가 UI 금지).
3. `/ink` 페이지에는 50px 직경의 블러 처리된 검은 원과 5초 주기의 깜빡이는 두 눈 애니메이션만 배치한다.
4. Supabase Google OAuth로 로그인 후 세션이 생기면 `/ink`로 이동시키고, 보호 라우트는 인증 없을 때 `/`로 리다이렉트한다.
5. 향후 데이터/기능 요구사항이 생기면 여기 계획을 업데이트하고 연관 문서(`codebase_structure.md`, `ink_instructions.md`)도 함께 갱신한다.


