# Database Structure

## Tables

### `public.profiles`
사용자 프로필 정보를 저장하는 테이블입니다. `auth.users` 테이블과 1:1 관계로 연결됩니다.

- `id` (uuid, PK): `auth.users.id`를 참조합니다.
- `email` (text): 사용자 이메일.
- `created_at` (timestamp): 생성 시간.
- `updated_at` (timestamp): 수정 시간.

## Triggers
- `on_auth_user_created`: `auth.users`에 새 유저가 생성될 때 자동으로 `public.profiles`에도 행을 추가합니다.


