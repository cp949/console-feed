# console-feed Monorepo

한국어 | [English](README.md)

이 저장소는 `@cp949/console-feed` 라이브러리와 관련 개발 도구들을 관리하는 monorepo입니다.

## 개요

`console-feed`는 브라우저 콘솔 출력을 캡처하여 React 컴포넌트로 표시하는 라이브러리입니다. React 18과 19를 모두 지원합니다.

이 저장소는 [samdenty/console-feed](https://github.com/samdenty/console-feed) v3.6.0을 포크하여 보안 취약점을 수정한 버전입니다.

## 프로젝트 구조

```
console-feed/
├── apps/
│   └── demo/              # 데모 애플리케이션 (Vite + React)
├── packages/
│   └── console-feed/      # 라이브러리 코어 (@cp949/console-feed)
├── scripts/               # 공통 스크립트
├── turbo.json             # Turborepo 설정
├── pnpm-workspace.yaml    # pnpm workspace 설정
└── package.json           # 루트 workspace 설정
```

### 패키지

- **`@cp949/console-feed`**: 메인 라이브러리 패키지
  - npm: [@cp949/console-feed](https://www.npmjs.com/package/@cp949/console-feed)
  - 상세 문서: [packages/console-feed/README.ko.md](packages/console-feed/README.ko.md)

- **`apps/demo`**: 데모 애플리케이션
  - 라이브러리 사용 예제 제공
  - 다양한 사용 시나리오 시연
  - 개발 중 라이브러리 테스트용

## 빠른 시작

### 라이브러리 사용자

패키지 설치:

```bash
npm install @cp949/console-feed dompurify@^3.5.1
```

패키지 루트는 기존 공개 API를 그대로 제공합니다. UI 없이 쓰는 유틸리티는 별도 경로(subpath)로도 import할 수 있습니다:

```tsx
import { Console, Hook, Decode, Unhook } from '@cp949/console-feed'
import HookOnly from '@cp949/console-feed/hook'
import { Decode as DecodeOnly } from '@cp949/console-feed/transform'
```

사용 방법은 [패키지 README](packages/console-feed/README.ko.md)를 참조하세요.

### 개발자

**요구사항:**

- Node `>=24.18.0`
- pnpm `12.15.0`

**설정:**

```bash
# 의존성 설치
pnpm install
```

**개발 명령어:**

```bash
# 데모 앱 실행 (http://localhost:5173)
pnpm dev

# 모든 패키지 빌드
pnpm build

# 모든 테스트 실행
pnpm test

# 코드 린팅
pnpm lint
pnpm lint:fix

# 코드 포맷팅
pnpm format
pnpm format:check

# 특정 패키지만 실행
pnpm --filter @cp949/console-feed build    # 라이브러리 빌드
pnpm --filter demo dev                      # 데모만 실행
pnpm --filter @cp949/console-feed test     # 라이브러리 테스트
```

**React 호환성 테스트:**

```bash
# React 18과 19 모두 테스트
pnpm test:compat

# React 18만 테스트
pnpm test:react18

# React 19만 테스트
pnpm test:react19
```

### Chrome 75 라이브러리 산출물

라이브러리 산출물은 Chrome 75를 대상으로 합니다. 패키지는 전역 polyfill을 주입하지 않습니다. 사용하는 쪽에서 `core-js`를 설치할 필요도 없습니다.

검증 명령:

- `pnpm --filter @cp949/console-feed check:chrome75`: 빌드한 패키지 산출물을 정적으로 검사합니다.
- `node fixtures/chrome75-consumer/scripts/build-packed.mjs`: 독립된 소비자 프로젝트에 tarball을 설치해 검사합니다.
- `bash scripts/test-chrome75.sh`: Linux Docker에서 실제 브라우저 smoke 테스트를 실행합니다.

기록된 smoke 테스트 결과:

- 환경: Linux Docker, Node 24, Chromium/HeadlessChrome `75.0.3770.90`.
- 결과: 설치한 소비자 프로젝트가 캡처, decode, render, 복원, 스타일 검사를 모두 통과했습니다. fixture와 CDP 오류는 없었습니다.
- 이미지: 2019년 Debian snapshot에서 Chromium을 HTTPS로 내려받고 deb의 SHA-1을 검증합니다. `trusted=yes`는 이 snapshot 저장소에만 적용합니다.
- 실행하지 않음: Podman.
- 범위: fixture의 계산 스타일 검사 항목만 확인합니다. 그 밖의 CSS 동작, 다른 브라우저 엔진, 다른 운영체제는 검증하지 않았습니다.

## 개발 스택

- **빌드 시스템**: Turborepo
- **패키지 관리**: pnpm workspace
- **언어**: TypeScript
- **테스트**: Vitest
- **코드 품질**: oxlint와 oxfmt
- **React 지원**: 18, 19

## 릴리스 프로세스

라이브러리 패키지(`@cp949/console-feed`)만 npm에 배포됩니다. 데모 앱은 `private: true`로 설정되어 있습니다.

첫 배포 전에 npm의 `@cp949/console-feed` 설정에서 GitHub Actions를 Trusted Publisher로 등록합니다. 소유자는 `cp949`, 저장소는 `console-feed`, 워크플로 파일명은 `release.yml`로 설정합니다. Environment는 비워 둡니다. [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)

배포 전 `packages/console-feed/CHANGELOG.md`를 갱신하고 커밋합니다. 작업 트리가 깨끗한 `master`에서 다음 명령을 실행합니다.

```bash
pnpm publish:npm patch --dry-run --ci
pnpm publish:npm
```

`release-it`은 패키지를 검증하고 라이브러리 버전을 올립니다. 프롬프트에서 릴리스 커밋, `v<version>` 태그, 푸시를 확인합니다. 태그가 푸시되면 [릴리스 워크플로](.github/workflows/release.yml)가 실행됩니다. 태그 커밋의 `master` 포함 여부와 패키지 버전 일치를 확인한 뒤, 패키지 검증을 통과하면 provenance를 포함해 npm에 배포합니다. 결과는 `gh run list --workflow release.yml`로 확인합니다.

## 기여

이슈 및 풀 리퀘스트는 환영합니다. 기여 전에 다음을 확인해주세요:

1. 코드 스타일: `pnpm lint` 및 `pnpm format` 실행
2. 테스트: `pnpm test` 통과 확인
3. 빌드: `pnpm build` 성공 확인

## 라이선스

원본 저장소의 라이선스(MIT)를 따릅니다.

## 링크

- **원본 저장소**: [samdenty/console-feed](https://github.com/samdenty/console-feed)
- **패키지 문서**: [packages/console-feed/README.ko.md](packages/console-feed/README.ko.md)
- **npm 패키지**: [@cp949/console-feed](https://www.npmjs.com/package/@cp949/console-feed)
- **이슈**: [GitHub Issues](https://github.com/cp949/console-feed/issues)
