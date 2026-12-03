import process from 'node:process'

const {
  GITHUB_ACTIONS,
  GITHUB_EVENT_NAME,
  GITHUB_REF_TYPE,
  GITHUB_WORKFLOW_REF,
  npm_config_dry_run,
} = process.env

const isReleaseWorkflow =
  GITHUB_ACTIONS === 'true' &&
  GITHUB_EVENT_NAME === 'push' &&
  GITHUB_REF_TYPE === 'tag' &&
  GITHUB_WORKFLOW_REF?.startsWith(
    'cp949/console-feed/.github/workflows/release.yml@refs/tags/v',
  )

if (!isReleaseWorkflow && npm_config_dry_run !== 'true') {
  console.error(
    'npm 배포는 release.yml에서 실행합니다. 저장소 루트에서 pnpm publish:npm을 실행해 릴리스 태그를 푸시하세요.',
  )
  process.exitCode = 1
}
