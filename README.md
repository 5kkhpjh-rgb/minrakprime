# 민락프라임 수능·내신 영어전문학원 — 홈페이지 사용 설명서

이 폴더 하나가 학원 홈페이지 전체입니다. 서버나 프로그램 설치 없이 **파일만 그대로 올리면** 누구에게도 간섭받지 않는 학원 소유의 홈페이지가 됩니다.

```
minrakprime-website/
├── index.html      ← 홈페이지 뼈대 (보통 고칠 일 없음)
├── styles.css      ← 색·글자 크기·여백 디자인 (보통 고칠 일 없음)
├── data.js         ← ★ 글·공지·전화번호·링크를 고치는 곳 (여기만 고치면 됩니다)
├── app.js          ← 화면 동작 (보통 고칠 일 없음)
├── favicon.svg     ← 브라우저 탭에 보이는 작은 아이콘
├── images/
│   ├── flyer-high.png     ← 고등부 전단지
│   ├── flyer-middle.png   ← 중등부 전단지
│   ├── promo-poster.jpg   ← 홍보 영상 대표 이미지(포스터)
│   ├── reading-loop-poster.jpg    ← 독해 철학 분위기 영상 대표 이미지
│   ├── grammar-10-poster.jpg      ← 학습방 어법 10문제 영상 대표 이미지
│   ├── banner-curriculum.jpg      ← 과정 안내 가로형 배너
│   └── banner-study.jpg           ← 학습방 가로형 배너
├── assets/video/
│   ├── minrakprime-promo-9x16.mp4           ← 홍보 영상(세로 9:16 · 42초 · 소리 있음)
│   ├── minrakprime-reading-loop-16x9.mp4     ← 독해 철학 분위기 영상(가로 16:9 · 7초 · 무음)
│   └── minrakprime-grammar-10.mp4             ← 학습방 어법 핵심 10문제 판서 풀이 영상(가로 16:9 · 146초 · 무음)
└── preview/        ← 미리보기 스크린샷
```

---

## 1. 문구·공지 고치는 법 (data.js 하나만!)

`data.js`를 메모장(또는 VS Code 같은 무료 편집기)으로 열고, **따옴표 `" "` 안의 글자만** 바꾼 뒤 저장하세요.

| 바꾸고 싶은 것 | data.js 에서 찾을 곳 |
|---|---|
| 전화번호 | `academy` → `phone` (한 곳만 고치면 상단·히어로·하단 바·푸터에 모두 반영) |
| 주소 | `academy` → `address` (주소 복사 버튼에도 그대로 복사됨) |
| 맨 위 큰 문구 | `hero` → `titleLine1`, `titleAccent`, `titleLine2`, `description` |
| 학습 컨셉 + 운영 안내 5장 | `features` → `items` (학습 컨셉 3축 카드 + 밀착 관리·레벨테스트 카드) |
| 과정 안내(고등부·중등부) | `programs` → `items` |
| 상단 메뉴 6개 | `nav` → `links` (명예의 전당 / 초등 4·5·6 / 중등부 / 고등부 / 최신 소식 / 학습방) |
| 입시자료 | `notices` → `items` (맨 위에 쓴 것이 화면 맨 위에 나옵니다. 카드 클릭 → 읽기 모달) |
| 자료실(초·중·고 학습자료) | `study` → `items` (`group`·`grade` 로 학부·학년 분류, 카드 클릭 → 읽기 모달) |
| 공식 채널 링크 5종 | `channels` → `items` → 각 `url` |
| 상담 안내 문구 | `location` → `consultLines` |
| 맨 아래 저작권 문구 | `footer` → `copyright` |

### 입시자료 한 건 올리는 법 (카드 클릭 → 읽기 모달)

`notices` → `items` 안에서 **맨 위에** 아래 한 덩어리를 복사해 넣고 글만 바꾸면 됩니다.

```js
{
  id: "admission-2027-susi",        // 다른 글과 겹치지 않는 영문 이름
  date: "2026.12.30",
  category: "대입",                  // 카드 배지 (대입 / 내신 / 고입 / 상담 등)
  title: "2027 수시 원서접수 일정",
  summary: "카드에 보이는 2줄 핵심 요약입니다.",
  content: [
    { t: "p", text: "첫 문단 글입니다." },
    { t: "h", text: "소제목" },
    { t: "list", items: ["글머리 항목 1", "글머리 항목 2"] },
    { t: "check", items: ["체크리스트 항목 1", "체크리스트 항목 2"] },
    { t: "table", head: ["구분", "내용"], rows: [["첫째 칸", "둘째 칸"]] },
    { t: "note", text: "연한 박스에 들어가는 참고·출처 문구" },
  ],
  link: { label: "자세히 보기", url: "https://naver.me/GSDiaLyQ" }, // 없으면 버튼 안 나옴
},
```

### 자료실(초·중·고) 자료 한 건 올리는 법

`study` → `items` 안에 한 덩어리를 복사해 넣고 `group` 과 `grade` 만 바꾸면 해당 학부·학년 탭에 자동으로 들어갑니다.

```js
{
  id: "mid-vocab-week1",
  group: "middle",          // elementary(초등부) / middle(중등부) / high(고등부)
  grade: "중2",             // 초4·초5·초6 / 중1·중2·중3 / 고1·고2·고3
  tag: "어휘",              // 카드 위 작은 주제 표시
  title: "중2 필수 어휘 주간 1",
  summary: "카드에 보이는 2줄 핵심 요약입니다.",
  content: [ /* 입시자료와 같은 5가지 블록(h·p·list·check·table·note) */ ],
},
```

- 위쪽 탭(`전체` / `초등부` / `중등부` / `고등부`)과 학부를 고르면 나타나는 학년 탭(`전체` / `초등 4학년` … / `고등 3학년`)은 `study.groups` · `study.grades` · `study.gradeOrder` 에서 모양이 정해집니다.
- 하단 "공식 카페" 버튼 주소는 `study` → `cafeCta` → `url` 에서 고칩니다.
- 상단 메뉴 `초등 4·5·6` 은 누르면 자료실로 이동하며 초등부 탭을 자동으로 켭니다 (`nav` → `links` → `filter: "elementary"`).
- 상단 메뉴 `중등부` · `고등부` 는 과정 안내(`#program`)의 해당 카드로 스크롤합니다 (`href: "#program-middle"` · `"#program-high"` — 카드 id 를 그대로 가리킵니다). 도착한 카드는 골드 테두리로 강조되고, 지금 보고 있는 메뉴는 골드색으로 표시됩니다.
- **주의 1:** 줄 끝 쉼표(`,`)를 빼먹으면 그 아래 내용이 안 보입니다. 저장 후 새로고침(F5)해서 확인하세요.
- **주의 2:** 수강료, 정확한 수업 시간표, 강사 실명, 합격자·성적 숫자처럼 **확인되지 않은 것은 지어내지 말고** "상담으로 안내드립니다" 같은 문구로 남겨 두세요.
- **주의 3:** 입시 일정·제도처럼 바뀔 수 있는 내용은 기준일과 출처를 `note` 블록에 함께 적어 주세요.

### 홍보 영상 바꾸는 법

홍보 영상은 홈페이지 두 곳에 들어 있습니다.

- **맨 위 배너**(첫 화면 위쪽) — 누르면 팝업이 열리며 **소리를 켠 채로** 재생됩니다.
- **명예의 전당**(합격 대학·학과 보드 옆, 모바일은 보드 아래) — **소리 없이 자동으로** 반복 재생됩니다.

영상을 새로 바꾸면 `assets/video/minrakprime-promo-9x16.mp4` 파일을 같은 이름으로 덮어쓰면 끝입니다(세로 9:16 권장). 대표 이미지(포스터)는 `images/promo-poster.jpg` 를 바꾸면 되고, 영상 첫 화면이 아니라 영상 속 한 장면을 쓰면 됩니다. 영상은 커서(대략 20MB 이하) 홈페이지가 무거워지지 않게 해 주세요.

### 가로형 배너·분위기 영상 바꾸는 법

- **민락프라임을 선택하는 이유(학원 철학)** 맨 위 — 무음 분위기 영상 `assets/video/minrakprime-reading-loop-16x9.mp4` (가로 16:9 · 7초 · 소리 없음). 화면에 25% 들어올 때만 재생되고, 모션 최소화 설정에서는 포스터만 보입니다. 포스터는 `images/reading-loop-poster.jpg`.
- **과정 안내(커리큘럼)** 맨 위 — 가로형 배너 `images/banner-curriculum.jpg` (16:9 · 1280×720).
- **학습방(자료실)** 맨 위 — 가로형 배너 `images/banner-study.jpg` (16:9 · 1280×720). 그 바로 아래, 필터 탭 위에는 **어법 핵심 10문제 판서 풀이 영상** `assets/video/minrakprime-grammar-10.mp4` (가로 16:9 · 146초)가 `preload="none"` 으로 놓여 있어 재생 버튼을 누를 때만 내려받습니다. 포스터는 `images/grammar-10-poster.jpg`, 영상 옆의 `어법 6탄 보기`·`어법 8탄 도치 보기` 버튼은 해당 학습방 글 모달을 엽니다.

세 배너의 한글 문구는 이미지가 아니라 `index.html` 안의 `section-banner-copy` 에 있습니다. 문구를 고치려면 해당 부분의 글자만 바꾸면 되고, 이미지를 바꿀 때는 같은 이름으로 덮어쓰면 됩니다(이미지 안에는 글자를 넣지 않습니다).

### 전단지 사진 바꾸는 법

새 전단지 이미지를 `images/` 폴더에 같은 이름(`flyer-high.png`, `flyer-middle.png`)으로 덮어쓰면 끝입니다. 다른 이름으로 넣었다면 `programs` → `items` → `flyer` → `src` 의 파일 이름을 고치세요.

### 글을 고친 뒤 확인하는 법

`index.html`을 더블클릭해 브라우저에서 열고, 고친 부분이 보이는지 확인하면 됩니다. (인터넷에 올리기 전에 미리 보는 것도 그냥 이렇게 하면 됩니다.)

---

## 2. 무료로 인터넷에 올리기 (3단계)

둘 중 편한 방법 하나만 하면 됩니다. **도메인은 없어도 무료 주소가 나오고**, 원하면 학원 도메인(예: `minrakprime.com`)을 나중에 연결할 수 있습니다.

### 방법 A. Cloudflare Pages (가장 간단, GitHub 가입 불필요)

1. **가입:** <https://dash.cloudflare.com/sign-up> 에서 이메일로 무료 가입합니다.
2. **올리기:** 왼쪽 메뉴 **Workers & Pages → Create → Pages → Upload assets** 에서 프로젝트 이름을 `minrakprime` 으로 넣고, 이 폴더(`minrakprime-website`) 안의 파일 전체를 끌어다 놓은 뒤 **Deploy site** 를 누릅니다.
3. **주소 확인:** 몇 초 뒤 `https://minrakprime.pages.dev` 같은 무료 주소가 만들어집니다. 이 주소를 학원 소개·플레이스·인스타 등에 넣으세요.
   - 문구를 고친 뒤에는 같은 화면에서 새 파일을 다시 끌어다 놓으면 바로 반영됩니다.
   - 내 도메인 연결: Cloudflare **Websites** 메뉴에서 도메인을 추가한 뒤, Pages 프로젝트 → **Custom domains → Set up a domain** 에서 도메인을 넣습니다.

### 방법 B. GitHub Pages

1. **가입·저장소 만들기:** <https://github.com> 무료 가입 후 **New repository** → 이름 `minrakprime-website`, **Public** 선택 → Create.
2. **파일 올리기:** 저장소 화면에서 **Add file → Upload files** 로 이 폴더 안의 파일 전체를 올리고 **Commit changes** 를 누릅니다. (폴더째 끌어다 놓으면 `images` 폴더도 함께 올라갑니다.)
3. **홈페이지 켜기:** 저장소 **Settings → Pages** 에서 Source 를 **Deploy from a branch**, Branch 를 **main / (root)** 로 고르고 Save. 1~2분 뒤 `https://깃허브아이디.github.io/minrakprime-website/` 주소가 열립니다.
   - 내 도메인 연결: 같은 **Settings → Pages → Custom domain** 에 도메인을 넣고, 도메인 업체에서 안내하는 CNAME 주소를 등록합니다.

### 꼭 알아 둘 점

- 이 홈페이지는 **순수 HTML/CSS/JS 파일**이라 로그인·계정·데이터베이스가 없습니다. 파일을 올리는 그 계정만 관리하면 되고, 다른 사람이 내용을 바꿀 수 없습니다.
- 수정은 언제나 내 컴퓨터(또는 이 작업공간)의 `data.js`를 고쳐서 다시 올리는 방식입니다.
- `index.html` 맨 위의 `<title>`·`<meta name="description">` 은 검색 화면에 보이는 소개글이니, 학원 이름이 바뀔 때만 함께 고치면 됩니다.

---

## 3. 디자인 색·글자를 바꾸고 싶다면 (선택)

`styles.css` 맨 위 `:root` 에 브랜드 색이 모여 있습니다.

```css
--navy: #0F1D36;   /* 딥 네이비 */
--gold: #D4A843;   /* 골드 */
--ivory: #FAF8F3;  /* 아이보리 배경 */
```

- 밝은 배경 위의 골드 글자는 `--gold-ink: #7A5A12` 를 씁니다(글자가 잘 보이도록 진한 골드). 색을 바꾸면 밝은 배경 글자 대비가 4.5:1 이상 되는지 꼭 확인하세요.
- 글꼴은 `'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif` 순서로 쓰며, 컴퓨터에 Pretendard가 없으면 자동으로 비슷한 한글 글꼴로 보입니다. Pretendard를 항상 똑같이 보여 주고 싶다면 <https://cactus.tistory.com/306> 안내대로 웹폰트 파일을 받아 `styles.css` 맨 위에 `@font-face` 로 추가하면 됩니다.
