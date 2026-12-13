# cli-calculator

TypeScript로 작성한 간단한 명령줄 계산기입니다. 숫자 두 개와 연산자 하나를 받아 결과를 출력합니다.

## 요구 사항

- Node.js 20 이상

## 설치

```bash
npm install
npm run build
```

## 사용법

```bash
node dist/index.js <숫자> <연산자> <숫자>
```

| 연산자 | 의미 |
| --- | --- |
| `+` | 더하기 |
| `-` | 빼기 |
| `x` 또는 `*` | 곱하기 |
| `/` | 나누기 |
| `^` | 거듭제곱 |

예시:

```bash
node dist/index.js 3 + 4     # 7
node dist/index.js 6 x 7     # 42
node dist/index.js 9 / 3     # 3
node dist/index.js 2 ^ 10    # 1024
```

`npm link`로 연결하면 `calc 3 + 4`처럼 `calc` 명령으로도 실행할 수 있습니다.

### 주의할 점

- 곱셈은 `x`를 쓰는 것이 안전합니다. 셸에 따라 `*`가 파일 이름 패턴으로 해석될 수 있습니다.
- Git Bash에서는 `/`가 경로로 바뀌어 나누기가 제대로 동작하지 않습니다. 나누기는 PowerShell이나 cmd에서 실행하세요.
- cmd에서는 `^`가 이스케이프 문자라서 그대로 쓰면 사라집니다. cmd에서는 `"^"`처럼 따옴표로 감싸세요.

### 오류 처리

인자 개수가 틀렸거나, 숫자가 아닌 값이 들어왔거나, 지원하지 않는 연산자를 썼거나, 0으로 나누면 오류 메시지와 사용법을 출력하고 exit code 1로 종료합니다.

```bash
node dist/index.js 10 / 0
# 오류: 0으로 나눌 수 없습니다.
```

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run build` | `src/`를 `dist/`로 컴파일 |
| `npm start -- 3 + 4` | 빌드된 CLI 실행 |
| `npm test` | 빌드 후 Node 내장 테스트 러너로 테스트 실행 |

## 구조

```
src/
  calculator.ts        계산 로직 (calculate 함수)
  index.ts             CLI 진입점: 인자 검증과 출력
  calculator.test.ts   단위 테스트 (node:test)
```
