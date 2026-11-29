<div align="center">

# web-samples

**InnQue가 직접 만든 웹사이트 샘플 모음 — 가상 브랜드로 만든 비거래 데모**

[![Demo](https://img.shields.io/badge/demo-samples.innque.co.kr-1B2A4A)](https://samples.innque.co.kr/)
![Samples](https://img.shields.io/badge/samples-2-C94A0C)
![Status](https://img.shields.io/badge/status-sample%20%C2%B7%20non--transactional-lightgrey)
![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?logo=node.js&logoColor=white)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-smoke-2EAD33?logo=playwright&logoColor=white)

[소개](#소개) · [샘플](#샘플) · [화면](#화면) · [빠른 시작](#빠른-시작) · [구조](#구조) · [로드맵](#로드맵) · [문서](#문서) · [라이선스](#라이선스)

<table>
  <tr>
    <td width="50%"><a href="https://samples.innque.co.kr/landing-01/"><img src="docs/assets/readme/landing-01-pc.png" alt="셈틈 수학학원(가상) 랜딩 첫 화면"></a></td>
    <td width="50%"><a href="https://samples.innque.co.kr/company-01/"><img src="docs/assets/readme/company-01-pc.png" alt="도람정밀(가상) 기업 홈페이지 첫 화면"></a></td>
  </tr>
</table>

<sub>왼쪽: 셈틈 수학학원(가상) 랜딩 · 오른쪽: 도람정밀(가상) 기업 홈페이지. 상호·주소·연락처·인물·가격은 모두 가상입니다.</sub>

</div>

---

## 소개

web-samples는 [InnQue](https://github.com/InnQue-KR)가 웹사이트 제작 결과물을 보여 주려고 **직접 만든 샘플 사이트**를 모은 저장소입니다. 학원 랜딩 페이지, 제조 기업 홈페이지처럼 실제 납품 유형과 같은 구성으로 만들되, 브랜드와 내용은 모두 지어낸 것입니다.

> [!IMPORTANT]
> 여기 있는 사이트는 **실제 업체가 아닙니다.** 상호·주소·연락처·인물·가격·사례는 모두 가상이고, 기획·문구·이미지 제작에 AI를 활용했습니다.
> 샘플은 **주문·예약·결제·문의를 받지 않습니다.** 상담 신청·견적 문의 폼은 입력값을 전송하거나 저장하지 않고, 전화·메일 버튼은 연결 대신 안내만 띄웁니다.

모든 샘플에 공통으로 적용한 것:

- 🏷️ **샘플임을 숨기지 않음** — 모든 페이지 맨 위에 샘플 띠, 바닥글에 가상·AI 활용 고지
- 🔒 **보내지 않는 폼** — 네트워크·주소·콘솔·쿠키·저장소에 입력값을 남기지 않음. JS가 꺼져도 전송되지 않게 입력을 잠금
- 🚫 **검색·추적 없음** — 모든 HTML `noindex, nofollow`. 외부 CDN·분석·광고 태그, `tel:`·`mailto:` 링크 없음
- ♿ **접근성·반응형** — 키보드 메뉴 조작·초점 복귀, 오류 요약, 320px 화면부터 PC까지
- ✅ **자동 검사** — 빌드 결과물 정적 검사와 Playwright 브라우저 smoke, QA를 받은 배포본만 내보내는 출고 gate

## 샘플

| 샘플 | 유형 | 구성 | 바로 보기 | 소스 |
| --- | --- | --- | --- | --- |
| **셈틈 수학학원** (가상) `landing-01` | 학원 랜딩 페이지 | 한 페이지 8구역(첫 화면·수업 방식·반 안내·선생님·상담 순서·FAQ·오시는 길·상담 신청) + 모바일 하단 고정 버튼 | [열기](https://samples.innque.co.kr/landing-01/) | [`sites/landing-01`](sites/landing-01/README.md) |
| **도람정밀** (가상) `company-01` | 제조 기업 홈페이지 | 콘텐츠 페이지 10개(회사 소개·가공 서비스·가공 사례·소식·견적 문의 등) + 404, 하위 메뉴·사례 필터 | [열기](https://samples.innque.co.kr/company-01/) | [`sites/company-01`](sites/company-01/README.md) |

샘플 목록 페이지: <https://samples.innque.co.kr/>

## 화면

### 셈틈 수학학원 (가상) · `landing-01`

중학생 수학 소수반 학원의 겨울방학 상담 신청 랜딩입니다. 수업 방식, 반·교습비 안내(가상 예시), 상담 신청 폼을 한 페이지에 담았습니다.

<table>
  <tr>
    <td width="70%"><img src="docs/assets/readme/landing-01-pc.png" alt="landing-01 PC 첫 화면"></td>
    <td width="30%"><img src="docs/assets/readme/landing-01-mobile.png" alt="landing-01 모바일 첫 화면"></td>
  </tr>
  <tr>
    <td><b>PC 첫 화면</b><br><sub>1280px. 상단 샘플 띠, 막힌 풀이를 표시한 공책 일러스트</sub></td>
    <td><b>모바일 첫 화면</b><br><sub>390px. 하단 고정 [상담 신청] 버튼</sub></td>
  </tr>
  <tr>
    <td colspan="2">
      <table>
        <tr>
          <td width="50%"><img src="docs/assets/readme/landing-01-classes-pc.png" alt="landing-01 학년별 반 안내"></td>
          <td width="50%"><img src="docs/assets/readme/landing-01-apply-pc.png" alt="landing-01 상담 신청 폼"></td>
        </tr>
        <tr>
          <td><b>학년별 반 안내</b><br><sub>반·수업·월 교습비 표. 금액은 모두 가상</sub></td>
          <td><b>상담 신청 폼</b><br><sub>필수 입력은 연락처와 동의뿐. 입력값은 전송·저장하지 않음</sub></td>
        </tr>
      </table>
    </td>
  </tr>
</table>

### 도람정밀 (가상) · `company-01`

CNC 정밀가공 회사의 기업 홈페이지입니다. 회사 소개·가공 서비스·설비·품질 관리·가공 사례·소식·견적 문의를 여러 페이지로 나눴습니다.

<table>
  <tr>
    <td width="70%"><img src="docs/assets/readme/company-01-pc.png" alt="company-01 PC 첫 화면"></td>
    <td width="30%"><img src="docs/assets/readme/company-01-mobile.png" alt="company-01 모바일 첫 화면"></td>
  </tr>
  <tr>
    <td><b>PC 첫 화면</b><br><sub>1280px. 하위 메뉴가 있는 머리말, 가공 일러스트(실제 사진 아님)</sub></td>
    <td><b>모바일 첫 화면</b><br><sub>390px. 펼침 메뉴</sub></td>
  </tr>
  <tr>
    <td colspan="2">
      <table>
        <tr>
          <td width="50%"><img src="docs/assets/readme/company-01-cases-pc.png" alt="company-01 가공 사례 목록"></td>
          <td width="50%"><img src="docs/assets/readme/company-01-quote-pc.png" alt="company-01 견적 문의 폼"></td>
        </tr>
        <tr>
          <td><b>가공 사례</b><br><sub>소재·공정·용도로 거르는 사례 9건. 실제 거래처 이름 없음</sub></td>
          <td><b>견적 문의</b><br><sub>입력 5개 이하, 첨부 없음. 입력값은 전송·저장하지 않음</sub></td>
        </tr>
      </table>
    </td>
  </tr>
</table>

## 빠른 시작

준비물은 Git과 Node.js **24.22.3 이상 24.x**(npm 11)입니다. 계정·API 키·DB는 필요 없습니다.

```sh
git clone https://github.com/InnQue-KR/web-samples.git
cd web-samples
npm ci
npm run build     # dist/<sample-id>/ 로 조립
npm run preview   # http://127.0.0.1:4321/landing-01/ · /company-01/
```

검사까지 돌리려면:

```sh
npm run check                     # 타입 검사 + 빌드 결과물 정적 검사
npx playwright install chromium   # 처음 한 번
npm run smoke                     # 두 사이트 브라우저 smoke → qa-output/
```

전체 명령, 고정 버전, Chromium 시스템 라이브러리 준비는 [개발 안내](docs/development.md)에 있습니다.

## 구조

각 샘플은 독립 Astro 앱이고, `/<sample-id>/` 하위 경로로 빌드해 `dist/` 하나로 합칩니다. 여러 샘플에서 실제로 반복되는 것(noindex head, 샘플 띠, 보내지 않는 폼, 연결 대신 안내)만 공통 틀 `sample-kit`에 둡니다. 색·글꼴·배치는 샘플마다 따로입니다.

```text
web-samples/
├── packages/sample-kit/   # 모든 샘플 공통의 최소 틀(브랜드 없음)
├── sites/
│   ├── landing-01/        # 셈틈 수학학원(가상) 랜딩
│   └── company-01/        # 도람정밀(가상) 기업 홈페이지
├── scripts/               # 조립 · 정적 검사 · 미리보기 · 출고 gate · README 캡처
├── tests/                 # 사이트별 Playwright smoke
├── release/               # QA를 받은 배포본 파일 목록(출고 기준)
└── docs/                  # 개발 안내, README 화면
```

배포는 `main`의 승인된 commit을 수동 워크플로로 GitHub Pages에 올립니다. 빌드 결과가 QA를 받은 배포본과 파일 하나라도 다르면 배포하지 않습니다([출고 기준](release/README.md)).

## 로드맵

| 항목 | 상태 |
| --- | --- |
| 공통 틀 `sample-kit` (noindex head·샘플 띠·보내지 않는 폼) | ✅ 완료 |
| `landing-01` 셈틈 수학학원(가상) 랜딩 | ✅ 공개 |
| `company-01` 도람정밀(가상) 기업 홈페이지 | ✅ 공개 |
| QA 배포본 출고 gate + 수동 Pages 배포 | ✅ 완료 |
| 다음 샘플 | 정해지는 대로 추가 |

새 샘플을 추가하는 순서는 [개발 안내 › 새 샘플 추가](docs/development.md#새-샘플-추가company-01을-이-순서로-추가함)에 있습니다.

## 문서

| 문서 | 내용 |
| --- | --- |
| [개발 안내](docs/development.md) | 고정 버전, 명령, 저장소 구조, 새 샘플 추가 절차, 지키는 것, README 캡처 |
| [출고 기준](release/README.md) | QA 배포본 manifest, 배포 워크플로, 사이트를 바꿀 때 순서 |
| [landing-01 안내](sites/landing-01/README.md) · [운영 안내](sites/landing-01/docs/operations.md) | 파일 구성, 시안에서 바꾼 곳 |
| [company-01 안내](sites/company-01/README.md) · [운영 안내](sites/company-01/docs/operations.md) | URL 10개, 구조, 글꼴 |

## 라이선스

이 저장소의 라이선스는 **아직 정하지 않았습니다.** 함께 들어 있는 글꼴·아이콘은 각자의 라이선스를 따릅니다(Pretendard·IBM Plex Mono: SIL OFL 1.1, Lucide: ISC). 원문은 [`sites/landing-01/docs/licenses`](sites/landing-01/docs/licenses)·[`sites/company-01/docs/licenses`](sites/company-01/docs/licenses)에 있습니다.

<div align="center">
<sub>Made by <a href="https://github.com/InnQue-KR">InnQue</a></sub>
</div>
