# Himalayan Rock-Ice Avalanche Detector: 웹과 앱

탐지 코드는 그대로 두고 폰 화면, 한국어·네팔어, 안드로이드·iOS 앱을 더한 버전입니다. 바탕은 2026-12-28 수정본입니다(2026-11-17 GitHub 페이지 + 12-15 수정 + 12-28 사실 정정).

## 1. 웹 올리기
1. 이 폴더의 모든 파일을 GitHub 저장소 첫 화면에 끌어다 놓고 Commit 합니다. `.github` 폴더도 꼭 함께 올립니다. (GitHub 웹에서는 25 MB 이하 파일만 올라가며, 여기 파일은 모두 그보다 작습니다.)
2. 1~2분 뒤 기존 주소에 새 버전이 나옵니다. 폰에서는 브라우저 메뉴의 '홈 화면에 추가'로도 설치됩니다.

## 2. 앱 만들기 (GitHub가 대신 빌드)
1. 저장소의 Actions > Build apps > Run workflow 를 누릅니다.
2. 끝나면 실행 결과 아래쪽 Artifacts에서 받습니다.
   - `android-test-apk`: 안드로이드 폰에 바로 설치해 시험하는 파일
   - `ios-simulator-app`: iOS 빌드 확인용 (실제 아이폰에는 설치되지 않음)
   - `ios-xcode-project`: Mac의 Xcode에서 여는 프로젝트

## 3. 플레이스토어
1. Google Play Console 개발자 계정을 만듭니다.
2. 서명 키를 만듭니다. 잃어버리면 곤란하니 따로 보관하세요.
   `keytool -genkeypair -v -keystore release.keystore -alias rockice -keyalg RSA -keysize 2048 -validity 10000`
3. 저장소 Settings > Secrets and variables > Actions 에 네 값을 직접 넣습니다: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
4. Build apps를 다시 돌리면 `android-play-bundle`(.aab)이 나옵니다. 이 파일을 Play Console에 올립니다.

## 4. 앱스토어
Apple Developer Program 계정과 Mac(Xcode)이 필요합니다. `ios-xcode-project`를 풀어 `ios/App/App.xcodeproj`를 열고, Signing에서 본인 팀을 고른 뒤 Product > Archive로 올립니다.

## 고치기
- 앱 고유 ID는 `capacitor.config.json`의 `com.seoyeonchoi.rockicedetector`입니다. **스토어에 처음 올린 뒤에는 바꿀 수 없으니** 그 전에 정하세요.
- 새 버전을 낼 때는 `package.json`의 `version`을 올립니다.
- 탐지기 페이지를 새로 고쳤다면 `src/base.html`을 그 파일로 바꾸고 `node build.mjs`를 실행합니다.
- 번역은 `src/i18n.js`(화면), `src/about_tr.js`(소개), 화면 모양은 `src/app.css`에 있습니다.

## 알아 둘 점
- 국경은 Natural Earth(퍼블릭 도메인)이고 분쟁 구간은 점선입니다. `tools/borders.py`로 다시 만들 수 있습니다. 인도와 중국은 자국 공식 지도와 다르면 문제 삼을 수 있으니 스토어 배포 국가에서 빼는 것을 권합니다.
- 자료 출처와 라이선스는 `src/sources.html`, `src/licenses.txt`에 있고 앱의 '출처와 라이선스'에 나옵니다.
- 앱이 화면에 켜져 있을 때만 감시합니다. 앱을 닫아도 경보를 받으려면 24시간 도는 서버와 푸시 알림이 따로 필요합니다.
- 네팔어 번역은 원어민 검토 전입니다. 대피 문구는 공개 전에 꼭 확인을 받으세요.
