/* =========================================================================
   민락프라임 수능·내신 영어전문학원 — 홈페이지 내용 파일 (data.js)
   -------------------------------------------------------------------------
   ★ 이 파일 하나만 고치면 홈페이지의 글·공지·전화번호·링크가 바뀝니다.

   [고치는 방법 — 3가지만 지키세요]
   1. 따옴표(" ") 안의 글자만 고치세요.
   2. 줄 끝의 쉼표(,)와 중괄호({ })는 지우지 마세요.
      (쉼표 하나가 빠지면 그 아래 내용이 화면에 안 나올 수 있습니다.)
   3. 저장한 뒤 홈페이지를 새로고침(F5)하면 바로 반영됩니다.

   [표시가 바뀌는 곳]
   · 전화번호는 아래 academy.phone 한 곳만 고치면 상단 버튼·히어로·오시는 길·
     모바일 하단 바·푸터에 모두 자동으로 반영됩니다.
   · 확정되지 않은 수강료, 세부 시간표, 강사 실명, 합격자·성적 수치는
     지어내지 말고 상담 안내 문구로 남겨 두세요.
   · '입시자료'(notices)와 '자료실'(study)의 각 글은 카드에 요약(summary)이
     보이고, 카드를 클릭하면 content 안의 내용이 읽기 모달(팝업)로 열립니다.
   ========================================================================= */

window.SITE_DATA = {
  /* ─────────────────────────────────────────────────────────────
     1. 학원 기본 정보
     ───────────────────────────────────────────────────────────── */
  academy: {
    name: "민락프라임 수능·내신 영어전문학원", // 학원 전체 이름 (푸터·검색 설명에 사용)
    shortName: "민락프라임",                    // 상단 메뉴·로고에 쓰는 짧은 이름
    subName: "수능·내신 영어전문학원",          // 로고 아래 작은 줄
    englishMark: "MINRAK PRIME",               // 로고 영문 표기
    since: "MINRAK PRIME",                      // 히어로 작은 영문 표기
    phone: "031-876-8858",                      // ★ 전화번호 (여기만 고치면 전체 반영, 전화 걸기 자동 연결)
    address: "경기도 의정부시 민락동 오목로225번길 140 성산타워 501호", // ★ 전체 주소 (주소 복사 버튼에 사용)
    addressShort: "의정부시 민락동 오목로225번길 140 성산타워 501호",   // 화면에 짧게 보여 줄 주소
  },

  /* ─────────────────────────────────────────────────────────────
     2. 상단 고정 메뉴
     · href 는 아래 섹션 id 와 연결됩니다. (#results, #program, #notices, #study, #channels, #location)
     · 메뉴 이름이나 순서를 바꾸고 싶으면 links 안의 항목을 고치거나 옮기세요.
     ───────────────────────────────────────────────────────────── */
  nav: {
    links: [
      { label: "합격실적", href: "#results" },                     // 년도별 합격 명단 + 합격증 갤러리
      { label: "초등부", href: "#study", filter: "elementary" }, // 자료실로 이동 + 초등부 탭 자동 선택
      { label: "중·고등부", href: "#program" },                  // 과정 안내(고등부·중등부)로 이동
      { label: "입시자료", href: "#notices" },
      { label: "자료실", href: "#study" },
    ],
    // 모바일 햄버거 메뉴 맨 아래에만 추가로 보이는 링크 (PC 메뉴에는 나오지 않음)
    mobileExtraLinks: [
      { label: "오시는 길", href: "#location" },
    ],
    callLabel: "전화상담", // 오른쪽 끝 전화 버튼 글자 (뒤에 전화번호가 붙습니다)
  },

  /* ─────────────────────────────────────────────────────────────
     3. 히어로 (맨 위 첫 화면)
     · primaryCta  : 골드색 큰 버튼 (무료 레벨테스트 신청 → 네이버 플레이스 쿠폰)
     · secondaryCta: 테두리 버튼 (href 를 비워 두면 자동으로 전화 걸기로 연결됩니다)
     ───────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: "의정부 민락동 · 오랜 지도 경력",
    titleLine1: "민락프라임",
    titleAccent: "수능·내신 영어", // 골드색으로 강조되는 부분
    titleLine2: "전문학원",
    description:
      "민락동에서 오랜 지도 경력을 쌓아 온 수능·내신 영어전문학원입니다. 정원 64명의 밀착 관리로 학교 내신과 수능을 함께 준비하고, 수능 고득점을 매년 배출하고 있습니다. 충분히 읽고 정확하게 해석하는 연습을 기본으로, 단순 암기보다 이해를 바탕으로 한 독해 중심 수업을 합니다. 무료 레벨테스트와 학습진단으로 우리 아이에게 맞는 시작점을 찾아보세요.",
    primaryCta: {
      label: "무료 레벨테스트 신청",
      href: "https://naver.me/GSDiaLyQ", // 네이버 플레이스 (무료 레벨테스트+학습진단 쿠폰)
    },
    secondaryCta: {
      label: "전화 상담",
      href: "", // 비워 두면 위 academy.phone 으로 전화 연결
    },
    stats: [
      { value: "민락동", unit: "오랜 지도 경력", label: "지역과 함께해 온 영어전문학원" },
      { value: "수능", unit: "고득점 매년 배출", label: "내신과 수능을 함께 준비" },
      { value: "64", unit: "명 정원", label: "학생 한 명 한 명 밀착 관리" },
    ],
    // 오른쪽 소개 카드 (히어로 오른편에 놓이는 카드)
    profileCard: {
      title: "민락프라임",
      subtitle: "수능·내신 영어전문학원",
      rows: [
        { label: "지도 경력", value: "민락동 오랜 지도 경력" },
        { label: "성과", value: "수능 고득점 매년 배출" },
        { label: "정원", value: "64명" },
        { label: "대상", value: "중등·고등" },
        { label: "과목", value: "영어 (중등·고등)" },
      ],
      footNote: "경기도 의정부시 민락동 오목로225번길 140 성산타워 501호",
    },
  },

  /* ─────────────────────────────────────────────────────────────
     3-2. 명예의 전당 · 합격 실적 (년도별 명단 보드 + 합격증 갤러리)
     -------------------------------------------------------------------------
     · board  : 년도별 합격 대학·학과 명단 (최신순). 통지서·축하카드 쌍은 1건으로 합쳐
                유니크 33건이며, 학생 실명·학교·생년월일·수험번호는 넣지 않습니다.
     · items  : 가림 처리된 합격증 원본 이미지 39장 (합격통지서 33 + 축하카드 6)
     · type   : "notice" = 합격통지서 / "card" = 축하카드
     · note   : 원본에 모집단위가 비어 있어 카드 기준 학과명을 함께 적는 경우의 안내
     ───────────────────────────────────────────────────────────── */
  results: {
    eyebrow: "HONOR ROLL",
    title: "명예의 전당 · 합격 실적",
    subtitle: "민락프라임과 함께한 학생들이 2019학년도부터 2025학년도까지 만들어 온 합격 실적입니다. 대학과 학과만 간추린 명단과 실제 합격증 39장을 함께 모았습니다.",
    // 합격 실적 상단의 2열 포인트 카드 (어거스틴 님 핵심 문구)
    phrases: [
      { tag: "내신", title: "자료와 성의만 있으면 고득점 가능", body: "내신은 자료와 성의만 있으면 고득점이 가능합니다." },
      { tag: "수능", title: "수능 6개월이면 5등급 → 3등급 이상", body: "수능은 6개월만 해도 5등급에서 3등급 이상까지 가능합니다." },
    ],
    boardTitle: "년도별 합격 대학 · 학과",
    boardNote: "최신순 · 2019~2025학년도 · 총 33건",
    boardCountSuffix: "건",
    board: [
      {
        year: 2025,
        items: [
          { university: "고려대학교", department: "보건과학대학 보건정책관리학부", admissionType: "2025학년도 수시모집" },
          { university: "숙명여자대학교", department: "테솔(TESL)전공", admissionType: "2025학년도 수시모집 숙명인재(면접형)전형" },
          { university: "성신여자대학교", department: "공과대학 AI융합학부", admissionType: "2025학년도 수시모집 지역균형전형" },
          { university: "동국대학교", department: "첨단융합대학 컴퓨터AI학부", admissionType: "2025학년도 수시모집 학생부종합(Do Dream-소프트웨어)" },
          { university: "세종대학교", department: "지능정보융합학과", admissionType: "2025학년도 수시모집 지역균형전형" },
          { university: "세종대학교", department: "자유전공학부", admissionType: "2025학년도 수시모집 지역균형전형" },
          { university: "광운대학교", department: "소프트웨어학부", admissionType: "2025학년도 수시모집 학생부종합(광운참빛인재전형Ⅱ-서류형)" },
          { university: "국민대학교", department: "경영대학 AI빅데이터융합경영학과[자연]", admissionType: "2025학년도 교과성적우수자전형" },
          { university: "서강대학교", department: "인문학부", admissionType: "2025학년도 수시모집" },
          { university: "중앙대학교", department: "사회과학대학 공공인재학부", admissionType: "2025학년도 수시모집" }
        ],
      },
      {
        year: 2024,
        items: [
          { university: "한양대학교", department: "관광학부", admissionType: "2024학년도 수시 학생부교과(지역균형발전)전형" },
          { university: "고려대학교", department: "문과대학 사회학과", admissionType: "2024학년도 수시 학교추천전형" },
          { university: "고려대학교", department: "스마트보안학부", admissionType: "2024학년도 일반전형" },
          { university: "국민대학교", department: "창의공과대학 신소재공학부 전자화학재료전공", admissionType: "2024학년도 학교생활우수자전형" }
        ],
      },
      {
        year: 2023,
        items: [
          { university: "한국외대", department: "터키·아제르바이잔어과", admissionType: "2023학년도 수시 학교장추천전형" },
          { university: "서강대학교", department: "중국문화학과", admissionType: "2023학년도 수시 학생부교과(고교장추천)" },
          { university: "중앙대학교", department: "인문대학 유럽문화학부 독일어문학", admissionType: "2023학년도 논술전형" }
        ],
      },
      {
        year: 2022,
        items: [
          { university: "서강대학교", department: "전자공학", admissionType: "2022학년도 수시 학생부교과(고교장추천)" },
          { university: "성균관대학교", department: "전자전기공학부", admissionType: "2022학년도 수시모집" },
          { university: "고려대학교", department: "전기전자공학부", admissionType: "2022학년도 수시 학교추천전형" },
          { university: "연세대학교", department: "기계공학부", admissionType: "2022학년도 수시 학생부교과전형(추천형)" },
          { university: "포항공과대학교(POSTECH)", department: "학사과정(모집단위 미기재)", admissionType: "2022학년도 수시모집" },
          { university: "한양대학교", department: "기계공학부", admissionType: "2022학년도 수시 학생부교과(지역균형발전)전형" },
          { university: "동국대학교", department: "사회복지학과", admissionType: "2022학년도 수시모집" }
        ],
      },
      {
        year: 2021,
        items: [
          { university: "한양대학교", department: "정치외교학과", admissionType: "2021학년도 수시 학생부교과전형" },
          { university: "성균관대학교", department: "사회과학계열", admissionType: "2021학년도 수시모집" },
          { university: "경희대학교", department: "정치외교학과", admissionType: "2021학년도 수시모집 학생부종합(고교연계전형)" },
          { university: "한국항공대학교", department: "항공운항학과", admissionType: "2021학년도 수시모집" },
          { university: "한서대학교", department: "항공운항학과", admissionType: "2021학년도 신입생 모집전형" }
        ],
      },
      {
        year: 2020,
        items: [
          { university: "고려대학교", department: "자유전공학부", admissionType: "2020학년도 수시 학교추천전형" },
          { university: "한양대학교", department: "정책학과", admissionType: "2020학년도 학생부종합(일반)전형" },
          { university: "강원대학교", department: "의생명융합학부", admissionType: "2020학년도 수시모집 미래인재" }
        ],
      },
      {
        year: 2019,
        items: [
          { university: "포항공과대학교(POSTECH)", department: "단일계열·학사과정", admissionType: "2019학년도 수시모집" }
        ],
      }
    ],
    galleryTitle: "합격증 갤러리",
    gallerySubtitle: "실제 합격 통지서와 축하 카드 39장입니다. 년도와 유형을 골라 보시고, 사진을 누르면 크게 보실 수 있습니다.",
    note: "개인정보 보호를 위해 학생 성명·생년월일·수험번호는 가림 처리했습니다.",
    filterAllLabel: "전체",
    typeAllLabel: "전체",
    typeLabels: { notice: "합격통지서", card: "축하카드" },
    emptyText: "선택하신 조건의 합격증이 없습니다.",
    items: [
      { id: 1, src: "images/results/01_postech_2019.jpg", year: 2019, university: "포항공과대학교(POSTECH)", department: "단일계열·학사과정", admissionType: "2019학년도 수시모집", type: "notice", w: 720, h: 960 },
      { id: 2, src: "images/results/02_korea-univ_2020.jpg", year: 2020, university: "고려대학교", department: "자유전공학부", admissionType: "2020학년도 수시 학교추천전형", type: "notice", w: 384, h: 600 },
      { id: 3, src: "images/results/03_hanyang-univ_2020.jpg", year: 2020, university: "한양대학교", department: "정책학과", admissionType: "2020학년도 학생부종합(일반)전형", type: "notice", w: 445, h: 632 },
      { id: 4, src: "images/results/04_kangwon-univ_2020.jpg", year: 2020, university: "강원대학교", department: "의생명융합학부", admissionType: "2020학년도 수시모집 미래인재", type: "notice", w: 720, h: 960 },
      { id: 5, src: "images/results/05_hanyang-univ_2021.jpg", year: 2021, university: "한양대학교", department: "정치외교학과", admissionType: "2021학년도 수시 학생부교과전형", type: "notice", w: 540, h: 960 },
      { id: 6, src: "images/results/06_sungkyunkwan-univ_2021.jpg", year: 2021, university: "성균관대학교", department: "사회과학계열", admissionType: "2021학년도 수시모집", type: "notice", w: 729, h: 1024 },
      { id: 7, src: "images/results/07_kyunghee-univ_2021.jpg", year: 2021, university: "경희대학교", department: "정치외교학과", admissionType: "2021학년도 수시모집 학생부종합(고교연계전형)", type: "notice", w: 772, h: 1023 },
      { id: 8, src: "images/results/08_korea-aerospace-univ_2021.jpg", year: 2021, university: "한국항공대학교", department: "항공운항학과", admissionType: "2021학년도 수시모집", type: "notice", w: 678, h: 960 },
      { id: 9, src: "images/results/09_hanseo-univ_2021.jpg", year: 2021, university: "한서대학교", department: "항공운항학과", admissionType: "2021학년도 신입생 모집전형", type: "notice", w: 675, h: 960 },
      { id: 10, src: "images/results/10_sogang-univ_2022.jpg", year: 2022, university: "서강대학교", department: "전자공학", admissionType: "2022학년도 수시 학생부교과(고교장추천)", type: "notice", w: 793, h: 1136 },
      { id: 11, src: "images/results/11_sungkyunkwan-univ_2022.jpg", year: 2022, university: "성균관대학교", department: "전자전기공학부", admissionType: "2022학년도 수시모집", type: "notice", w: 934, h: 1321 },
      { id: 12, src: "images/results/12_korea-univ_2022.jpg", year: 2022, university: "고려대학교", department: "전기전자공학부", admissionType: "2022학년도 수시 학교추천전형", type: "notice", w: 854, h: 1232 },
      { id: 13, src: "images/results/13_yonsei-univ_2022.jpg", year: 2022, university: "연세대학교", department: "기계공학부", admissionType: "2022학년도 수시 학생부교과전형(추천형)", type: "notice", w: 941, h: 1440 },
      { id: 14, src: "images/results/14_postech_2022.jpg", year: 2022, university: "포항공과대학교(POSTECH)", department: "학사과정(모집단위 미기재)", admissionType: "2022학년도 수시모집", type: "notice", w: 878, h: 1440 },
      { id: 15, src: "images/results/15_hanyang-univ_2022.jpg", year: 2022, university: "한양대학교", department: "기계공학부", admissionType: "2022학년도 수시 학생부교과(지역균형발전)전형", type: "notice", w: 701, h: 1440 },
      { id: 16, src: "images/results/16_dongguk-univ_2022.jpg", year: 2022, university: "동국대학교", department: "사회복지학과", admissionType: "2022학년도 수시모집", type: "notice", w: 723, h: 1024 },
      { id: 17, src: "images/results/17_hufs_2023.jpg", year: 2023, university: "한국외대", department: "터키·아제르바이잔어과", admissionType: "2023학년도 수시 학교장추천전형", type: "notice", w: 913, h: 1321 },
      { id: 18, src: "images/results/18_sogang-univ_2023.jpg", year: 2023, university: "서강대학교", department: "중국문화학과", admissionType: "2023학년도 수시 학생부교과(고교장추천)", type: "notice", w: 818, h: 1214 },
      { id: 19, src: "images/results/19_chung-ang-univ_2023.jpg", year: 2023, university: "중앙대학교", department: "인문대학 유럽문화학부 독일어문학", admissionType: "2023학년도 논술전형", type: "notice", w: 1000, h: 1249 },
      { id: 20, src: "images/results/20_hanyang-univ_2024.jpg", year: 2024, university: "한양대학교", department: "관광학부", admissionType: "2024학년도 수시 학생부교과(지역균형발전)전형", type: "notice", w: 1000, h: 1369 },
      { id: 21, src: "images/results/21_korea-univ_2024_sociology.jpg", year: 2024, university: "고려대학교", department: "문과대학 사회학과", admissionType: "2024학년도 수시 학교추천전형", type: "notice", w: 1000, h: 1333 },
      { id: 22, src: "images/results/22_korea-univ_2024_smart-security.jpg", year: 2024, university: "고려대학교", department: "스마트보안학부", admissionType: "2024학년도 일반전형", type: "notice", w: 791, h: 1024 },
      { id: 23, src: "images/results/23_kookmin-univ_2024.jpg", year: 2024, university: "국민대학교", department: "창의공과대학 신소재공학부 전자화학재료전공", admissionType: "2024학년도 학교생활우수자전형", type: "notice", w: 740, h: 1029 },
      { id: 24, src: "images/results/24_korea-univ_2025_health-policy_notice.jpg", year: 2025, university: "고려대학교", department: "보건과학대학 보건정책관리학부", admissionType: "2025학년도 수시모집", type: "notice", w: 1000, h: 1000 },
      { id: 25, src: "images/results/25_korea-univ_2025_health-policy_card.jpg", year: 2025, university: "고려대학교", department: "보건과학대학 보건정책관리학부", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 26, src: "images/results/26_sookmyung-univ_2025_notice.jpg", year: 2025, university: "숙명여자대학교", department: "테솔(TESL)전공", admissionType: "2025학년도 수시모집 숙명인재(면접형)전형", type: "notice", w: 1000, h: 1000 },
      { id: 27, src: "images/results/27_sookmyung-univ_2025_card.jpg", year: 2025, university: "숙명여자대학교", department: "테솔(TESL)전공", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 28, src: "images/results/28_sungshin-univ_2025_notice.jpg", year: 2025, university: "성신여자대학교", department: "공과대학 AI융합학부", admissionType: "2025학년도 수시모집 지역균형전형", type: "notice", w: 1000, h: 1000, note: "통지서 원본 모집단위 공란 · 축하카드 기준 학과명" },
      { id: 29, src: "images/results/29_sungshin-univ_2025_card.jpg", year: 2025, university: "성신여자대학교", department: "공과대학 AI융합학부", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 30, src: "images/results/30_dongguk-univ_2025_notice.jpg", year: 2025, university: "동국대학교", department: "첨단융합대학 컴퓨터AI학부", admissionType: "2025학년도 수시모집 학생부종합(Do Dream-소프트웨어)", type: "notice", w: 1000, h: 1415 },
      { id: 31, src: "images/results/31_dongguk-univ_2025_card.jpg", year: 2025, university: "동국대학교", department: "첨단융합대학 컴퓨터AI학부", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 32, src: "images/results/32_sejong-univ_2025_intelligence_notice.jpg", year: 2025, university: "세종대학교", department: "지능정보융합학과", admissionType: "2025학년도 수시모집 지역균형전형", type: "notice", w: 1000, h: 1417, note: "통지서 원본 모집단위 공란 · 축하카드 기준 학과명" },
      { id: 33, src: "images/results/33_sejong-univ_2025_intelligence_card.jpg", year: 2025, university: "세종대학교", department: "지능정보융합학과", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 34, src: "images/results/34_sejong-univ_2025_free-major_notice.jpg", year: 2025, university: "세종대학교", department: "자유전공학부", admissionType: "2025학년도 수시모집 지역균형전형", type: "notice", w: 1000, h: 1415 },
      { id: 35, src: "images/results/35_kwangwoon-univ_2025_notice.jpg", year: 2025, university: "광운대학교", department: "소프트웨어학부", admissionType: "2025학년도 수시모집 학생부종합(광운참빛인재전형Ⅱ-서류형)", type: "notice", w: 1000, h: 1415 },
      { id: 36, src: "images/results/36_kwangwoon-univ_2025_card.jpg", year: 2025, university: "광운대학교", department: "소프트웨어학부", admissionType: "2025학년도 수시모집", type: "card", w: 1000, h: 1000 },
      { id: 37, src: "images/results/37_kookmin-univ_2025_notice.jpg", year: 2025, university: "국민대학교", department: "경영대학 AI빅데이터융합경영학과[자연]", admissionType: "2025학년도 교과성적우수자전형", type: "notice", w: 978, h: 1376 },
      { id: 38, src: "images/results/38_sogang-univ_2025_notice.jpg", year: 2025, university: "서강대학교", department: "인문학부", admissionType: "2025학년도 수시모집", type: "notice", w: 1000, h: 1419 },
      { id: 39, src: "images/results/39_chung-ang-univ_2025_notice.jpg", year: 2025, university: "중앙대학교", department: "사회과학대학 공공인재학부", admissionType: "2025학년도 수시모집", type: "notice", w: 1000, h: 1424 }
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     4. 핵심 특징 카드 (4장)
     · icon 에는 아래 영문 이름 중 하나를 넣으세요:
       history, users, book, check, pin, blog, cafe, play, camera, phone, copy
     ───────────────────────────────────────────────────────────── */
  features: {
    eyebrow: "WHY MINRAK PRIME",
    title: "민락프라임을 선택하는 이유",
    subtitle: "민락동에서 오랜 지도 경력으로 다져 온 읽고 해석하는 기본기 위에, 내신과 수능을 함께 준비합니다.",
    items: [
      {
        icon: "history",
        title: "민락동 오랜 지도 경력",
        body: "민락동에서 오랜 시간 지역의 중·고등 학생들을 지도해 왔습니다. 쌓아 온 경험으로 수능 고득점을 매년 배출하고 있습니다.",
      },
      {
        icon: "users",
        title: "정원 64명 · 밀착 관리",
        body: "정원 64명의 규모를 지키며, 학생 한 명 한 명의 학습 상태를 세심하게 살피는 밀착 관리를 지향합니다.",
      },
      {
        icon: "book",
        title: "읽고 해석하는 기본기 중심",
        body: "중등 내신과 기초부터 고등 내신·수능까지, 지문을 충분히 읽고 정확하게 해석하는 연습을 기본으로 합니다. 어휘와 어법도 따로 외우기보다 읽고 해석하는 가운데 자연스럽게 익히도록 지도합니다.",
      },
      {
        icon: "check",
        title: "무료 레벨테스트 + 학습진단",
        body: "현재 실력과 학습 습관을 먼저 진단합니다. 네이버 플레이스 쿠폰으로 무료 레벨테스트와 학습진단을 신청할 수 있습니다.",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     5. 과정 안내 (고등부 / 중등부) + 전단지 라이트박스
     · flyer.src 에는 images 폴더 안의 전단지 파일 경로를 적습니다.
     · points 는 카드 안에 체크 표시로 나오는 짧은 항목입니다.
     ───────────────────────────────────────────────────────────── */
  programs: {
    eyebrow: "PROGRAM",
    title: "과정 안내",
    subtitle: "학년과 목표에 맞춘 두 갈래 과정입니다. 세부 반 편성과 수업 시간표는 상담으로 안내드립니다.",
    flyerButtonLabel: "전단지 크게 보기",
    items: [
      {
        id: "high",
        badge: "고등부",
        title: "고등부 · 수능·내신",
        description:
          "학교 시험 내신과 수능을 함께 준비하는 고등부 과정입니다. 지문을 충분히 읽고 정확하게 해석하는 연습을 바탕으로 어휘와 어법을 익힙니다. 학년별 진도와 세부 시간표는 상담으로 안내드립니다.",
        points: ["내신 대비", "수능 준비", "1등급 목표"],
        flyer: {
          src: "images/flyer-high.png",
          alt: "민락프라임 영어학원 고등부 선행 안내 전단지 — 내신 대비, 수능 준비, 1등급 목표",
          caption: "고등부 전단지 — 내신 대비 · 수능 준비 · 1등급 목표",
        },
      },
      {
        id: "middle",
        badge: "중등부",
        title: "중등부 · 내신·기초",
        description:
          "학교별 내신과 고등 기초를 함께 다지는 중등부 과정입니다. 짧은 글부터 차근차근 읽고 해석하는 연습으로 어휘와 문장 구조를 익힙니다. 학년별 진도와 세부 시간표는 상담으로 안내드립니다.",
        points: ["학교별 내신 대비", "고등 기초 선행", "1:1 밀착 관리"],
        flyer: {
          src: "images/flyer-middle.png",
          alt: "민락프라임 영어전문학원 중등부 겨울방학 안내 전단지 — 학교별 내신 대비, 고등 기초 선행, 1:1 밀착 관리",
          caption: "중등부 전단지 — 학교별 내신 대비 · 고등 기초 선행 · 1:1 밀착 관리",
        },
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     6. 입시자료 (ADMISSIONS) — 카드 클릭 시 읽기 모달
     ─────────────────────────────────────────────────────────────
     · items 맨 위에 쓴 글이 화면에서 가장 위에 보입니다.
     · 한 건의 모양:
       {
         id: "영문-고유이름",       // 모달 연결용 (다른 글과 겹치지 않게)
         date: "2026.12.29",
         category: "대입",          // 카드 배지 글자 (대입 / 내신 / 고입 / 상담 등)
         title: "카드 제목",
         summary: "카드에 보이는 2줄 핵심 요약",
         content: [ 모달에 들어갈 내용 블록들 ],
         link: { label: "버튼 글자", url: "https://..." },  // 없으면 버튼 안 나옴
       }
     · content 블록 종류 (아래 5가지만 쓰면 됩니다):
       { t: "h",     text: "소제목" }
       { t: "p",     text: "문단 글" }
       { t: "list",  items: ["글머리 항목", "글머리 항목"] }
       { t: "check", items: ["체크리스트 항목", "체크리스트 항목"] }
       { t: "table", head: ["표 머리1", "표 머리2"], rows: [["칸1", "칸2"], ["칸3", "칸4"]] }
       { t: "note",  text: "연한 박스에 들어가는 참고·출처 문구" }
     · 정확히 확인된 사실만 쓰고, 바뀔 수 있는 일정·수치는 '기준일'을 함께 적으세요.
     ───────────────────────────────────────────────────────────── */
  notices: {
    eyebrow: "ADMISSIONS",
    title: "입시자료",
    subtitle: "최신 입시 일정과 교육부 정책 핵심만 깔끔하게 모아 둡니다. 카드를 누르면 전체 내용을 볼 수 있습니다.",
    emptyText: "등록된 입시자료가 아직 없습니다.",
    readLabel: "전체 내용 보기",
    items: [
      {
        id: "admission-2028",
        date: "2026.12.29",
        category: "대입",
        title: "2028 대입 개편 핵심 정리 (현 고1·고2 학부모 필수)",
        summary: "2028학년도 대입(2027년 11월 수능)부터 내신 5등급제와 통합형 수능이 적용됩니다. 첫 대상은 현재 고2, 현 고1도 같은 체제로 이어집니다.",
        content: [
          { t: "p", text: "2028학년도 대입은 고교 내신 5등급제와 선택과목 없는 통합형 수능이라는 큰 틀에서 치러집니다. 2023년 12월 교육부가 확정한 개편안에 따라 첫 적용 대상은 현재 고2이며, 현 고1도 같은 체제로 대비합니다." },
          { t: "h", text: "한눈에 보는 주요 변화" },
          { t: "table", head: ["구분", "현행(2027학년도까지)", "2028학년도부터"], rows: [
            ["고교 내신", "9등급 (1등급 상위 4%)", "5등급 (1등급 상위 10%)"],
            ["수능 시험 과목", "공통과목 + 선택과목", "선택과목 없이 통합형"],
            ["사회·과학탐구", "17개 과목 중 2과목 선택", "통합사회·통합과학 모두 응시 (각 25문항·40분)"],
            ["영어", "절대평가 1~9등급", "그대로 유지 (45문항·70분, 듣기 17문항)"],
          ] },
          { t: "h", text: "① 내신 5등급제" },
          { t: "list", items: [
            "등급 구간: 1등급 상위 10% · 2등급 24% · 3등급 32% · 4등급 24% · 5등급 10%",
            "모든 과목에 5등급 석차등급과 절대평가 성취도(A~E)를 함께 기재합니다.",
            "사회·과학 융합선택 9과목, 체육·예술, 과학탐구실험, 교양은 석차등급 없이 성취도만 기재합니다.",
            "교육부는 논·서술형 내신 평가 확대와 교사의 평가 전문성 강화를 함께 추진합니다.",
          ] },
          { t: "h", text: "② 통합형 수능" },
          { t: "list", items: [
            "1교시 45문항·80분, 2교시 수학 30문항·100분, 3교시 영어 45문항·70분(듣기 17문항 포함)으로 현행과 동일합니다.",
            "사회·과학탐구는 통합사회와 통합과학에 모두 응시하며, 과목당 25문항·40분입니다.",
            "심화수학(미적분Ⅱ·기하)은 수능 출제 범위에서 제외됩니다.",
            "한국사는 20문항·30분으로 현행과 같이 필수 응시입니다.",
          ] },
          { t: "h", text: "③ 영어는 어떻게 준비하나요?" },
          { t: "p", text: "영어는 2028학년도 수능에서도 절대평가(1~9등급)가 유지됩니다. 성적표에는 등급만 기재되므로, 1등급을 안정적으로 받으려면 고득점 구간에서의 정확성·속도·어휘력이 더 중요해집니다. 내신에서는 5등급제 전환으로 1등급 구간이 10%로 넓어진 만큼, 서술형·수행평가·어법·외부지문까지 꼼꼼하게 관리해야 1등급을 지킬 수 있습니다." },
          { t: "note", text: "적용 대상: 2028학년도 대입(2027년 11월 수능)부터이며, 첫 대상은 현재 고2입니다. 현 고1도 같은 체제로 준비합니다. 현 중3 이후의 제도 변경은 국가교육위원회에서 논의 중이며 확정된 바 없습니다. (근거: 교육부 2023.12.27. 2028학년도 대입제도 개편안 확정, 2025.1.20. 2028학년도 수능 시험·점수 체제 발표)" },
        ],
      },
      {
        id: "admission-naesin",
        date: "2026.12.29",
        category: "내신",
        title: "고교 내신 5등급제·영어 대비 전략",
        summary: "1등급이 상위 10%로 넓어진 대신, 변별력은 서술형·어법·외부지문에서 갈립니다. 등급 구간과 영어 관리법을 정리했습니다.",
        content: [
          { t: "p", text: "2025년 고등학교 입학생부터 고교 내신이 9등급제에서 5등급제로 바뀌었습니다. 현재 고1·고2 모두 5등급제 성적표를 받으며, 대학은 석차등급과 함께 성취도(A~E), 수행평가·서술형 비중까지 함께 봅니다." },
          { t: "h", text: "5등급제 등급 구간" },
          { t: "table", head: ["등급", "비율", "누적"], rows: [
            ["1등급", "10%", "상위 10%까지"],
            ["2등급", "24%", "상위 34%까지"],
            ["3등급", "32%", "상위 66%까지"],
            ["4등급", "24%", "상위 90%까지"],
            ["5등급", "10%", "100%"],
          ] },
          { t: "h", text: "9등급제와 달라진 점" },
          { t: "list", items: [
            "1등급 기준이 상위 4%에서 10%로 넓어졌습니다. 30명이 듣는 과목이면 9등급제에서는 1명, 5등급제에서는 3명이 1등급입니다.",
            "모든 과목에 5등급 석차등급과 절대평가 성취도(A~E)를 함께 적습니다.",
            "사회·과학 융합선택 9과목과 체육·예술·과학탐구실험·교양은 석차등급 없이 성취도만 적습니다.",
            "교육부는 지식 암기 위주 평가를 줄이고 논·서술형 내신 평가를 확대한다고 밝혔습니다.",
          ] },
          { t: "h", text: "영어 내신, 어디서 갈리나요?" },
          { t: "list", items: [
            "서술형: 조건 영작, 어형 변화, 문장 구조 전환(능동↔수동, 직접↔간접)에서 조건을 하나라도 빠뜨리면 감점됩니다.",
            "어법: 수일치·시제·태·관계사·분사구문·가정법 등 단원별 정확성을 꾸준히 점검해야 합니다.",
            "외부지문: 교과서 지문을 변형하거나 부교재·외부 지문에서 출제될 수 있어, 지문 구조 파악과 요약 훈련이 필요합니다.",
            "어휘: 동의어·반의어·혼동 어휘·다의어까지 시험 범위 전체를 점검해야 합니다.",
          ] },
          { t: "h", text: "등급을 지키는 3단계 학습" },
          { t: "check", items: [
            "어법 단원별 개념을 예문으로 확인하고, 문제로 바로 점검합니다.",
            "시험 범위 지문은 문장 단위로 끊어 읽고 어법·어휘 포인트를 표시합니다.",
            "서술형 답안은 직접 써 보고, 시제·수일치·관사·어형을 체크리스트로 점검합니다.",
          ] },
          { t: "note", text: "5등급제는 2025년 고1 입학생부터 적용되며, 현재 고1·고2 모두 해당됩니다." },
        ],
      },
      {
        id: "admission-goip",
        date: "2026.12.29",
        category: "고입",
        title: "경기도·의정부 고입 전형 핵심 요약",
        summary: "전기고(8월~12월 초)와 후기고(12월 초~다음 해 2월)로 나뉘어 진행됩니다. 의정부는 평준화 단일학군으로, 내신 200점과 지망 순위 추첨으로 배정합니다.",
        content: [
          { t: "p", text: "경기도 고입은 전기 학교와 후기 학교로 나뉘어 진행됩니다. 의정부학군은 도내 9개 평준화 학군 중 하나로, 후기 일반고는 내신 성적과 지망 순위를 반영한 '선지원 후추첨' 방식으로 배정합니다." },
          { t: "h", text: "전기고 · 후기고 구분" },
          { t: "table", head: ["구분", "해당 학교", "전형 기간(2027학년도 기준)"], rows: [
            ["전기고", "과학고, 마이스터고, 예술고, 체육고, 특성화고, 일반고 특성화학과", "2026.8.24.~12.1."],
            ["후기고", "일반고, 자율형 공립고, 국제고, 자율형 사립고 등", "2026.12.4.~2027.2.5."],
          ] },
          { t: "h", text: "의정부학군(평준화) 배정 방식" },
          { t: "list", items: [
            "의정부학군은 단일학군으로, 학군 내 전체 일반고를 대상으로 1지망부터 마지막 지망까지 순위를 적습니다.",
            "중학교 내신 성적(200점 만점)을 기준으로 학군별 모집정원만큼 배정 예정자를 먼저 선발합니다.",
            "그다음 학생이 적은 지망 순위를 반영해 컴퓨터 추첨으로 학교를 배정합니다.",
            "2027학년도부터 중학교 1학년 2학기 성적이 반영됩니다.",
            "2028학년도 입학전형부터는 봉사활동 실적이 제외되고 출결상황 반영이 강화됩니다.",
          ] },
          { t: "h", text: "2027학년도 후기고 주요 일정 (2026.12.29. 기준)" },
          { t: "table", head: ["구분", "일정"], rows: [
            ["후기 일반고·자율형 공립고 원서 접수", "2026.12.4.~12.10. (종료)"],
            ["국제고·자율형 사립고 등 최종 합격자 발표", "2026.12.29.(화)"],
            ["평준화 배정 대상자 발표", "2027.1.6.(수)"],
            ["후기 추가모집 원서 접수", "2027.1.7.~1.12."],
            ["평준화 배정 학교 발표", "2027.1.22.(금)"],
            ["평준화 등록", "2027.1.25.~1.27."],
            ["추가 배정 및 발표", "2027.2.4.(목)"],
          ] },
          { t: "h", text: "중3 영어 내신 마무리 체크리스트" },
          { t: "check", items: [
            "3학년 2학기 기말고사 범위(교과서·부교재·외부지문)를 한 번 더 점검합니다.",
            "서술형·수행평가 배점과 조건을 확인하고, 답안을 직접 써 봅니다.",
            "출결·학교 활동 등 비교과 기록이 빠짐없이 반영됐는지 확인합니다.",
            "지원 학교의 요강(원서 접수 기간, 제출 서류, 면접 여부)을 직접 확인합니다.",
            "평준화 지원 시 지망 순위를 신중하게 정하고, 최종 배정 일정을 달력에 표시해 둡니다.",
          ] },
          { t: "note", text: "일정은 경기도교육청 '2027학년도 경기도 고등학교 입학전형 기본계획'(2026.3.30.) 기준입니다. 학교별·연도별 일정은 바뀔 수 있으므로 원서 접수 전에 경기도교육청 고등학교 입학·전학 포털(satp.goe.go.kr)과 해당 학교 요강을 꼭 확인하세요." },
        ],
      },
      {
        id: "admission-test",
        date: "2026.12.29",
        category: "상담",
        title: "무료 레벨테스트 & 1:1 학습진단 안내",
        summary: "어휘·구문·독해·해석·서술형을 학년에 맞게 진단한 뒤 1:1로 학습 방향을 안내합니다. 네이버 플레이스 쿠폰 또는 전화 031-876-8858로 예약하세요.",
        content: [
          { t: "p", text: "현재 실력과 학습 습관을 먼저 진단한 뒤, 우리 아이에게 맞는 시작점을 찾아 드립니다. 무료 레벨테스트와 1:1 학습진단으로 학년별 약점과 학습 방향을 안내합니다. 지문을 얼마나 정확하게 읽고 해석하는지, 어휘와 구문이 독해로 어떻게 이어지는지도 함께 살펴봅니다." },
          { t: "h", text: "학년별 진단 항목" },
          { t: "table", head: ["구분", "진단 항목"], rows: [
            ["중등부", "어휘(기본 어휘량·단어 학습 상태) · 구문(문장 구조 파악) · 독해(중심 내용 파악·직독직해) · 서술형(영작·어형 변화)"],
            ["고등부", "어휘(수능 기초·고난도 어휘) · 구문(복합문 구조) · 독해(수능 유형별 독해·정확한 해석) · 서술형(변형 서술형·내신 대비)"],
          ] },
          { t: "h", text: "진행 순서" },
          { t: "list", items: [
            "① 네이버 플레이스에서 '무료 레벨테스트+학습진단' 쿠폰을 받습니다.",
            "② 전화 031-876-8858로 희망 일정을 예약합니다.",
            "③ 학원에서 레벨테스트와 학습진단을 받습니다.",
            "④ 진단 결과를 바탕으로 1:1 상담에서 학습 방향과 과정을 안내받습니다.",
          ] },
          { t: "h", text: "상담 예약 안내" },
          { t: "list", items: [
            "전화: 031-876-8858",
            "주소: 경기도 의정부시 민락동 오목로225번길 140 성산타워 501호",
            "쿠폰: 네이버 플레이스에서 '무료 레벨테스트+학습진단' 쿠폰 받기",
          ] },
          { t: "note", text: "레벨테스트와 학습진단은 무료입니다. 세부 일정과 반 편성·수업 시간표는 상담으로 안내드립니다." },
        ],
        link: { label: "플레이스에서 쿠폰 확인", url: "https://naver.me/GSDiaLyQ" },
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     7. 자료실 (STUDY RESOURCES) — 학부·학년별 정예 요약 아카이브 + 읽기 모달
     ─────────────────────────────────────────────────────────────
     · 위쪽 탭은 '전체' + 아래 filterOrder 순서대로 자동으로 만들어집니다.
     · groups 의 theme 이 카드 배지 색을 정합니다: "mint"(초등부) / "blue"(중등부) / "gold"(고등부)
     · 카드 한 장의 모양:
       {
         id: "고유이름",
         group: "elementary" | "middle" | "high",  // 위 groups 의 키
         grade: "초4" | "초5" | ... | "고3",         // 위 grades 의 키
         tag: "어휘",                               // 카드 위 작은 주제 표시 (자유롭게)
         title: "카드 제목",
         summary: "카드에 보이는 2줄 핵심 요약",
         content: [ 모달에 들어갈 내용 블록들 (입시자료와 같은 5가지 블록) ],
       }
     · 새 자료를 추가하려면 items 안에 한 덩어리를 복사해 넣고 group·grade 만 바꿔 주면
       해당 학부·학년 탭에 자동으로 들어갑니다. (예: 숙제자료·수업일정·어휘 글)
     ───────────────────────────────────────────────────────────── */
  study: {
    eyebrow: "STUDY RESOURCES",
    title: "자료실",
    subtitle: "초등부·중등부·고등부별, 학년별로 꼭 필요한 핵심만 골라 정리한 요약 자료실입니다. 단순히 외우기보다 직접 읽고 해석하며 익힐 수 있도록 구성했습니다. 초등 고학년부터 직독직해와 기초 영작으로 고등부 선행의 바탕을 다집니다. 학부 탭과 학년 탭을 누르고, 카드를 클릭하면 전체 내용을 볼 수 있습니다.",
    filterAllLabel: "전체",
    filterOrder: ["elementary", "middle", "high"],
    subAllLabel: "전체",
    readLabel: "전체 내용 보기",
    emptyText: "해당 학년의 자료가 준비 중입니다.",
    groups: {
      elementary: { label: "초등부", theme: "mint" }, // 에메랄드/민트 배지
      middle: { label: "중등부", theme: "blue" },     // 네이비/블루 배지
      high: { label: "고등부", theme: "gold" },       // 골드/버건디 배지
    },
    // 학년 표시 이름 (카드의 학년 배지와 학부별 서브 필터 탭에 사용)
    grades: {
      "초4": "초등 4학년", "초5": "초등 5학년", "초6": "초등 6학년",
      "중1": "중등 1학년", "중2": "중등 2학년", "중3": "중등 3학년",
      "고1": "고등 1학년", "고2": "고등 2학년", "고3": "고등 3학년",
    },
    // 학부를 골랐을 때 나타나는 학년 서브 필터 탭의 순서
    gradeOrder: {
      elementary: ["초4", "초5", "초6"],
      middle: ["중1", "중2", "중3"],
      high: ["고1", "고2", "고3"],
    },
    items: [
      /* ── 초등부 · 초4 ─────────────────────────────────────────── */
      {
        id: "ele-reading",
        group: "elementary",
        grade: "초4",
        tag: "기초 어휘·직독직해",
        title: "초4 기초 필수 영단어·짧은 글 직독직해",
        summary: "주제별 초등 기초 영단어를 익히고, 짧은 글을 앞에서부터 바로 읽고 해석하는 직독직해 연습을 시작합니다.",
        content: [
          { t: "p", text: "영어를 처음 시작할 때는 단어를 따로 외우기보다, 짧은 글 속에서 소리 내어 읽고 뜻을 붙여 보는 경험이 중요합니다. 초4에는 주제별 기초 영단어를 바탕으로, 짧은 글을 앞에서부터 바로 읽고 해석하는 직독직해 연습을 시작합니다." },
          { t: "h", text: "직독직해 기본 순서 4단계" },
          { t: "list", items: [
            "① 짧은 문장을 눈으로만 훑지 않고, 앞에서부터 차례대로 읽습니다.",
            "② 주어와 동사를 먼저 찾고, 누가 무엇을 하는지 우리말로 바로 옮겨 봅니다.",
            "③ 끊어 읽을 곳에 사선(/)을 그으며, 앞말에 뒤말을 붙여 뜻을 만듭니다.",
            "④ 해석이 막히면 단어 뜻을 바로 확인하고, 같은 문장을 다시 소리 내어 읽습니다.",
          ] },
          { t: "h", text: "주제별 기초 영단어" },
          { t: "table", head: ["주제", "예시 단어"], rows: [
            ["가족", "family, mother, father, sister, brother"],
            ["색깔", "red, blue, green, yellow, purple"],
            ["동물", "dog, cat, bird, fish, rabbit"],
            ["음식", "apple, bread, milk, egg, rice"],
            ["날씨", "sunny, rainy, cloudy, snowy, windy"],
          ] },
          { t: "h", text: "짧은 글 직독직해 예시" },
          { t: "table", head: ["짧은 글", "끊어 읽기", "뜻"], rows: [
            ["My sister likes apples.", "My sister / likes apples.", "내 여동생은 / 사과를 좋아한다."],
            ["I have a dog. It is white.", "I have a dog. / It is white.", "나는 개가 있다. / 그것은 흰색이다."],
            ["We play soccer after school.", "We play soccer / after school.", "우리는 축구를 한다 / 방과 후에."],
          ] },
          { t: "h", text: "단어·읽기 체크리스트" },
          { t: "check", items: [
            "소리 내어 3번 읽고, 철자를 보지 않고 써 봅니다.",
            "하루 5~10개씩 정하고, 일주일 단위로 복습합니다.",
            "단어는 그림이나 짧은 예문과 함께 익힙니다.",
            "배운 단어로 짧은 문장을 한 개씩 직접 써 봅니다.",
            "틀린 단어는 표시해 두고, 다음 날 먼저 확인합니다.",
          ] },
          { t: "note", text: "기초 영단어 → 짧은 글 직독직해 → 짧은 영작 순서로 익히면, 중등 독해와 서술형의 바탕이 됩니다." },
        ],
      },
      /* ── 초등부 · 초5 ─────────────────────────────────────────── */
      {
        id: "ele-patterns",
        group: "elementary",
        grade: "초5",
        tag: "문장·직독직해·영작",
        title: "초5 필수 문장 패턴·기초 리딩·직독직해",
        summary: "be동사·일반동사 기본 문장 5패턴을 익히고, 짧은 글을 직독직해로 읽은 뒤 배운 표현으로 짧은 영작을 해 봅니다.",
        content: [
          { t: "p", text: "초등 영어의 뼈대는 '자주 쓰는 문장 패턴'입니다. 아래 5가지를 입에 익혀 두면 읽기와 쓰기가 함께 편해집니다. 초5에는 패턴을 바탕으로 짧은 글을 직독직해로 읽고, 배운 문장으로 짧은 영작을 해 봅니다." },
          { t: "h", text: "초등 필수 문장 패턴 5가지" },
          { t: "table", head: ["패턴", "예문", "뜻"], rows: [
            ["주어 + be동사 + 명사·형용사", "I am happy. / She is my sister.", "나는 행복하다. / 그녀는 내 여동생이다."],
            ["주어 + have/has + 명사", "I have a dog. / He has a cat.", "나는 개가 있다. / 그는 고양이가 있다."],
            ["주어 + like/likes + 명사", "I like apples. / She likes soccer.", "나는 사과를 좋아한다. / 그녀는 축구를 좋아한다."],
            ["주어 + can + 동사원형", "I can swim. / She can sing.", "나는 수영할 수 있다. / 그녀는 노래할 수 있다."],
            ["의문문 Do/Is ~?", "Do you like milk? / Is she a teacher?", "우유를 좋아하니? / 그녀는 선생님이니?"],
          ] },
          { t: "note", text: "주어가 he·she·it이면 동사에 -s/-es를 붙입니다. (like → likes, have → has)" },
          { t: "h", text: "직독직해로 읽는 5단계" },
          { t: "list", items: [
            "① 제목과 그림을 보고 어떤 내용인지 미리 짐작합니다.",
            "② 모르는 단어가 나와도 멈추지 않고 끝까지 읽습니다.",
            "③ 문장을 앞에서부터 읽으며, 주어와 동사를 먼저 찾아 우리말로 바로 옮깁니다.",
            "④ 끊어 읽을 곳에 사선(/)을 긋고, 중심 낱말(keyword) 3개를 찾습니다.",
            "⑤ '무엇에 대한 글인지' 한 문장으로 말해 봅니다.",
          ] },
          { t: "h", text: "짧은 영작으로 이어 가기" },
          { t: "list", items: [
            "배운 패턴에 단어를 바꿔 넣어 문장을 직접 써 봅니다. (I like apples. → I like soccer.)",
            "직독직해로 읽은 문장을 우리말 뜻으로 보고, 영어 문장으로 다시 옮겨 봅니다.",
            "틀린 철자와 동사 형태는 표시해 두고, 다음 날 같은 문장으로 다시 확인합니다.",
          ] },
          { t: "h", text: "읽기·쓰기 연습 체크리스트" },
          { t: "check", items: [
            "소리 내어 끝까지 읽을 수 있습니다.",
            "문장을 앞에서부터 끊어 읽으며 바로 해석할 수 있습니다.",
            "중심 문장을 찾을 수 있습니다.",
            "질문의 답을 지문에서 찾을 수 있습니다.",
            "새 단어 3개를 골라 짧은 문장으로 만들어 봅니다.",
          ] },
          { t: "note", text: "직독직해와 짧은 영작은 중등 독해·서술형의 바탕입니다. 고등부 선행은 초등 고학년부터 차근차근 시작해, 중등을 거쳐 고등 독해로 자연스럽게 이어집니다." },
        ],
      },
      /* ── 초등부 · 초6 ─────────────────────────────────────────── */
      {
        id: "ele-grammar",
        group: "elementary",
        grade: "초6",
        tag: "예비중1 문법·서술형",
        title: "초6 예비중1 기초 영문법·서술형 대비",
        summary: "중등 영어로 넘어가기 전에 꼭 잡아야 할 be동사와 일반동사·3인칭 단수·부정문·의문문을 독해와 기초 영작으로 연결해 익힙니다.",
        content: [
          { t: "p", text: "중학교에 올라가면 문장이 길어지고 어법 문제와 서술형이 본격적으로 나옵니다. 초6에는 아래 5가지를 단순히 외우지 않고, 짧은 지문을 직독직해로 읽고 직접 영어 문장을 써 보며 익힙니다." },
          { t: "h", text: "중1 전에 꼭 잡는 영문법 5가지" },
          { t: "table", head: ["문법", "핵심", "예시"], rows: [
            ["품사", "명사·대명사·동사·형용사·부사의 역할을 구분합니다.", "book(명사), she(대명사), run(동사), happy(형용사)"],
            ["be동사와 일반동사", "be동사(am·is·are)는 상태, 일반동사는 동작을 나타냅니다.", "She is a student. / She studies English."],
            ["3인칭 단수 현재형", "주어가 he·she·it이면 동사에 -s/-es를 붙입니다.", "He likes music. / She watches TV."],
            ["부정문", "be동사 뒤에 not, 일반동사 앞에 do/does + not을 씁니다.", "She is not busy. / He does not like coffee."],
            ["의문문", "be동사는 주어 앞으로, 일반동사는 do/does를 문장 앞에 씁니다.", "Is she a student? / Does he play soccer?"],
          ] },
          { t: "h", text: "진행형과 과거형도 함께" },
          { t: "list", items: [
            "현재진행형: be + 동사-ing (I am reading a book. / They are playing soccer.)",
            "과거형: 규칙 동사는 -ed (play → played), 불규칙 동사는 예문으로 함께 익힙니다 (go → went, see → saw)",
            "미래 표현: will + 동사원형 / be going to + 동사원형 (I will help you. / She is going to study.)",
          ] },
          { t: "h", text: "독해·직독직해로 연결하기" },
          { t: "list", items: [
            "배운 문법이 들어간 짧은 지문을 앞에서부터 끊어 읽으며 해석합니다. (She is not busy. / She studies English every day.)",
            "문장에서 주어와 동사를 먼저 찾고, 시제와 수·인칭이 맞는지 확인합니다.",
            "지문의 밑줄 친 부분을 바꿔 써 보며, 어법이 문장 속에서 어떻게 쓰이는지 익힙니다.",
          ] },
          { t: "h", text: "기초 영작·서술형 대비" },
          { t: "list", items: [
            "주어진 단어를 바르게 배열해 문장을 완성합니다. (is / she / a student → She is a student.)",
            "우리말 문장을 조건(시제·인칭·단어 수)에 맞게 영어로 씁니다.",
            "부정문·의문문으로 바꿔 쓰며 문장 형태를 스스로 점검합니다.",
            "쓴 문장은 소리 내어 읽고, -s/-es와 시제가 빠지지 않았는지 확인합니다.",
          ] },
          { t: "h", text: "예비 중1 체크리스트" },
          { t: "check", items: [
            "be동사와 일반동사를 구분해 문장을 만들 수 있다.",
            "3인칭 단수 -s/-es를 빠뜨리지 않는다.",
            "부정문·의문문을 스스로 바꿔 쓸 수 있다.",
            "짧은 글을 직독직해로 읽고, 밑줄 친 부분의 어법을 설명할 수 있다.",
            "우리말 문장을 조건에 맞게 영어로 써 볼 수 있다.",
            "중1 기초 어휘를 품사와 함께 하루 10개씩 준비한다.",
          ] },
          { t: "note", text: "중1 첫 시험 범위의 절반 이상은 be동사·일반동사·시제입니다. 문법을 외우는 데서 멈추지 않고, 직독직해로 읽고 해석하고 직접 쓰는 연습까지 이어 가면 중등 서술형과 고등 독해의 바탕이 됩니다. 고등부 선행은 초등 고학년부터 이렇게 시작합니다." },
        ],
      },
      /* ── 중등부 · 중1 ─────────────────────────────────────────── */
      {
        id: "mid-grammar",
        group: "middle",
        grade: "중1",
        tag: "어법",
        title: "중1 중등 기초 필수 어법 TOP 5",
        summary: "수일치·시제·관계사·분사구문·가정법 — 내신과 고등 어법의 뼈대가 되는 5가지를 예문과 함께 정리했습니다.",
        content: [
          { t: "p", text: "중등 어법은 고등 내신과 수능 독해의 뼈대입니다. 아래 5가지는 시험에 반복해서 나오는 핵심이므로, 예문을 통째로 익혀 두면 좋습니다." },
          { t: "h", text: "1. 수일치 — 주어와 동사의 수를 맞춘다" },
          { t: "p", text: "주어가 3인칭 단수이면 동사에 -s/-es를 붙이고, be동사는 is/was를 씁니다." },
          { t: "list", items: [
            "He plays soccer every day. (그는 매일 축구를 한다.)",
            "Each of the students has a book. (학생들 각자는 책을 가지고 있다.)",
            "The number of students is increasing. (학생 수가 증가하고 있다.)",
            "There are many books on the desk. (책상 위에 많은 책이 있다.)",
          ] },
          { t: "note", text: "each·every·either·neither + 단수 동사 / a number of + 복수 동사 / the number of + 단수 동사" },
          { t: "h", text: "2. 시제 — 현재완료와 과거완료" },
          { t: "p", text: "현재완료(have/has + p.p.)는 과거의 일이 현재와 이어질 때, 과거완료(had + p.p.)는 과거보다 더 이전의 일을 나타냅니다." },
          { t: "list", items: [
            "I have lived here for five years. (나는 5년째 여기 살고 있다.)",
            "She had finished her homework before dinner. (저녁 전에 숙제를 끝냈었다.)",
            "He has been to Japan. (그는 일본에 가 본 적이 있다.)",
            "We will have finished the project by Friday. (금요일까지 프로젝트를 끝냈을 것이다.)",
          ] },
          { t: "note", text: "since·for·already·yet·just 같은 표지어를 함께 기억하면 시제를 구분하기 쉽습니다." },
          { t: "h", text: "3. 관계사 — 두 문장을 하나로 연결" },
          { t: "p", text: "관계대명사(who, which, that, whose)는 앞의 명사(선행사)를 꾸며 줍니다. 선행사가 사람이면 who, 사물·동물이면 which, 둘 다 that을 쓸 수 있습니다." },
          { t: "list", items: [
            "The girl who is standing there is my friend. (거기 서 있는 소녀는 내 친구다.)",
            "This is the book which I bought yesterday. (이것은 내가 어제 산 책이다.)",
            "I have a friend whose father is a doctor. (아버지가 의사인 친구가 있다.)",
            "This is the house where we lived. (이곳은 우리가 살았던 집이다.)",
          ] },
          { t: "note", text: "관계대명사가 목적격일 때는 생략할 수 있습니다. (the book (which) I bought)" },
          { t: "h", text: "4. 분사구문 — 부사절을 간결하게" },
          { t: "p", text: "부사절에서 접속사와 주어를 생략하고, 동사를 -ing(능동) 또는 p.p.(수동)로 바꾼 표현입니다." },
          { t: "list", items: [
            "Walking along the street, I met an old friend. (거리를 걷다가 오랜 친구를 만났다.)",
            "Written in English, the book is easy to read. (영어로 쓰여 있어 그 책은 읽기 쉽다.)",
            "Not knowing what to do, she called her mom. (무엇을 해야 할지 몰라서 그녀는 엄마에게 전화했다.)",
            "After finishing the work, he went home. (일을 끝낸 후 그는 집에 갔다.)",
          ] },
          { t: "note", text: "부정은 동사 앞에 Not/never를 붙이고, 의미상 주어가 다르면 주어를 그대로 남깁니다." },
          { t: "h", text: "5. 가정법 — 사실의 반대를 가정" },
          { t: "p", text: "가정법 과거(If + 주어 + 과거형, 주어 + would/could/might + 동사원형)는 현재 사실의 반대를, 가정법 과거완료(If + 주어 + had + p.p., 주어 + would/could/might have + p.p.)는 과거 사실의 반대를 나타냅니다." },
          { t: "list", items: [
            "If I were a bird, I would fly to you. (내가 새라면 너에게 날아갈 텐데.)",
            "If she knew the answer, she would tell us. (그녀가 답을 안다면 우리에게 말할 텐데.)",
            "If I had studied harder, I would have passed the exam. (더 열심히 공부했더라면 시험에 합격했을 텐데.)",
            "I wish I could speak English fluently. (영어를 유창하게 말할 수 있으면 좋겠다.)",
          ] },
          { t: "note", text: "be동사는 주어와 관계없이 were를 쓰는 것이 원칙입니다. (If I were you)" },
        ],
      },
      /* ── 중등부 · 중2 ─────────────────────────────────────────── */
      {
        id: "mid-checklist",
        group: "middle",
        grade: "중2",
        tag: "내신·서술형",
        title: "중2 내신 서술형·단어 체크리스트",
        summary: "서술형에서 감점되는 6가지 조건과, 시험 전날까지 단어를 점검하는 체크리스트를 한 장에 모았습니다.",
        content: [
          { t: "h", text: "서술형 감점 방지 6단계 체크리스트" },
          { t: "check", items: [
            "문제의 조건(단어 수, 주어진 표현, 시제, 인칭)을 모두 표시했는가?",
            "주어와 동사의 수일치가 맞는가? (3인칭 단수 -s/-es, each/every + 단수)",
            "시제가 문제의 조건과 일치하는가? (과거·현재완료·가정법)",
            "어형(명사·형용사·부사·동사)을 문장에서 맞게 바꿨는가?",
            "관사(a/an/the)와 전치사가 빠지거나 틀리지 않았는가?",
            "철자·대소문자·마침표를 마지막에 확인했는가?",
          ] },
          { t: "h", text: "시험에 자주 나오는 문장 전환 유형" },
          { t: "table", head: ["유형", "예시"], rows: [
            ["능동 → 수동", "Tom wrote the letter. → The letter was written by Tom."],
            ["직접 → 간접", "He said, \"I am busy.\" → He said that he was busy."],
            ["두 문장 → 한 문장(관계사)", "I have a dog. It is white. → I have a dog which is white."],
            ["부사절 → 분사구문", "When she saw me, she smiled. → Seeing me, she smiled."],
          ] },
          { t: "h", text: "단어 점검 체크리스트" },
          { t: "check", items: [
            "교과서 어휘와 부교재 어휘를 시험 범위 전체 훑기",
            "뜻이 2개 이상인 다의어 확인하기",
            "헷갈리는 철자와 불규칙 변화 동사(과거·과거분사) 확인하기",
            "틀린 단어는 오답노트에 3번 써 보기",
            "시험 전날, 전체 단어 1회 빠르게 훑기",
          ] },
          { t: "note", text: "서술형 답안은 '소리 내어 다시 읽어 보기'만으로도 시제·수일치 실수를 절반 이상 줄일 수 있습니다." },
        ],
      },
      /* ── 중등부 · 중3 ─────────────────────────────────────────── */
      {
        id: "mid-bridge",
        group: "middle",
        grade: "중3",
        tag: "예비고1 구문·어휘",
        title: "중3 예비고1 연결 구문·어휘 마무리",
        summary: "긴 문장을 끊어 읽고 해석하는 연습을 바탕으로, 고등 영어로 이어지는 5형식·관계사·분사구문·가정법 구문과 접두사·접미사 어휘를 정리했습니다.",
        content: [
          { t: "p", text: "고등 영어는 문장이 길어지고 어휘 난도가 갑자기 올라갑니다. 중3 마지막 학기에 고등 구문과 어휘를 미리 연결해 두면 고1 첫 시험이 편해집니다." },
          { t: "h", text: "고1로 이어지는 핵심 구문 5가지" },
          { t: "table", head: ["구문", "핵심", "예시"], rows: [
            ["5형식", "주어 + 동사 + 목적어 + 목적격보어 (make·keep·find + 형용사/명사)", "The news made me happy."],
            ["관계사절", "who·which·that·whose로 앞의 명사를 길게 꾸밉니다.", "The book which I read was interesting."],
            ["분사구문", "부사절을 -ing(능동) / p.p.(수동)로 간결하게 줄입니다.", "Seeing the sign, I stopped."],
            ["가정법", "If + 과거형, would + 동사원형으로 현재 사실의 반대를 가정합니다.", "If I were you, I would try again."],
            ["to부정사·동명사", "목적어 자리와 의미 차이를 구분합니다.", "I want to go. / I enjoy reading."],
          ] },
          { t: "h", text: "어휘를 늘리는 접두사·접미사" },
          { t: "list", items: [
            "부정·반대: un- (unhappy), dis- (disagree), in- (incorrect)",
            "다시·미리: re- (rewrite), pre- (preview)",
            "명사형: -tion (action), -ment (movement), -ness (kindness)",
            "형용사형: -able (readable), -ful (helpful), -less (careless)",
          ] },
          { t: "h", text: "예비 고1 마무리 체크리스트" },
          { t: "check", items: [
            "중3 교과서·부교재 어휘를 뜻과 함께 모두 점검한다.",
            "고등 기초 어휘(수능 기초 수준)를 매일 10~15개씩 익힌다.",
            "긴 문장을 '주어-동사'부터 찾아 끊어 읽는 연습을 한다.",
            "어법 문제를 풀 때 왜 틀렸는지 이유를 적는다.",
          ] },
          { t: "note", text: "고등 내신과 수능 독해 모두 '구문 + 어휘'가 기본입니다. 구문은 예문을 많이 읽고 해석하며 익혀야 오래 남습니다. 고1 첫 시험 전에 기초를 다져 두면 적응이 빨라집니다." },
        ],
      },
      /* ── 고등부 · 고1 ─────────────────────────────────────────── */
      {
        id: "high-checklist",
        group: "high",
        grade: "고1",
        tag: "내신·서술형",
        title: "고1 내신 서술형·어법 감점 방지 체크리스트",
        summary: "고1 내신에서 자주 감점되는 서술형 6단계 조건과, 시험에 반복 출제되는 어법 포인트를 한 장에 정리했습니다.",
        content: [
          { t: "p", text: "고1 첫 내신은 서술형·수행평가 비중이 높아, 아는 내용도 조건을 놓치면 감점됩니다. 답안을 쓰기 전과 후에 아래 체크리스트를 순서대로 확인하세요." },
          { t: "h", text: "서술형 감점 방지 6단계 체크리스트" },
          { t: "check", items: [
            "문제 조건(단어 수, 주어진 표현, 시제, 인칭)을 모두 표시했는가?",
            "주어와 동사의 수일치가 맞는가? (3인칭 단수 -s/-es, each/every + 단수)",
            "시제가 문제의 조건과 일치하는가? (과거·현재완료·가정법)",
            "어형(명사·형용사·부사·동사)을 문장에서 맞게 바꿨는가?",
            "관사(a/an/the)와 전치사가 빠지거나 틀리지 않았는가?",
            "철자·대소문자·마침표를 마지막에 확인했는가?",
          ] },
          { t: "h", text: "고1 내신 빈출 어법 포인트" },
          { t: "table", head: ["어법", "핵심 확인 사항", "예시"], rows: [
            ["수일치", "주어의 핵심 명사와 동사를 찾아 수를 맞춥니다.", "The list of items is on the desk."],
            ["시제", "현재완료(have p.p.)와 과거완료(had p.p.)를 구분합니다.", "She has lived here for three years."],
            ["태(수동태)", "be + p.p., 행위자는 by로 표시합니다.", "The letter was written by Tom."],
            ["관계사", "선행사(사람 who / 사물 which)와 관계대명사 격을 확인합니다.", "This is the house where we lived."],
            ["분사구문", "능동 -ing, 수동 p.p., 부정은 Not을 앞에 씁니다.", "Not knowing the way, I called him."],
            ["가정법", "현재 사실의 반대는 If + 과거형, were를 씁니다.", "If I were you, I would study more."],
          ] },
          { t: "h", text: "자주 나오는 문장 전환 유형" },
          { t: "list", items: [
            "능동 → 수동: Tom wrote the letter. → The letter was written by Tom.",
            "직접 → 간접: He said, \"I am busy.\" → He said that he was busy.",
            "두 문장 → 한 문장: I have a dog. It is white. → I have a dog which is white.",
            "부사절 → 분사구문: When she saw me, she smiled. → Seeing me, she smiled.",
          ] },
          { t: "note", text: "서술형 답안은 쓴 뒤 소리 내어 다시 읽어 보는 것만으로도 시제·수일치 실수를 크게 줄일 수 있습니다." },
        ],
      },
      /* ── 고등부 · 고2 ─────────────────────────────────────────── */
      {
        id: "high-reading",
        group: "high",
        grade: "고2",
        tag: "독해",
        title: "고2 모의고사 독해 지문 구조 4유형",
        summary: "주제·빈칸·순서·삽입 4개 유형의 지문 구조와 풀이 전략, 모의고사 시간 배분 가이드를 정리했습니다.",
        content: [
          { t: "p", text: "모의고사 영어는 45문항·70분(듣기 17문항 포함)으로 치러집니다. 유형별 지문 구조를 알면 같은 시간에도 정확도를 높일 수 있습니다." },
          { t: "h", text: "독해 지문 구조 4유형" },
          { t: "table", head: ["유형", "지문의 구조", "풀이 전략"], rows: [
            ["주제·제목", "처음과 끝에 중심 문장이 있고, 핵심 어휘가 반복됩니다.", "각 문단의 첫 문장을 읽고 반복되는 핵심 어휘를 찾은 뒤, 가장 포괄적인 보기를 고릅니다."],
            ["빈칸 추론", "빈칸 앞뒤에 근거 문장이 있으며 역접·인과 표지가 단서입니다.", "빈칸이 있는 문장의 앞뒤 1~2문장을 먼저 해석하고, 대조·예시 연결을 확인합니다."],
            ["순서 배열", "대명사·접속사·지시어가 이어지는 단서입니다.", "(A)(B)(C)의 첫 문장에서 this·they·however 같은 연결어를 표시하고, 앞뒤 문장과 자연스럽게 이어지는지 확인합니다."],
            ["문장 삽입", "들어갈 위치의 앞뒤 문장에 지시어·연결어가 있습니다.", "주어진 문장의 지시어·접속어를 찾아, 바로 앞 문장과 자연스럽게 이어지는 곳에 놓습니다."],
          ] },
          { t: "h", text: "모의고사 시간 배분 가이드 (70분 기준)" },
          { t: "list", items: [
            "듣기 17문항이 나오는 동안 풀 수 있는 독해 문항을 미리 풀어 둡니다.",
            "듣기가 끝나면 독해 28문항을 약 35~40분 안에 풉니다. 어법·어휘 3문항은 빠르게 처리합니다.",
            "남는 5분은 빈칸·순서·삽입 등 고난도 유형을 다시 점검하는 데 씁니다.",
          ] },
          { t: "note", text: "위 시간 배분은 일반적인 권장 예시이며, 본인의 풀이 속도에 맞게 조정하는 것이 좋습니다. 수능 영어는 절대평가(1~9등급)입니다." },
        ],
      },
      /* ── 고등부 · 고3 ─────────────────────────────────────────── */
      {
        id: "high-vocab",
        group: "high",
        grade: "고3",
        tag: "어휘·시간 전략",
        title: "고3 수능 빈출 혼동 어휘 15쌍 · 시간 배분 전략",
        summary: "adapt/adopt처럼 철자가 비슷하거나 뜻이 헷갈리는 시험 빈출 어휘 15쌍을 예문 속에서 익히고, 수능 영어 70분 시간 배분 전략을 정리했습니다.",
        content: [
          { t: "p", text: "철자가 비슷하거나 뜻이 헷갈리는 어휘는 선택지에서 함정으로 자주 나옵니다. 두 단어를 '뜻 + 짧은 예시 문장'으로 묶어, 소리 내어 읽고 해석하며 차이를 익히세요." },
          { t: "table", head: ["혼동 어휘", "뜻과 예시"], rows: [
            ["adapt / adopt", "adapt 적응하다, 조정하다 (adapt to a new school) / adopt 채택하다, 입양하다 (adopt a new rule)"],
            ["affect / effect", "affect …에 영향을 미치다(동사) (The weather affects my mood.) / effect 영향, 결과(명사) (have an effect on)"],
            ["principal / principle", "principal 주요한, 교장 (the principal reason) / principle 원칙 (in principle)"],
            ["desert / dessert", "desert 사막, 버리다 (a dry desert) / dessert 후식 (for dessert)"],
            ["complement / compliment", "complement 보완하다, 보충물 (complement each other) / compliment 칭찬하다 (pay a compliment)"],
            ["ensure / insure", "ensure 보장하다, 확실하게 하다 (ensure safety) / insure 보험에 들다 (insure one's house)"],
            ["economic / economical", "economic 경제의 (economic growth) / economical 절약되는, 경제적인 (an economical car)"],
            ["sensible / sensitive", "sensible 분별 있는, 합리적인 (a sensible decision) / sensitive 민감한 (sensitive to cold)"],
            ["considerable / considerate", "considerable 상당한 (a considerable amount) / considerate 사려 깊은 (considerate of others)"],
            ["acquire / inquire", "acquire 얻다, 습득하다 (acquire knowledge) / inquire 묻다, 문의하다 (inquire about the price)"],
            ["credible / creditable", "credible 믿을 만한 (a credible source) / creditable 칭찬할 만한 (a creditable effort)"],
            ["respectable / respectful / respective", "respectable 존경할 만한 / respectful 존중하는 (respectful of others) / respective 각자의 (their respective roles)"],
            ["lie / lay", "lie 눕다, 놓여 있다(자동사, lay-lain) (lie on the bed) / lay 놓다(타동사, laid-laid) (lay the book down)"],
            ["rise / raise", "rise 오르다(자동사, rose-risen) (The sun rises.) / raise 올리다(타동사, raised-raised) (raise your hand)"],
            ["stationary / stationery", "stationary 움직이지 않는, 정지한 (a stationary car) / stationery 문구류 (buy stationery)"],
          ] },
          { t: "h", text: "수능 영어 시간 배분 전략 (70분 기준)" },
          { t: "list", items: [
            "듣기 17문항이 나오는 동안 풀 수 있는 독해 문항을 미리 풀어 둡니다.",
            "듣기가 끝나면 독해 28문항을 약 35~40분 안에 풉니다. 어법·어휘 3문항은 빠르게 처리합니다.",
            "남는 5분은 빈칸·순서·삽입 등 고난도 유형 재점검에 씁니다.",
            "막힌 문제는 1분 이상 붙잡지 말고 표시해 두었다가 나중에 돌아옵니다.",
          ] },
          { t: "h", text: "어휘 익히기 팁" },
          { t: "check", items: [
            "두 단어가 들어간 짧은 문장을 직접 읽고 해석하며 차이를 확인합니다.",
            "품사가 다른 쌍(affect 동사 / effect 명사)은 문장에서의 자리로 구분합니다.",
            "헷갈린 쌍은 오답노트에 따로 모아 주 1회 다시 봅니다.",
          ] },
          { t: "note", text: "수능 영어는 절대평가(1~9등급)이며 45문항·70분(듣기 17문항 포함) 체제가 유지됩니다. 위 시간 배분은 일반적인 권장 예시입니다." },
        ],
      },
    ],
    cafeCta: {
      text: "더 많은 기출·최신 자료는 민락프라임 공식 카페에서 확인하세요.",
      label: "민락프라임 공식 카페 바로가기",
      url: "https://cafe.naver.com/gray97vrz",
    },
  },

  /* ─────────────────────────────────────────────────────────────
     8. 안내자료 · 공식 채널 바로가기
     · 주소(url)를 바꾸고 싶으면 각 항목의 url 만 고치세요.
     · resources 는 아래쪽 "전단지로 한눈에 보기" 버튼입니다.
       flyerId 는 위 programs.items 의 id (high 또는 middle)와 연결됩니다.
     ───────────────────────────────────────────────────────────── */
  channels: {
    eyebrow: "OFFICIAL CHANNEL",
    title: "안내자료 · 공식 채널",
    subtitle: "학원의 소식과 안내 자료는 아래 공식 채널에서 확인하실 수 있습니다.",
    items: [
      {
        id: "place",
        icon: "pin",
        name: "네이버 플레이스",
        handle: "쿠폰 · 지도 · 이용 안내",
        description: "무료 레벨테스트 + 학습진단 쿠폰을 받고, 위치와 지도를 확인해 보세요.",
        url: "https://naver.me/GSDiaLyQ",
      },
      {
        id: "blog",
        icon: "blog",
        name: "공식 블로그",
        handle: "@minrak_prime", // 블로그 주소: https://m.blog.naver.com/minrak_prime
        description: "학원 소식과 학습 자료를 블로그에서 만나 보세요.",
        url: "https://m.blog.naver.com/minrak_prime",
      },
      {
        id: "cafe",
        icon: "cafe",
        name: "네이버 카페",
        handle: "민락프라임 카페",
        description: "학습 자료와 학원 소식을 카페에 올립니다.",
        url: "https://naver.me/FJO8faQL",
      },
      {
        id: "youtube",
        icon: "play",
        name: "유튜브",
        handle: "@minrakprime",
        description: "영상으로 보는 학습 안내와 학원 소식.",
        url: "https://www.youtube.com/@minrakprime",
      },
      {
        id: "instagram",
        icon: "camera",
        name: "인스타그램",
        handle: "@minrakprime",
        description: "학원 소식과 입시 정보를 사진으로 전합니다.",
        url: "https://www.instagram.com/minrakprime/",
      },
    ],
    resourcesTitle: "전단지로 한눈에 보기",
    resources: [
      { label: "고등부 전단지 보기", flyerId: "high" },
      { label: "중등부 전단지 보기", flyerId: "middle" },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     9. 오시는 길 · 상담 문의
     · 상담 가능 시간은 확인되지 않아 문구로만 안내합니다.
       실제 운영 시간이 정해지면 consultLines 에 한 줄 추가하세요.
     ───────────────────────────────────────────────────────────── */
  location: {
    eyebrow: "LOCATION",
    title: "오시는 길 · 상담 문의",
    subtitle: "전화 상담과 방문 상담 모두 가능합니다. 방문 전에 전화로 확인해 주시면 더 편리합니다.",
    addressTitle: "주소",
    phoneTitle: "전화",
    consultTitle: "상담 안내",
    consultLines: [
      "무료 레벨테스트 + 학습진단 후 개별 상담으로 이어집니다.",
      "상담 가능 시간과 세부 일정은 전화로 확인해 주세요.",
    ],
    copyLabel: "주소 복사",
    callLabel: "전화 걸기",
    mapButtonLabel: "네이버 플레이스에서 지도 열기",
    mapBadge: "성산타워 501호",
    mapLandmark: "의정부시 민락동",
  },

  /* ─────────────────────────────────────────────────────────────
     10. 푸터(맨 아래) · 모바일 하단 고정 바
     ───────────────────────────────────────────────────────────── */
  footer: {
    copyright: "© 2026 민락프라임 영어전문학원",
    note: "민락프라임 수능·내신 영어전문학원은 의정부시 민락동의 중·고등 영어 전문 학원입니다.",
  },

  mobileBar: {
    call: "전화 상담",           // 모바일 하단 왼쪽 버튼 (전화 걸기)
    primary: "레벨테스트 신청",   // 모바일 하단 오른쪽 버튼 (플레이스 쿠폰)
  },

  /* ─────────────────────────────────────────────────────────────
     11. 화면에 잠깐 뜨는 안내 문구 (보통은 그대로 두셔도 됩니다)
     ───────────────────────────────────────────────────────────── */
  ui: {
    menuOpen: "메뉴 열기",
    menuClose: "메뉴 닫기",
    addressCopied: "주소가 복사되었습니다.",
    addressCopyFailed: "주소를 복사하지 못했습니다. 주소를 길게 눌러 복사해 주세요.",
    lightboxClose: "전단지 닫기",
    modalClose: "자료 닫기",
    modalCloseLabel: "닫기",
    modalError: "자료 내용을 불러오지 못했습니다.",
    externalNote: "새 창에서 열립니다",
  },
};
