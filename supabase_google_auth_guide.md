# Supabase 구글 로그인 설정 가이드

`Unsupported provider: provider is not enabled` 에러는 Supabase 프로젝트 설정에서 구글 로그인이 활성화되지 않았다는 뜻입니다.

다음 단계에 따라 설정을 진행하세요:

## 1. 구글 클라우드 콘솔(Google Cloud Console) 설정
1. [Google Cloud Console](https://console.cloud.google.com/)로 이동합니다.
2. 새 프로젝트를 만들거나 기존 프로젝트를 선택합니다.
3. **"OAuth consent screen" (OAuth 동의 화면)**을 검색하고 구성합니다.
   - User Type: **외부(External)** 선택 -> 만들기
   - 앱 이름, 사용자 지원 이메일 등 필수 항목만 입력하고 저장합니다.
4. **"Credentials" (사용자 인증 정보)**를 검색하여 이동합니다.
5. **사용자 인증 정보 만들기(Create Credentials)** -> **OAuth 클라이언트 ID(OAuth client ID)**를 클릭합니다.
6. 애플리케이션 유형: **웹 애플리케이션(Web application)** 선택.
7. 이름: "Ink Web App" (또는 원하는 이름).

### **중요: 주소 입력란**

#### **1) 승인된 JavaScript 원본 (Authorized JavaScript origins)**
웹사이트가 실행되는 주소를 넣습니다.
- **`http://localhost:3000`** (현재 개발 중인 로컬 주소)
- 나중에 배포하면 배포된 주소도 추가해야 합니다 (예: `https://my-ink-app.vercel.app`).

#### **2) 승인된 리디렉션 URI (Authorized redirect URIs)**
로그인 후 돌아올 Supabase 주소를 넣습니다.
- **Supabase 대시보드에서 확인한 Callback URL**을 넣어야 합니다.
- 형식: `https://<프로젝트ID>.supabase.co/auth/v1/callback`
- *확인 방법*: Supabase 대시보드 -> Authentication -> Providers -> Google -> **Callback URL (for OAuth 2.0)** 복사.

9. **만들기**를 클릭합니다.
10. 생성된 **클라이언트 ID(Client ID)**와 **클라이언트 보안 비밀(Client Secret)**을 복사해둡니다.

## 2. Supabase 대시보드 설정
1. [Supabase Dashboard](https://supabase.com/dashboard)로 이동합니다.
2. 진행 중인 프로젝트를 선택합니다.
3. 왼쪽 메뉴에서 **Authentication** -> **Providers**로 이동합니다.
4. **Google**을 선택합니다.
5. **Enable Google** 스위치를 켜서 활성화합니다.
6. 위에서 복사한 **Client ID**와 **Client Secret**을 각각 붙여넣습니다.
7. **Save**를 클릭하여 저장합니다.

## 3. 테스트
1. 설정을 저장하면 즉시 반영됩니다.
2. 웹앱에서 로그인 버튼을 다시 클릭하여 정상적으로 구글 로그인 창이 뜨는지 확인하세요.
