/* ==========================================================================
   그림자 시선 — Obsidian Black & Wine-Gold Interactive Showcase Engine
   Zero External CDN · Strict CSP Compliant (zero inline styles or handlers)
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Core 7 Flagship Editorial Items (Alternating Image-Text / Text-Image)
     ------------------------------------------------------------------------ */
  const EDITORIAL_ITEMS = [
    {
      id: "monitor",
      num: "01 · 실시간 관제",
      hrTitle: "회사 서버가 건강한지 한눈에 보는 신호등 지도",
      hrDesc: "수십 대 서버를 매시간 일일이 접속해 확인하던 번거로움을 없앴습니다. 정상은 초록, 주의는 노랑, 위험은 빨강, 점검 중지는 회색으로 분리해 누구나 1초 만에 이상을 파악합니다.",
      hrPoint: "점검 중지 장비를 회색으로 따로 분리해 불필요한 오탐 피로도를 줄이고, 정시 보고 문구까지 버튼 한 번에 복사합니다.",
      techTitle: "실시간 다중 서버 벌집 관제 & 자동 보고 엔진",
      techDesc: "다중 수집기 폴링과 접속 게이트웨이 응답 지연 감시를 외부 패키지 0개로 구현했습니다. 정상·주의·경고·미수집(회색) 4단계 상태를 육각형 밀집 지도로 시각화합니다.",
      techPoint: "복합 인덱스 조회 최적화 · 지수 백오프 폴링 · 허용 대역 화이트리스트(SSRF 차단) · 권한 계정 커널 분리",
      slides: [
        { src: "assets/img/monitor-honeycomb.webp", label: "16대 서버 실시간 신호등 벌집 지도" },
      ],
      problem: "서버와 접속 관문을 매시간 여러 콘솔에서 따로 확인해야 했고, 점검 중인 장비도 경고로 떠서 야간 피로도가 컸습니다.",
      design: "한눈에 밀집 상태를 읽는 육각형 신호등 지도와 회색 중지 상태 분리, 클릭 한 번의 자동 보고 문구 생성기를 결합했습니다.",
      result: "이상 징후 파악 시간을 수초로 줄이고, 매일 반복되던 정시 보고 작성 공수를 대폭 단축했습니다.",
      sandboxApp: "monitor",
    },
    {
      id: "cmdb",
      num: "02 · 장비 · 주소 지도",
      hrTitle: "전산실 장비 위치와 인터넷 주소(IP)를 보는 시각 지도",
      hrDesc: "담당자마다 다르게 저장해 꼬이던 엑셀 대장을 전산실 랙 그림과 주소 지도로 바꿨습니다. 빈 칸 찾기와 보안 인증서 만료 사전 알림까지 자동으로 챙겨줍니다.",
      hrPoint: "사용률이 85%를 넘은 주소 구역과 만료가 다가온 보안 인증서를 미리 알려주어 서비스 중단 사고를 예방합니다.",
      techTitle: "42U 전·후면 랙 실장도 · 계층 주소 맵 · 만료 스캐너",
      techDesc: "전산실 랙 공간(전/후면), 254칸 주소 사용률 히트맵, 인증서·라이선스 만료 자동 스캐너, 대용량 엑셀 지연 파싱 임포터를 하나로 통합했습니다.",
      techPoint: "단일 시트 지연 파싱(15MB) · 500건 청크 조회 · 동시 수정 충돌 방어(낙관적 락 409) · 스캔 안전 상한",
      slides: [
        { src: "assets/img/cmdb-rack.webp", label: "전산실 42칸 장비 랙 위치 지도" },
        { src: "assets/img/cmdb-ipam.webp", label: "254칸 인터넷 주소(IP) 사용 현황 지도" },
      ],
      problem: "복제된 엑셀 파일 때문에 주소가 중복 할당되거나, 전산실에 직접 들어가 빈 칸을 확인해야 하는 비효율이 반복되었습니다.",
      design: "실제 전산실 랙 구조를 그대로 그린 비교 지도와 254칸 주소 히트맵, 만료 자동 알림을 한 화면에 연결했습니다.",
      result: "장비 이설·신규 할당 시 충돌과 인증서 만료 누락 위험을 구조적으로 차단했습니다.",
      sandboxApp: "rack",
    },
    {
      id: "weekly",
      num: "03 · 보고서 자동화",
      hrTitle: "매주 하던 주간보고서를 자동으로 모아주는 도구",
      hrDesc: "매주 팀원들의 엑셀·문서를 복사해 합치던 반복 작업을 없앴습니다. 작업 보드와 장비 현황을 자동으로 끌어오고, 지난주 미완료 업무도 빠짐없이 이어집니다.",
      hrPoint: "담당자 작성 완료 현황을 실시간으로 확인하고, 버튼 한 번으로 A4 인쇄본과 공식 엑셀 파일로 바로 발행합니다.",
      techTitle: "교차 서비스 연동 주간보고 자동 취합 & 공식 서식 발행",
      techDesc: "작업 보드·장비 대장과 읽기 전용으로 연동해 정기 회차를 자동 생성합니다. 외부 라이브러리 없이 표준 모듈만으로 공식 서식 엑셀과 A4 가로 인쇄 조판을 생성합니다.",
      techPoint: "읽기/쓰기 요청 분리 · 미래 회차 전용 전파(과거 발행본 무결성 보존) · 엑셀 수식 인젝션 방어",
      slides: [
        { src: "assets/img/weekly-report.webp", label: "정기 주간보고서 자동 취합 · 발행 화면" },
      ],
      problem: "매주 여러 팀원의 보고 내용을 수동으로 복붙하느라 서식이 깨지고 미완료 과제가 누락되는 일이 잦았습니다.",
      design: "정기 회차 자동 생성, 전주 미완료 자동 승계, 작업 보드 1클릭 반영, 인쇄·엑셀 즉시 출력을 하나로 묶었습니다.",
      result: "매주 소요되던 보고서 취합 시간을 획기적으로 줄이면서도 과거 보고 이력을 안전하게 보존합니다.",
      sandboxApp: null,
    },
    {
      id: "kanban",
      num: "04 · 협업 · 일정 통합",
      hrTitle: "팀 업무 진행과 일정을 한눈에 보는 작업 보드 · 달력",
      hrDesc: "외부 클라우드 협업 툴을 쓰기 어려운 보안 환경에서도 드래그 작업 보드, 막대 일정표, 통합 월간 달력으로 팀 전체의 할 일과 휴가·작업 일정을 한눈에 맞춥니다.",
      hrPoint: "개인 비공개 메모는 안전하게 숨기면서, 팀 작업 마감일·인증서 만료일·점심 모임까지 한 달력에 겹쳐 봅니다.",
      techTitle: "이중 워크스페이스 칸반 · 3단계 일정표 · 연합 달력 허브",
      techDesc: "개인/공용 분리 작업 보드, 3단계 계층 일정표(1페이지 PDF 출력), 타 서비스 일정을 읽기 전용으로 중첩하는 통합 달력 엔진을 구축했습니다.",
      techPoint: "비공개 메모 서버 응답 키 제거 격리 · 트랜잭션 내부 권한 재검증 · 비동기 동기화 큐 · 최근 90일 완료 필터",
      slides: [
        { src: "assets/img/kanban-board.webp", label: "팀 업무 진행 상태 보드" },
        { src: "assets/img/kanban-gantt.webp", label: "3단계 계층 일정 막대 타임라인" },
        { src: "assets/img/calendar-view.webp", label: "팀 일정 · 작업 · 만료일 통합 달력" },
      ],
      problem: "작업 일정은 메모에, 인증서 만료는 대장에, 휴가는 메일에 흩어져 있어 일정이 겹쳐도 미리 알기 어려웠습니다.",
      design: "보드·일정표·월간 달력을 서로 자동 연동하고, 공용 화면에서는 개인 비공개 메모가 아예 전송되지 않게 격리했습니다.",
      result: "외부 유료 협업 도구 없이도 팀 전체의 진척률과 일정 충돌 위험을 실시간으로 관리할 수 있게 되었습니다.",
      sandboxApp: null,
    },
    {
      id: "warroom",
      num: "05 · 장애 대응 · 지식 백과",
      hrTitle: "대규모 장애 때 수백 명을 지휘하는 상황실과 대응 백과",
      hrDesc: "갑작스러운 전산 장애가 터졌을 때 누가 누구에게 연락했는지 카톡방에서 뒤섞이지 않게 실시간 선점 상황실을 만들고, 해결 노하우는 검색 가능한 백과로 쌓았습니다.",
      hrPoint: "중요 우선 지원 대상자를 먼저 안내하고, 장애 기록에 섞인 비밀번호·인증키는 저장 순간 자동으로 가려줍니다.",
      techTitle: "대규모 장애 1-Page 실시간 상황실 & 자동 마스킹 지식고",
      techDesc: "초성 검색·1.5초 증분 동기화·동시 선점 충돌 방어(409)를 갖춘 장애 지휘 상황실과, 선형 시간 개인키 마스킹(ReDoS 차단)이 적용된 장애 조치 지식고입니다.",
      techPoint: "1.5초 델타 동기화 · 낙관적 락 409 · O(N) 선형 비밀정보 마스킹 · 90일 장애 신호등 히트맵",
      slides: [
        { src: "assets/img/warroom-dashboard.webp", label: "대규모 전산 장애 1페이지 실시간 상황실" },
        { src: "assets/img/incidents-kb.webp", label: "90일 장애 신호등 & 표준 대응 지식 백과" },
      ],
      problem: "대규모 장애 시 중복 통화 혼선이 컸고, 조치 기록을 공유할 때 실수로 비밀번호나 인증키가 노출될 위험이 있었습니다.",
      design: "5단계 복구 현황판·실시간 통화 선점·문자 자동 복사와 더불어, 장애 백과 저장 시 민감정보를 강제 마스킹하게 설계했습니다.",
      result: "복구 골든타임을 단축하고, 담당자가 바뀌어도 누구나 3초 검색으로 표준 대응 절차를 실행할 수 있습니다.",
      sandboxApp: "security",
    },
    {
      id: "request",
      num: "06 · 신청 · 결재 · 상담",
      hrTitle: "업무 PC 신청·결재부터 직원 상담까지 한 창구에서",
      hrDesc: "공문과 엑셀을 메일로 주고받던 업무 PC 신청·사양 변경을 5단계 전자결재로 통합했습니다. 상담 창구에서는 사번만 치면 과거 문의와 비슷한 해결책을 추천해 줍니다.",
      hrPoint: "서로 다른 보안 구역이 섞이는 신청 실수를 버튼 누르기 전에 막아주고, 처리가 끝나면 장비 대장까지 자동 갱신됩니다.",
      techTitle: "보안 구역 교차 차단 전자결재 포탈 & 스마트 추천 상담 데스크",
      techDesc: "구역별 교차 신청 서버 차단(400), 5단계 결재선, 수정·삭제 불가 감사원장과 전문 검색 기반 유사 증상 자동 추천 상담 플랫폼을 연동했습니다.",
      techPoint: "구역 교차 코드 레벨 차단 · 위변조 방지 DB 트리거 · 1,000행 스트리밍 내보내기 · 락 외부 암호 검증",
      slides: [
        { src: "assets/img/srm-home.webp", label: "보유 업무 PC 확인 · 구역별 통합 신청 홈" },
        { src: "assets/img/voc-desk.webp", label: "사번 자동조회 · 과거 해결책 추천 상담 데스크" },
      ],
      problem: "양식 오타와 구역 혼선으로 보완 메일이 여러 번 오갔고, 반복되는 직원 문의에 매번 처음부터 조사해야 했습니다.",
      design: "보유 PC 자동 불러오기, 구역 불일치 사전 차단, 5단계 결재 자동 반영, 과거 유사 증상 추천 기능을 하나로 연결했습니다.",
      result: "신청부터 승인·반영·상담 이력 관리까지 누락 없는 표준 업무 흐름을 완성했습니다.",
      sandboxApp: "request",
    },
    {
      id: "portal",
      num: "07 · 통합 홈 · 사내 문화 · 보안",
      hrTitle: "매일 켜고 싶은 통합 홈, 사내 맛집, 엿보기 방지 연락망",
      hrDesc: "13개 업무 도구를 로그인 한 번으로 넘나드는 통합 홈에 계절별 디자인 테마와 사내 맛집·점심 모임 기능을 더해 매일 찾고 싶은 공간으로 만들었습니다.",
      hrPoint: "비상연락망은 평상시 번호를 흐리게 가려 엿보기를 막고, 권한이 사라지면 모든 서비스에서 즉시 자동 로그아웃됩니다.",
      techTitle: "단일 인증(SSO) 통합 허브 · 6종 시즌 테마 · 프라이버시 관제 보드",
      techDesc: "13개 독립 서비스를 단일 슈퍼바이저로 관리하고, 2단계 파생키 인증·전역 즉시 세션 회수·서버사이드 번호 마스킹·순수 CSS/SVG 6계절 테마를 통합 적용했습니다.",
      techPoint: "2단계 파생키 격리 인증 · 전역 2.5초 내 세션 회수 · 서버 응답 마스킹 + 화면 블러 · 무GPU 호환 테마",
      slides: [
        { src: "assets/img/portal-theme.webp", label: "계절 감성을 담은 통합 포털 홈 (크리스마스 테마)" },
        { src: "assets/img/portal-home.webp", label: "한눈에 보는 기본 통합 포털 홈" },
        { src: "assets/img/lunch-board.webp", label: "회사 주변 맛집 도감 & 점심 모임 모집" },
        { src: "assets/img/emergency-contacts.webp", label: "초성 검색 & 화면 엿보기 방지 비상연락망" },
      ],
      problem: "업무 사이트마다 주소와 계정이 달라 불편했고, 딱딱한 화면 때문에 직원들이 꼭 필요할 때만 접속했습니다.",
      design: "단일 로그인 허브와 계절 테마, 점심 모임 알림, 개인정보 보호가 기본 내장된 보안 비상연락망을 자연스럽게 통합했습니다.",
      result: "보안 수준을 금융 규제 기준까지 끌어올리면서도 구성원 모두가 매일 즐겁게 쓰는 사내 플랫폼이 되었습니다.",
      sandboxApp: "culture",
    },
  ];

  /* ------------------------------------------------------------------------
     2. 4 Companion Included Tools (Completing the 16 Pure Ops Tools)
     ------------------------------------------------------------------------ */
  const COMPANION_TOOLS = [
    {
      id: "vault",
      kicker: "보안 금고",
      title: "비밀번호 안전 금고",
      hrDesc: "중요한 서버 관리자 비밀번호를 브라우저 안에서 직접 암호화해 보관하고, 승인된 시간 동안만 열람합니다.",
      techDesc: "브라우저 WebCrypto AES-256-GCM 종단간 암호화, 추출 불가 키 격리, 시간 제한 열람 승인 및 변경 이력을 구현했습니다.",
      img: null,
      problem: "공용 관리자 비밀번호가 문서나 메모로 공유되어 유출 및 변경 추적 불가 위험이 있었습니다.",
      design: "서버조차 원본을 볼 수 없는 브라우저 내 종단간 암호화와 시간 제한 승인 절차를 적용했습니다.",
      result: "외부 유료 보안 솔루션 없이 안전한 사내 자격증명 관리 체계를 마련했습니다.",
    },
    {
      id: "validator",
      kicker: "사전 검증",
      title: "서버 업데이트 사전 점검기",
      hrDesc: "서버를 업데이트하기 전, 운영 중인 PC에 흔적을 남기지 않고 문제가 생길지 미리 자동으로 검사합니다.",
      techDesc: "FastAPI 기반 무흔적(Zero-Footprint) 호환성 자동 검증 콘솔로 드라이버 이상·네트워크 오류를 PASS/WARN/FAIL로 판정합니다.",
      img: "assets/img/xen-validator.webp",
      problem: "대규모 패치 전 수십 대 PC의 호환성을 일일이 수동 점검하기 어렵고 테스트 도구가 운영 환경을 오염시킬 우려가 있었습니다.",
      design: "인메모리 무흔적 검증 파이프라인과 실서버 없이 시험할 수 있는 모의 시뮬레이션 모드를 구축했습니다.",
      result: "업데이트 후 발생할 수 있는 호환성 장애를 사전에 100% 걸러낼 수 있게 되었습니다.",
    },
    {
      id: "feedback",
      kicker: "현장 소통",
      title: "사내 개선 투표 보드",
      hrDesc: "직원들의 불편 사항을 투표 보드로 모아 우선순위를 정하고, 반영 결과를 버전별 안내로 공유합니다.",
      techDesc: "공개 로드맵형 투표 보드, AI 개발용 컨텍스트 프롬프트 1클릭 생성, 작업 보드 2단계 선점 연동을 구현했습니다.",
      img: "assets/img/feedback-board.webp",
      problem: "구두나 메신저로 들어온 개선 요청이 누락되거나 반영 여부를 요청자가 알기 어려웠습니다.",
      design: "공감 투표 → 검토 → 작업 보드 전환 → 패치노트 발행까지 한눈에 추적하는 공개 보드를 만들었습니다.",
      result: "현장 의견이 실제 기능 개선으로 이어지는 선순환 문화를 정착시켰습니다.",
    },
    {
      id: "switch",
      kicker: "모던 웹",
      title: "네트워크 스위치 대시보드",
      hrDesc: "네트워크 장비의 48개 포트 연결 상태와 트래픽 추이를 모던 웹 차트로 직관적으로 확인합니다.",
      techDesc: "React 19 · TypeScript · Tailwind v4 · TanStack · Recharts · PostgreSQL 기반으로 구축한 모던 풀스택 대시보드입니다.",
      img: null,
      problem: "명령어 화면으로만 확인하던 스위치 포트 상태와 장애 이력을 시각적으로 빠르게 파악할 도구가 필요했습니다.",
      design: "48포트 실시간 상태 매트릭스와 시계열 트래픽 차트, 타입 안전한 서버-클라이언트 구조를 설계했습니다.",
      result: "폐쇄망 경량 스택뿐 아니라 최신 React·TypeScript 모던 풀스택 역량까지 폭넓게 증명했습니다.",
    },
  ];

  /* ------------------------------------------------------------------------
     3. Before & After Comparison Scenarios
     ------------------------------------------------------------------------ */
  const BA_SCENARIOS = [
    {
      beforeBadge: "기존 · 수동 점검 엑셀 & 메모장",
      afterBadge: "구축 후 · 서버 신호등 지도",
      afterImg: "assets/img/monitor-honeycomb.webp",
      note: "매시간 여러 화면을 돌며 수동으로 적던 서버 점검이, 색상 신호등과 1클릭 보고 문구로 바뀌었습니다.",
      rows: [
        ["서버 #01~04", "직접 접속해 CPU 확인 중...", "15분 소요"],
        ["서버 #05", "점검 중지인지 경고인지 헷갈림", "오탐 혼동"],
        ["서버 #07", "느리다는 연락 받고 뒤늦게 발견", "대응 지연"],
        ["정시 보고", "메모장 복사해서 메신저 수동 입력", "반복 피로"],
      ],
    },
    {
      beforeBadge: "기존 · 버전 꼬인 엑셀 장비·주소 대장",
      afterBadge: "구축 후 · 전산실 랙 & 주소 지도",
      afterImg: "assets/img/cmdb-rack.webp",
      note: "담당자마다 다르게 저장된 엑셀 대신, 실제 전산실 랙 그림과 주소 지도로 충돌을 없앴습니다.",
      rows: [
        ["주소 대장", "파일이 5개 버전으로 제각각", "주소 충돌"],
        ["전산실 랙", "빈 자리가 몇 칸인지 직접 확인", "현장 이동"],
        ["보안 인증서", "만료일 누락으로 급하게 교체", "중단 위험"],
        ["자산 합계", "엑셀 수식 깨짐(#REF!)", "재집계"],
      ],
    },
    {
      beforeBadge: "기존 · 단톡방·전화 혼선 장애 대응",
      afterBadge: "구축 후 · 1페이지 실시간 장애 상황실",
      afterImg: "assets/img/warroom-dashboard.webp",
      note: "대규모 장애 시 중복 통화와 우선순위 누락을 없애고, 한 화면에서 실시간으로 복구를 지휘합니다.",
      rows: [
        ["단체 채팅", "누가 이 분께 전화하셨나요?", "중복 연락"],
        ["우선 지원", "중요 마감 담당자 연락 누락", "민원 발생"],
        ["종료 집계", "몇 대가 꺼졌는지 수동 카운트", "복구 지체"],
        ["사후 보고", "채팅 내역 뒤져 보고서 재작성", "이중 업무"],
      ],
    },
    {
      beforeBadge: "기존 · 매주 복붙하는 주간보고서",
      afterBadge: "구축 후 · 자동 취합 주간보고서",
      afterImg: "assets/img/weekly-report.webp",
      note: "작업 보드와 장비 현황을 자동으로 끌어와 매주 2시간 걸리던 보고서 취합을 10분으로 줄였습니다.",
      rows: [
        ["팀원 취합", "메일 본문 복사·글꼴 깨짐 수정", "서식 재편집"],
        ["미완료 건", "지난주 숙제 깜빡하고 누락", "추적 단절"],
        ["장비 수량", "다른 파일 보며 수기 재입력", "오타 위험"],
        ["파일 발행", "문서·PDF·엑셀 따로따로 저장", "매주 2시간"],
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     4. 4 Concise FAQ Items
     ------------------------------------------------------------------------ */
  const FAQ_ITEMS = [
    {
      q: "인터넷이 안 되는 환경에서도 정말 설치해서 쓸 수 있나요?",
      a: "네. 외부 유료 프로그램이나 인터넷 다운로드 없이 서버에 기본으로 들어있는 기능만으로 5분 안에 설치·실행되도록 만들었습니다. 보안이 엄격한 기업 내부망에서도 바로 운영할 수 있습니다.",
    },
    {
      q: "이 많은 기능을 정말 혼자서 기획하고 만드신 건가요?",
      a: "네. 현업에서 매일 부딪히던 불편을 직접 정리하고, AI 개발 도구를 체계적으로 활용해 설계·화면·보안·테스트까지 1인으로 완성했습니다. 단순히 코드만 짜는 것이 아니라 '쓰는 사람이 편한 구조'를 끝까지 다듬는 데 집중했습니다.",
    },
    {
      q: "실제 회사 정보나 내부망 내용이 들어가 있지는 않나요?",
      a: "단 한 건도 없습니다. 위 체험관과 17장의 실제 구동 화면은 모두 원본과 완전히 분리된 테스트 환경에서 가상의 조직(샘플그룹), 가상의 구역(A~D구역), 문서 표준 테스트 주소(192.0.2.x)로만 구성해 자동 보안 검사를 통과했습니다.",
    },
    {
      q: "IT 운영/인프라 엔지니어와 AI 개발자 역할을 함께 지향하시는 이유가 있나요?",
      a: "인프라와 운영 현장의 실제 문제를 몸으로 알고 있기 때문에, 겉만 화려한 AI가 아니라 '당장 직원과 운영팀의 시간을 아껴주는 실용적인 자동화·AI 도구'를 가장 빠르고 정확하게 만들 수 있기 때문입니다.",
    },
  ];

  /* ------------------------------------------------------------------------
     5. Full Interactive Sandbox State (5 Complete Apps!)
     ------------------------------------------------------------------------ */
  function createInitialSandboxState() {
    return {
      activeApp: "request", // request | monitor | rack | security | culture
      // App 1: Full PC Request & 5-Step Approval
      reqRole: "USER", // USER | APPROVER | OPERATOR | ADMIN
      reqForm: { cat: "사양 변경", zone: "A구역(일반업무)", pcId: "PC-A-01", spec: "16코어 / 32GB로 증설", reason: "대용량 데이터 분석 작업" },
      reqErr: "",
      reqOk: "",
      adminChartMode: "monthly", // daily | monthly | quarter
      tamperMsg: "",
      pcs: [
        { id: "PC-A-01", zone: "A구역(일반업무)", ip: "192.0.2.101", cpu: "8코어", ram: "16GB", disk: "200GB" },
        { id: "PC-B-02", zone: "B구역(외부접속)", ip: "198.51.100.102", cpu: "4코어", ram: "8GB", disk: "120GB" },
        { id: "PC-C-03", zone: "C구역(전용업무)", ip: "203.0.113.103", cpu: "4코어", ram: "16GB", disk: "150GB" },
        { id: "PC-D-04", zone: "D구역(개발·테스트)", ip: "192.0.2.104", cpu: "16코어", ram: "32GB", disk: "500GB" },
      ],
      requests: [
        { id: "REQ-101", cat: "사양 변경", zone: "A구역(일반업무)", pcId: "PC-A-01", detail: "메모리 16GB → 32GB 증설", requester: "홍길동 대리", step: 1, status: "결재 대기", note: "" },
        { id: "REQ-102", cat: "신규 발급", zone: "D구역(개발·테스트)", pcId: "신규 배정", detail: "AI 분석 테스트용 PC 발급", requester: "이서연 책임", step: 3, status: "반영 대기", note: "부서·팀장 승인 완료" },
        { id: "REQ-100", cat: "팀 폴더", zone: "A구역(일반업무)", pcId: "공용폴더", detail: "신규 프로젝트 공용폴더 쓰기 권한", requester: "김민준 선임", step: 5, status: "완료", note: "반영 및 알림 발송 완료" },
      ],
      audits: [
        { ts: "2026-12-30 14:12", actor: "운영 담당자", msg: "REQ-100 반영 완료 · 권한 자동 갱신 (수정 불가 기록)" },
        { ts: "2026-12-30 13:45", actor: "부서 승인자", msg: "REQ-102 승인 완료 → 운영팀 전달" },
        { ts: "2026-12-30 11:20", actor: "홍길동 대리", msg: "REQ-101 사양 변경 상신 (구역 일치 검증 통과)" },
      ],

      // App 2: Live Server Honeycomb Monitor
      warnTh: 70,
      errTh: 85,
      selHostIdx: 6,
      hosts: [
        { id: "SRV-A-01", cpu: 34, vms: 28, off: false }, { id: "SRV-A-02", cpu: 42, vms: 31, off: false },
        { id: "SRV-A-03", cpu: 29, vms: 22, off: false }, { id: "SRV-A-04", cpu: 52, vms: 34, off: false },
        { id: "SRV-A-05", cpu: 75, vms: 39, off: false }, { id: "SRV-A-06", cpu: 39, vms: 27, off: false },
        { id: "SRV-A-07", cpu: 91, vms: 42, off: false }, { id: "SRV-A-08", cpu: 45, vms: 30, off: false },
        { id: "SRV-A-09", cpu: 32, vms: 24, off: false }, { id: "SRV-A-10", cpu: 62, vms: 35, off: false },
        { id: "SRV-A-11", cpu: 73, vms: 37, off: false }, { id: "SRV-A-12", cpu: 30, vms: 25, off: false },
        { id: "SRV-A-13", cpu: 48, vms: 29, off: false }, { id: "SRV-A-14", cpu: 36, vms: 26, off: false },
        { id: "SRV-A-15", cpu: 0, vms: 0, off: true },    { id: "SRV-A-16", cpu: 44, vms: 30, off: false },
      ],

      // App 3: Rack & IP Map
      rackSlots: [
        { u: "42U", dev: "코어 네트워크 스위치 #1", owner: "박지훈", used: true },
        { u: "40U", dev: "경계 보안 방화벽 #1", owner: "최유진", used: true },
        { u: "38U", dev: "경계 보안 방화벽 #2", owner: "최유진", used: true },
        { u: "36U", dev: "", owner: "", used: false },
        { u: "34U", dev: "", owner: "", used: false },
        { u: "32U", dev: "통합 운영 포털 서버 #1", owner: "김민준", used: true },
        { u: "30U", dev: "업무 신청·결재 서버 #2", owner: "김민준", used: true },
        { u: "28U", dev: "", owner: "", used: false },
        { u: "26U", dev: "공용 데이터베이스 주서버", owner: "이서연", used: true },
        { u: "24U", dev: "공용 올플래시 스토리지", owner: "이서연", used: true },
      ],
      selRackIdx: 5,
      highlightFree: false,
      ips: Array.from({ length: 32 }, (_, i) => ({
        ip: `192.0.2.${i + 1}`,
        used: i < 23,
        host: i < 23 ? `node-${String(i + 1).padStart(2, "0")}` : "",
      })),

      // App 4: Chosung Emergency Contacts & Log Masker
      contactQuery: "",
      contactAdmin: false,
      contacts: [
        { name: "김민준", role: "정", area: "서버 · 가상PC", team: "샘플테크", phone: "010-0000-1002", masked: "010-****-1002" },
        { name: "이서연", role: "정", area: "스토리지 · DB", team: "샘플테크", phone: "010-0000-1003", masked: "010-****-1003" },
        { name: "박지훈", role: "정", area: "네트워크 · 스위치", team: "샘플테크", phone: "010-0000-1004", masked: "010-****-1004" },
        { name: "최유진", role: "정", area: "보안 · 방화벽", team: "샘플테크", phone: "010-0000-1005", masked: "010-****-1005" },
        { name: "정하은", role: "정", area: "업무PC 지원", team: "샘플A사", phone: "010-0000-2001", masked: "010-****-2001" },
        { name: "오승훈", role: "부", area: "업무PC 지원", team: "샘플A사", phone: "010-0000-2002", masked: "010-****-2002" },
      ],
      logInput: [
        "2026-12-30 ERROR api_token=" + ["sk", "demo992817263544112233"].join("-"),
        "-----" + "BEGIN PRIVATE KEY" + "-----",
        "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC",
        "-----" + "END PRIVATE KEY" + "-----",
        "Host 192.0.2.14 db_pass=SamplePass!2026",
      ].join("\n"),

      // App 5: Culture, Lunch & 6-Season Themes
      season: "christmas",
      pickedRestId: null,
      restaurants: [
        { id: 1, name: "을지로 칼국수 본점", tag: "한식 · 도보 3분", likes: 18, joined: false, members: 3, max: 4, party: "비 오는 날 칼국수 N빵 (12:00)" },
        { id: 2, name: "도쿄 카츠야", tag: "일식 · 도보 5분", likes: 14, joined: true, members: 4, max: 6, party: "배포 기념 점심 번개 (11:40)" },
        { id: 3, name: "아로마 로스터리 카페", tag: "커피 · 도보 1분", likes: 22, joined: false, members: 2, max: 6, party: "식후 커피 한 잔 룰렛 (13:10)" },
      ],
    };
  }

  let sb = createInitialSandboxState();
  const appState = {
    view: "hr",
    theme: "dark",
    baIdx: 0,
    edSlideIdx: {},
    lbSlides: [],
    lbIdx: 0,
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function el(tag, cls, txt) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }

  function toast(msg) {
    const host = document.getElementById("toast-host");
    if (!host) return;
    const t = el("div", "toast-msg", msg);
    host.appendChild(t);
    window.setTimeout(() => t.remove(), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => toast(`${label} 복사 완료`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.className = "skip-link";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      toast(`${label} 복사 완료`);
    } catch (_e) {
      toast(`${label}: ${text}`);
    }
    ta.remove();
  }

  const CHO = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  function toChosung(str) {
    let out = "";
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i) - 0xac00;
      if (code >= 0 && code <= 11171) out += CHO[Math.floor(code / 588)];
      else out += str[i];
    }
    return out;
  }

  function maskLogLinear(raw) {
    const lines = String(raw || "").split("\n");
    const out = [];
    let inPem = false;
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      if (ln.includes("-----BEGIN ") && ln.includes("PRIVATE KEY-----")) {
        inPem = true;
        out.push("[***개인키 원문 자동 가림 처리***]");
        continue;
      }
      if (inPem) {
        if (ln.includes("-----END ") && ln.includes("PRIVATE KEY-----")) inPem = false;
        continue;
      }
      out.push(
        ln
          .replace(/(password|passwd|db_pass|secret|token|api_token|api_key)\s*[:=]\s*[^\s,;]+/gi, "$1=[***자동 가림***]")
          .replace(/\bsk-[A-Za-z0-9]{10,}\b/g, "[***API 키 자동 가림***]")
      );
    }
    return out.join("\n");
  }

  function svgFrom(markup) {
    const doc = new DOMParser().parseFromString(markup.trim(), "image/svg+xml");
    return document.importNode(doc.documentElement, true);
  }

  /* ------------------------------------------------------------------------
     View Mode (HR Easy <-> Tech Deep Dive) & Theme
     ------------------------------------------------------------------------ */
  function applyViewMode(mode) {
    appState.view = mode === "tech" ? "tech" : "hr";
    document.documentElement.dataset.view = appState.view;

    const bHr = document.getElementById("btn-view-hr");
    const bTech = document.getElementById("btn-view-tech");
    bHr.classList.toggle("is-active", appState.view === "hr");
    bTech.classList.toggle("is-active", appState.view === "tech");
    bHr.setAttribute("aria-pressed", String(appState.view === "hr"));
    bTech.setAttribute("aria-pressed", String(appState.view === "tech"));

    const hTitle = document.getElementById("hero-title");
    const hSub = document.getElementById("hero-sub");
    if (appState.view === "hr") {
      hTitle.textContent = "";
      hTitle.append(
        document.createTextNode("엑셀과 메일로 흩어진 사내 IT 업무를,"),
        document.createElement("br"),
        el("span", "gold-text", "누구나 1분 만에 쓰는 하나의 웹 플랫폼"),
        document.createTextNode("으로 만들었습니다.")
      );
      hSub.textContent = "";
      hSub.append(
        document.createTextNode("서버 상태 확인부터 장비 위치 지도, 주간보고, 업무 PC 신청·결재, 장애 대응, 사내 맛집 소통까지 — 직접 기획하고 끝까지 완성한 "),
        el("strong", "", "16개 사내 운영 도구"),
        document.createTextNode("를 아래에서 바로 눌러보실 수 있습니다.")
      );
    } else {
      hTitle.textContent = "";
      hTitle.append(
        document.createTextNode("외부 의존성 0개 · Python 표준 라이브러리와 SQLite WAL로 "),
        document.createElement("br"),
        el("span", "gold-text", "16개 폐쇄망 운영 도구 생태계"),
        document.createTextNode("를 설계·구축했습니다.")
      );
      hSub.textContent = "";
      hSub.append(
        document.createTextNode("단일 인증(SSO) 게이트웨이, 2단계 파생키 격리, Strict CSP, 위변조 차단 감사원장, 동시성 제어, React 19·FastAPI 확장 도구까지 — "),
        el("strong", "", "22만 줄+ 실전 운영 코드"),
        document.createTextNode("를 AI 워크플로로 1인 설계·구현했습니다.")
      );
    }

    renderEditorial();
    renderCompanions();
  }

  function applyTheme(theme) {
    appState.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = appState.theme;
    const lbl = document.getElementById("theme-label");
    if (lbl) lbl.textContent = appState.theme === "dark" ? "밝게" : "어둡게";
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", String(appState.theme === "dark"));
    try {
      localStorage.setItem("shadow_luxury_theme", appState.theme);
    } catch (_e) {}
  }

  /* ------------------------------------------------------------------------
     FULL 5-APP LIVE INTERACTIVE SANDBOX
     ------------------------------------------------------------------------ */
  function renderSandbox() {
    document.querySelectorAll(".sb-app-tab").forEach((t) => {
      const act = t.dataset.app === sb.activeApp;
      t.classList.toggle("is-active", act);
      t.setAttribute("aria-selected", String(act));
    });

    const host = document.getElementById("sb-workspace");
    if (!host) return;
    host.textContent = "";

    if (sb.activeApp === "request") renderAppRequest(host);
    else if (sb.activeApp === "monitor") renderAppMonitor(host);
    else if (sb.activeApp === "rack") renderAppRack(host);
    else if (sb.activeApp === "security") renderAppSecurity(host);
    else renderAppCulture(host);
  }

  /* --- APP 1: Full 4-Role PC Request & 5-Step Approval --- */
  function renderAppRequest(host) {
    const pendingApprove = sb.requests.filter((r) => r.step === 1 && r.status !== "반려").length;
    const pendingApply = sb.requests.filter((r) => r.step === 3 && r.status !== "반려").length;

    const rolesBar = el("div", "sb-subtabs");
    [
      { id: "USER", label: "신청 직원 (내 PC · 신청)", badge: sb.pcs.length },
      { id: "APPROVER", label: "부서 승인자 (결재함)", badge: pendingApprove },
      { id: "OPERATOR", label: "운영 담당자 (실무 반영)", badge: pendingApply },
      { id: "ADMIN", label: "관리자 (통계 차트 · 변경 기록)", badge: sb.audits.length },
    ].forEach((r) => {
      const b = el("button", "sb-pill-btn" + (sb.reqRole === r.id ? " is-active" : ""));
      b.type = "button";
      b.appendChild(el("span", "", r.label));
      b.appendChild(el("span", "sb-badge tabular-nums", r.badge));
      b.addEventListener("click", () => {
        sb.reqRole = r.id;
        sb.reqErr = "";
        sb.reqOk = "";
        renderSandbox();
      });
      rolesBar.appendChild(b);
    });
    host.appendChild(rolesBar);

    const STEP_NAMES = ["1. 부서 승인", "2. 실무 확인", "3. 팀장 검토", "4. 운영 반영", "5. 최종 완료"];

    if (sb.reqRole === "USER") {
      const grid = el("div", "sb-grid-2");

      // Left: My PCs
      const p1 = el("div", "sb-panel");
      p1.appendChild(el("h4", "", "내가 사용 중인 업무용 PC (4개 보안 구역 분리)"));
      p1.appendChild(el("p", "sb-help", "아래 [사양 변경]을 누르면 오른쪽 신청서에 내 PC 정보가 자동으로 채워집니다."));
      const cards = el("div", "pc-cards");
      sb.pcs.forEach((pc) => {
        const c = el("div", "pc-card");
        const top = el("div", "pc-card-top");
        top.appendChild(el("strong", "", pc.id));
        top.appendChild(el("span", "zone-tag", pc.zone));
        c.appendChild(top);
        c.appendChild(el("div", "pc-spec tabular-nums", `주소: ${pc.ip} · ${pc.cpu} / ${pc.ram} / ${pc.disk}`));
        const acts = el("div", "pc-actions");
        const cp = el("button", "btn btn-outline btn-xs", "주소 복사");
        cp.type = "button";
        cp.addEventListener("click", () => copyText(pc.ip, `${pc.id} 주소`));
        const chg = el("button", "btn btn-gold btn-xs", "사양 변경 신청");
        chg.type = "button";
        chg.addEventListener("click", () => {
          sb.reqForm.cat = "사양 변경";
          sb.reqForm.pcId = pc.id;
          sb.reqForm.zone = pc.zone;
          sb.reqErr = "";
          sb.reqOk = `${pc.id} 정보가 오른쪽 신청서에 자동 입력되었습니다. (다른 구역으로 바꿔서 차단 테스트도 해보세요!)`;
          renderSandbox();
        });
        acts.append(cp, chg);
        c.appendChild(acts);
        cards.appendChild(c);
      });
      p1.appendChild(cards);
      grid.appendChild(p1);

      // Right: Request Form + Live List
      const p2 = el("div", "sb-panel");
      p2.appendChild(el("h4", "", "간편 신청서 작성 (구역 혼선 자동 차단)"));
      const fGrid = el("div", "form-grid");

      const f1 = el("div", "form-field");
      f1.appendChild(el("label", "", "신청 종류"));
      const sCat = el("select", "form-ctrl");
      ["사양 변경", "신규 발급", "팀 폴더", "인수인계"].forEach((opt) => {
        const o = el("option", "", opt);
        o.value = opt;
        if (opt === sb.reqForm.cat) o.selected = true;
        sCat.appendChild(o);
      });
      sCat.addEventListener("change", () => { sb.reqForm.cat = sCat.value; });
      f1.appendChild(sCat);

      const f2 = el("div", "form-field");
      f2.appendChild(el("label", "", "대상 업무 PC"));
      const sPc = el("select", "form-ctrl");
      sb.pcs.forEach((pc) => {
        const o = el("option", "", `${pc.id} (${pc.zone})`);
        o.value = pc.id;
        if (pc.id === sb.reqForm.pcId) o.selected = true;
        sPc.appendChild(o);
      });
      sPc.addEventListener("change", () => { sb.reqForm.pcId = sPc.value; });
      f2.appendChild(sPc);

      const f3 = el("div", "form-field is-full");
      f3.appendChild(el("label", "", "신청 보안 구역 (PC 소속과 다른 구역을 선택하면 자동 차단됩니다)"));
      const sZone = el("select", "form-ctrl");
      ["A구역(일반업무)", "B구역(외부접속)", "C구역(전용업무)", "D구역(개발·테스트)"].forEach((z) => {
        const o = el("option", "", z);
        o.value = z;
        if (z === sb.reqForm.zone) o.selected = true;
        sZone.appendChild(o);
      });
      sZone.addEventListener("change", () => { sb.reqForm.zone = sZone.value; });
      f3.appendChild(sZone);

      const f4 = el("div", "form-field is-full");
      f4.appendChild(el("label", "", "요청 내용"));
      const inp = el("input", "form-ctrl");
      inp.type = "text";
      inp.value = sb.reqForm.spec;
      inp.addEventListener("input", () => { sb.reqForm.spec = inp.value; });
      f4.appendChild(inp);

      fGrid.append(f1, f2, f3, f4);
      p2.appendChild(fGrid);

      const subBtn = el("button", "btn btn-gold btn-sm", "신청서 상신하기 → 부서 승인자로 전달");
      subBtn.type = "button";
      subBtn.addEventListener("click", () => {
        const pc = sb.pcs.find((x) => x.id === sb.reqForm.pcId);
        if (sb.reqForm.cat === "사양 변경" && pc && pc.zone !== sb.reqForm.zone) {
          sb.reqErr = `자동 차단: ${pc.id}는 [${pc.zone}] 소속입니다. [${sb.reqForm.zone}]으로는 교차 변경할 수 없습니다.`;
          sb.reqOk = "";
        } else {
          const nextId = `REQ-${103 + sb.requests.length}`;
          sb.requests.unshift({
            id: nextId,
            cat: sb.reqForm.cat,
            zone: sb.reqForm.zone,
            pcId: sb.reqForm.pcId,
            detail: sb.reqForm.spec || "표준 요청",
            requester: "그림자 시선 (체험)",
            step: 1,
            status: "결재 대기",
            note: "",
          });
          sb.audits.unshift({ ts: "방금 전", actor: "신청 직원", msg: `${nextId} 상신 완료 (${sb.reqForm.zone} 검증 통과)` });
          sb.reqErr = "";
          sb.reqOk = `${nextId} 상신 완료! 위 [부서 승인자 (결재함)] 탭에서 바로 승인해 보세요.`;
          toast(`${nextId} 신청서가 상신되었습니다.`);
        }
        renderSandbox();
      });
      p2.appendChild(subBtn);

      if (sb.reqErr) p2.appendChild(el("div", "notice-bar notice-err", sb.reqErr));
      if (sb.reqOk) p2.appendChild(el("div", "notice-bar notice-ok", sb.reqOk));
      grid.appendChild(p2);
      host.appendChild(grid);
      return;
    }

    if (sb.reqRole === "APPROVER" || sb.reqRole === "OPERATOR") {
      const isApp = sb.reqRole === "APPROVER";
      const panel = el("div", "sb-panel");
      panel.appendChild(
        el("h4", "", isApp ? "부서 승인자 결재함 (승인 / 반려 체험)" : "운영 담당자 실무 반영함 (1클릭 반영 → 자산·이력 자동 갱신)")
      );
      const list = el("div", "req-list");
      sb.requests.forEach((req) => {
        const row = el("div", "req-row");
        const top = el("div", "req-row-top");
        top.appendChild(el("strong", "", `${req.id} · [${req.cat}] ${req.pcId} — ${req.detail}`));
        top.appendChild(el("span", "zone-tag", `${req.zone} · ${req.status}`));
        row.appendChild(top);

        const steps = el("div", "req-steps");
        STEP_NAMES.forEach((sn, idx) => {
          let cls = "r-step";
          if (req.status === "반려" && idx === req.step - 1) cls += " is-rej";
          else if (idx < req.step) cls += " is-done";
          else if (idx === req.step && req.status !== "반려") cls += " is-now";
          steps.appendChild(el("span", cls, sn));
        });
        row.appendChild(steps);

        const acts = el("div", "pc-actions");
        if (isApp && req.step === 1 && req.status !== "반려") {
          const ok = el("button", "btn btn-gold btn-xs", "✓ 승인 (운영팀 전달)");
          ok.type = "button";
          ok.addEventListener("click", () => {
            req.step = 3;
            req.status = "반영 대기";
            sb.audits.unshift({ ts: "방금 전", actor: "부서 승인자", msg: `${req.id} 승인 완료 → 운영팀 반영 대기` });
            toast(`${req.id} 승인 완료! 이제 [운영 담당자] 탭에서 반영해 보세요.`);
            renderSandbox();
          });
          const no = el("button", "btn btn-wine btn-xs", "✕ 반려");
          no.type = "button";
          no.addEventListener("click", () => {
            req.status = "반려";
            sb.audits.unshift({ ts: "방금 전", actor: "부서 승인자", msg: `${req.id} 반려 처리` });
            toast(`${req.id} 반려 처리되었습니다.`);
            renderSandbox();
          });
          acts.append(ok, no);
        } else if (!isApp && req.step === 3 && req.status !== "반려") {
          const run = el("button", "btn btn-gold btn-xs", "⚡ 원클릭 반영 완료 (PC 사양·기록 자동 갱신)");
          run.type = "button";
          run.addEventListener("click", () => {
            req.step = 5;
            req.status = "완료";
            const pc = sb.pcs.find((x) => x.id === req.pcId);
            if (pc && req.cat === "사양 변경") {
              pc.cpu = "16코어";
              pc.ram = "32GB";
            }
            sb.audits.unshift({ ts: "방금 전", actor: "운영 담당자", msg: `${req.id} 실무 반영 완료 · PC 자산 및 알림 자동 기록` });
            toast(`${req.id} 반영 완료! [신청 직원] PC 사양과 [관리자] 변경 기록이 갱신되었습니다.`);
            renderSandbox();
          });
          acts.appendChild(run);
        } else {
          acts.appendChild(el("span", "sb-help", req.note || `현재 상태: ${req.status}`));
        }
        row.appendChild(acts);
        list.appendChild(row);
      });
      panel.appendChild(list);
      host.appendChild(panel);
      return;
    }

    // ADMIN view: Live SVG Chart + Immutable Audit Log
    const grid = el("div", "sb-grid-2");
    const pChart = el("div", "sb-panel");
    const cHead = el("div", "sb-panel-head");
    cHead.appendChild(el("h4", "", "구역별 업무 PC 처리 통계 차트"));
    const cTabs = el("div", "pc-actions");
    [["daily", "일별"], ["monthly", "월별"], ["quarter", "분기별"]].forEach(([m, l]) => {
      const b = el("button", "btn " + (sb.adminChartMode === m ? "btn-gold" : "btn-outline") + " btn-xs", l);
      b.type = "button";
      b.addEventListener("click", () => { sb.adminChartMode = m; renderSandbox(); });
      cTabs.appendChild(b);
    });
    cHead.appendChild(cTabs);
    pChart.appendChild(cHead);

    const seriesMap = {
      daily: [["월", 42], ["화", 58], ["수", 64], ["목", 51], ["금", 73]],
      monthly: [["8월", 180], ["9월", 215], ["10월", 242], ["11월", 278], ["12월", 312]],
      quarter: [["1분기", 540], ["2분기", 620], ["3분기", 710], ["4분기", 845]],
    };
    const pts = seriesMap[sb.adminChartMode];
    const maxV = Math.max(...pts.map((x) => x[1]));
    const bars = pts
      .map(([lbl, val], idx) => {
        const h = Math.round((val / maxV) * 125);
        const x = 34 + idx * 82;
        const y = 155 - h;
        return `<rect x="${x}" y="${y}" width="44" height="${h}" rx="7" fill="${idx === pts.length - 1 ? "#d4af37" : "#8c2338"}"/><text x="${x + 22}" y="${y - 7}" text-anchor="middle" fill="#f6f0e6" font-size="12" font-weight="700">${val}</text><text x="${x + 22}" y="176" text-anchor="middle" fill="#bfb4a7" font-size="12">${lbl}</text>`;
      })
      .join("");
    pChart.appendChild(svgFrom(`<svg class="chart-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 192"><line x1="20" y1="155" x2="440" y2="155" stroke="rgba(212,175,55,0.3)"/>${bars}</svg>`));
    grid.appendChild(pChart);

    const pAud = el("div", "sb-panel");
    const aHead = el("div", "sb-panel-head");
    aHead.appendChild(el("h4", "", "수정·삭제 불가 변경 이력 (위변조 차단)"));
    const tryEdit = el("button", "btn btn-wine btn-xs", "기록 위변조 시도 테스트");
    tryEdit.type = "button";
    tryEdit.addEventListener("click", () => {
      sb.tamperMsg = "차단됨: 데이터베이스 보호 규칙이 작동하여 과거 변경 이력의 수정·삭제를 원천 거부했습니다.";
      renderSandbox();
    });
    aHead.appendChild(tryEdit);
    pAud.appendChild(aHead);
    if (sb.tamperMsg) pAud.appendChild(el("div", "notice-bar notice-err", sb.tamperMsg));
    const aList = el("div", "audit-list");
    sb.audits.forEach((a) => {
      const r = el("div", "audit-row");
      r.appendChild(el("span", "", `[${a.actor}] ${a.msg}`));
      r.appendChild(el("span", "sb-help tabular-nums", a.ts));
      aList.appendChild(r);
    });
    pAud.appendChild(aList);
    grid.appendChild(pAud);
    host.appendChild(grid);
  }

  /* --- APP 2: Live Server Honeycomb Monitor --- */
  function renderAppMonitor(host) {
    const bar = el("div", "slider-row");

    const c1 = el("label", "slider-ctrl");
    c1.appendChild(el("span", "", `주의 기준: ${sb.warnTh}%`));
    const r1 = el("input");
    r1.type = "range"; r1.min = "50"; r1.max = "80"; r1.value = String(sb.warnTh);
    r1.addEventListener("input", () => { sb.warnTh = Number(r1.value); renderSandbox(); });
    c1.appendChild(r1);

    const c2 = el("label", "slider-ctrl");
    c2.appendChild(el("span", "", `위험 기준: ${sb.errTh}%`));
    const r2 = el("input");
    r2.type = "range"; r2.min = "75"; r2.max = "95"; r2.value = String(sb.errTh);
    r2.addEventListener("input", () => { sb.errTh = Number(r2.value); renderSandbox(); });
    c2.appendChild(r2);

    const bSpike = el("button", "btn btn-wine btn-xs", "가상 과부하 발생");
    bSpike.type = "button";
    bSpike.addEventListener("click", () => {
      sb.hosts[3].cpu = 94; sb.hosts[3].off = false;
      sb.hosts[7].cpu = 88; sb.hosts[7].off = false;
      sb.selHostIdx = 3;
      toast("가상 과부하 발생! 빨간 경고 타일과 보고 문구가 즉시 갱신됩니다.");
      renderSandbox();
    });

    const bHeal = el("button", "btn btn-gold btn-xs", "자동 부하 분산 (복구)");
    bHeal.type = "button";
    bHeal.addEventListener("click", () => {
      sb.hosts.forEach((h) => { if (!h.off && h.cpu > 65) h.cpu = 46; });
      toast("부하 분산 완료! 모든 가동 서버가 정상(초록) 상태로 복구되었습니다.");
      renderSandbox();
    });

    bar.append(c1, c2, bSpike, bHeal);
    host.appendChild(bar);

    const grid = el("div", "sb-grid-wide");
    const left = el("div", "sb-panel");
    left.appendChild(el("h4", "", "16대 서버 실시간 신호등 (타일을 눌러 상세 확인)"));
    const hGrid = el("div", "hex-grid");
    let okN = 0, warnN = 0, errN = 0, offN = 0;

    sb.hosts.forEach((h, i) => {
      let st = "ok", lbl = "정상";
      if (h.off) { st = "off"; lbl = "점검 중지"; offN++; }
      else if (h.cpu >= sb.errTh) { st = "err"; lbl = "위험 경고"; errN++; }
      else if (h.cpu >= sb.warnTh) { st = "warn"; lbl = "주의 관찰"; warnN++; }
      else { okN++; }

      const tile = el("button", `hex-tile st-${st}` + (i === sb.selHostIdx ? " is-sel" : ""));
      tile.type = "button";
      tile.appendChild(el("span", "hex-id", h.id));
      tile.appendChild(el("span", "hex-cpu tabular-nums", h.off ? "중지" : `${h.cpu}%`));
      tile.appendChild(el("span", "hex-lbl", lbl));
      tile.addEventListener("click", () => { sb.selHostIdx = i; renderSandbox(); });
      hGrid.appendChild(tile);
    });
    left.appendChild(hGrid);
    grid.appendChild(left);

    const sel = sb.hosts[sb.selHostIdx] || sb.hosts[0];
    const right = el("div", "sb-panel");
    right.appendChild(el("h4", "", `선택 서버 점검 · ${sel.id}`));
    const toggleOff = el("button", "btn btn-outline btn-xs", sel.off ? "점검 해제 (가동 전환)" : "점검 중지(회색 분리) 테스트");
    toggleOff.type = "button";
    toggleOff.addEventListener("click", () => {
      sel.off = !sel.off;
      if (!sel.off && sel.cpu === 0) sel.cpu = 38;
      renderSandbox();
    });
    right.appendChild(toggleOff);

    const rpt =
      `[정시 서버 상태 보고]\n` +
      `• 전체 16대: 정상 ${okN}대 / 주의 ${warnN}대 / 위험 ${errN}대 / 점검 중지(회색) ${offN}대\n` +
      `• 적용 기준: 주의 ${sb.warnTh}% 이상 · 위험 ${sb.errTh}% 이상\n` +
      `• 선택 서버: ${sel.id} — ${sel.off ? "점검 중지 상태(경고 오탐 제외)" : `현재 사용률 ${sel.cpu}% (접속 사용자 ${sel.vms}명)`}`;
    right.appendChild(el("pre", "mono-box", rpt));
    const cp = el("button", "btn btn-gold btn-sm", "정시 보고 문구 1클릭 복사");
    cp.type = "button";
    cp.addEventListener("click", () => copyText(rpt, "서버 보고 문구"));
    right.appendChild(cp);

    grid.appendChild(right);
    host.appendChild(grid);
  }

  /* --- APP 3: Interactive Rack & IP Map --- */
  function renderAppRack(host) {
    const grid = el("div", "sb-grid-2");

    const left = el("div", "sb-panel");
    const lh = el("div", "sb-panel-head");
    lh.appendChild(el("h4", "", "전산실 메인 랙 (칸을 클릭해 장비 확인)"));
    const findBtn = el("button", "btn btn-gold btn-xs", "빈 자리 자동 찾기");
    findBtn.type = "button";
    findBtn.addEventListener("click", () => {
      sb.highlightFree = !sb.highlightFree;
      if (sb.highlightFree) toast("연속 빈 자리(36U~34U, 28U)를 초록색으로 표시했습니다!");
      renderSandbox();
    });
    lh.appendChild(findBtn);
    left.appendChild(lh);

    const col = el("div", "rack-col");
    sb.rackSlots.forEach((sl, i) => {
      let cls = "rack-slot " + (sl.used ? "is-used" : (sb.highlightFree ? "is-found" : "is-free"));
      const btn = el("button", cls);
      btn.type = "button";
      btn.appendChild(el("strong", "tabular-nums", sl.u));
      btn.appendChild(el("span", "", sl.used ? sl.dev : (sb.highlightFree ? "✓ 신규 장비 장착 가능 공간" : "비어 있음")));
      btn.appendChild(el("small", "", sl.used ? `담당: ${sl.owner}` : ""));
      btn.addEventListener("click", () => { sb.selRackIdx = i; renderSandbox(); });
      col.appendChild(btn);
    });
    left.appendChild(col);
    const picked = sb.rackSlots[sb.selRackIdx];
    left.appendChild(el("p", "sb-help", picked.used ? `선택 칸 [${picked.u}]: ${picked.dev} (담당자: ${picked.owner})` : `선택 칸 [${picked.u}]: 현재 비어 있는 여유 공간입니다.`));
    grid.appendChild(left);

    const right = el("div", "sb-panel");
    const usedCnt = sb.ips.filter((x) => x.used).length;
    const pct = Math.round((usedCnt / sb.ips.length) * 100);
    const rh = el("div", "sb-panel-head");
    rh.appendChild(el("h4", "", `인터넷 주소(IP) 지도 · 사용률 ${pct}% (${usedCnt}/32)`));
    right.appendChild(rh);
    right.appendChild(el("p", "sb-help", "칸을 클릭해 주소를 직접 할당하거나 회수해 보세요. 85%를 넘으면 고갈 주의 경보가 켜집니다."));
    if (pct >= 85) {
      right.appendChild(el("div", "notice-bar notice-err", `고갈 임박 경보 (${pct}%): 여유 주소가 얼마 남지 않았습니다! 대역 증설을 검토하세요.`));
    } else {
      right.appendChild(el("div", "notice-bar notice-ok", `여유 주소 ${32 - usedCnt}개 남음 · 정상 운영 중`));
    }

    const ipGrid = el("div", "ip-grid");
    sb.ips.forEach((cell) => {
      const b = el("button", "ip-cell " + (cell.used ? "is-used" : "is-free"), "." + cell.ip.split(".")[3]);
      b.type = "button";
      b.title = cell.used ? `${cell.ip} 사용 중 (${cell.host}) — 클릭 시 회수` : `${cell.ip} 비어 있음 — 클릭 시 할당`;
      b.addEventListener("click", () => {
        cell.used = !cell.used;
        cell.host = cell.used ? "new-server" : "";
        renderSandbox();
      });
      ipGrid.appendChild(b);
    });
    right.appendChild(ipGrid);
    grid.appendChild(right);
    host.appendChild(grid);
  }

  /* --- APP 4: Emergency Chosung Search & Secret Masker --- */
  function renderAppSecurity(host) {
    const grid = el("div", "sb-grid-2");

    const left = el("div", "sb-panel");
    const lh = el("div", "sb-panel-head");
    lh.appendChild(el("h4", "", "비상연락망 초성 검색 & 엿보기 방지"));
    const roleBtn = el("button", "btn btn-gold btn-xs", sb.contactAdmin ? "현재: 관리자 (원본 보기)" : "현재: 일반 직원 (흐림·가림)");
    roleBtn.type = "button";
    roleBtn.addEventListener("click", () => { sb.contactAdmin = !sb.contactAdmin; renderSandbox(); });
    lh.appendChild(roleBtn);
    left.appendChild(lh);

    const search = el("input", "form-ctrl");
    search.type = "text";
    search.placeholder = "초성(ㄱㅁㅈ, ㅇㅅㅇ) 또는 분야(서버, 보안)를 입력해 보세요";
    search.value = sb.contactQuery;
    search.addEventListener("input", () => {
      sb.contactQuery = search.value;
      renderContactsOnly(cWrap);
    });
    left.appendChild(search);

    const cWrap = el("div", "contact-cards");
    function renderContactsOnly(target) {
      target.textContent = "";
      const q = sb.contactQuery.trim().toLowerCase();
      const filtered = sb.contacts.filter((c) => {
        if (!q) return true;
        const hay = `${c.name} ${c.area} ${c.team}`.toLowerCase();
        const cho = toChosung(c.name) + " " + toChosung(c.area);
        return hay.includes(q) || cho.includes(q);
      });
      if (!filtered.length) {
        target.appendChild(el("p", "sb-help", "일치하는 담당자가 없습니다."));
        return;
      }
      filtered.forEach((c) => {
        const card = el("div", "c-card");
        card.appendChild(el("strong", "", `${c.name} [${c.role}] · ${c.team}`));
        card.appendChild(el("span", "sb-help", `담당: ${c.area}`));
        const ph = el("span", "blur-txt" + (sb.contactAdmin ? "" : " is-blur"), sb.contactAdmin ? c.phone : c.masked);
        ph.title = sb.contactAdmin ? "관리자 원본 열람 중" : "마우스를 올리면 잠시 보입니다";
        card.appendChild(ph);
        target.appendChild(card);
      });
    }
    renderContactsOnly(cWrap);
    left.appendChild(cWrap);
    grid.appendChild(left);

    const right = el("div", "sb-panel");
    right.appendChild(el("h4", "", "장애 기록 비밀번호·인증키 자동 가림 체험"));
    right.appendChild(el("p", "sb-help", "아래 상자에 비밀번호나 인증키를 직접 입력해 보세요. 저장 전 자동으로 가려집니다."));
    const ta = el("textarea", "form-ctrl");
    ta.rows = 5;
    ta.value = sb.logInput;
    const out = el("pre", "mono-box", maskLogLinear(sb.logInput));
    ta.addEventListener("input", () => {
      sb.logInput = ta.value;
      out.textContent = maskLogLinear(ta.value);
    });
    right.append(ta, out);
    grid.appendChild(right);
    host.appendChild(grid);
  }

  /* --- APP 5: Culture, Lunch & 6-Season Themes --- */
  function renderAppCulture(host) {
    const seasons = [
      ["default", "기본 와인·골드"], ["spring", "봄 벚꽃"], ["summer", "여름 바다"],
      ["autumn", "가을 단풍"], ["winter", "겨울 설원"], ["christmas", "크리스마스"],
    ];
    const bar = el("div", "sb-subtabs");
    seasons.forEach(([id, lbl]) => {
      const b = el("button", "sb-pill-btn" + (sb.season === id ? " is-active" : ""), lbl);
      b.type = "button";
      b.addEventListener("click", () => { sb.season = id; renderSandbox(); });
      bar.appendChild(b);
    });
    const rand = el("button", "btn btn-gold btn-xs", "오늘 뭐 먹지? 랜덤 추첨");
    rand.type = "button";
    rand.addEventListener("click", () => {
      const pick = sb.restaurants[Math.floor(Math.random() * sb.restaurants.length)];
      sb.pickedRestId = pick.id;
      toast(`오늘의 추천 맛집: ${pick.name}!`);
      renderSandbox();
    });
    bar.appendChild(rand);
    host.appendChild(bar);

    const stage = el("div", "season-stage");
    stage.dataset.season = sb.season;
    const sBar = el("div", "season-bar");
    const curLbl = seasons.find((x) => x[0] === sb.season)[1];
    sBar.appendChild(el("strong", "", `통합 포털 테마 적용 중 · [${curLbl}]`));
    sBar.appendChild(el("span", "", "13개 전 서비스 동시 반영"));
    stage.appendChild(sBar);

    const lGrid = el("div", "lunch-grid");
    sb.restaurants.forEach((r) => {
      const card = el("div", "lunch-card" + (sb.pickedRestId === r.id ? " is-picked" : ""));
      card.appendChild(el("strong", "", r.name));
      card.appendChild(el("small", "", r.tag));
      card.appendChild(el("span", "", `${r.party} (${r.members}/${r.max}명)`));
      const acts = el("div", "pc-actions");
      const like = el("button", "btn btn-outline btn-xs", `추천 ${r.likes}`);
      like.type = "button";
      like.addEventListener("click", () => { r.likes += 1; renderSandbox(); });
      const join = el("button", "btn " + (r.joined ? "btn-wine" : "btn-gold") + " btn-xs", r.joined ? "참여 취소" : "바로 참여");
      join.type = "button";
      join.addEventListener("click", () => {
        r.joined = !r.joined;
        r.members += r.joined ? 1 : -1;
        toast(r.joined ? `${r.name} 점심 모임에 참여했습니다!` : "모임 참여를 취소했습니다.");
        renderSandbox();
      });
      acts.append(like, join);
      card.appendChild(acts);
      lGrid.appendChild(card);
    });
    stage.appendChild(lGrid);
    host.appendChild(stage);
  }

  /* ------------------------------------------------------------------------
     Alternating Editorial Showcase (Image-Text / Text-Image)
     ------------------------------------------------------------------------ */
  function renderEditorial() {
    const list = document.getElementById("editorial-list");
    if (!list) return;
    list.textContent = "";

    EDITORIAL_ITEMS.forEach((item, idx) => {
      const row = el("article", "editorial-row" + (idx % 2 === 1 ? " is-reverse" : ""));
      const sIdx = appState.edSlideIdx[item.id] || 0;
      const curSlide = item.slides[sIdx] || item.slides[0];

      // Media Half (Huge Real Screenshot)
      const media = el("div", "ed-media");
      const frame = el("div", "ed-frame");
      const img = document.createElement("img");
      img.src = curSlide.src;
      img.alt = curSlide.label;
      img.loading = idx === 0 ? "eager" : "lazy";
      frame.appendChild(img);
      frame.appendChild(el("span", "ed-zoom-chip", "크게 보기 ⤢"));
      frame.addEventListener("click", () =>
        openLightbox(
          item.slides.map((s) => ({ src: s.src, caption: `${item.hrTitle} — ${s.label}` })),
          sIdx
        )
      );
      media.appendChild(frame);

      if (item.slides.length > 1) {
        const sBar = el("div", "ed-slide-bar");
        item.slides.forEach((s, i) => {
          const b = el("button", "ed-slide-btn" + (i === sIdx ? " is-active" : ""), s.label);
          b.type = "button";
          b.addEventListener("click", () => {
            appState.edSlideIdx[item.id] = i;
            renderEditorial();
          });
          sBar.appendChild(b);
        });
        media.appendChild(sBar);
      }

      // Copy Half (Airy, Minimal Words)
      const copy = el("div", "ed-copy");
      copy.appendChild(el("span", "ed-num", item.num));
      copy.appendChild(el("h3", "ed-title", appState.view === "hr" ? item.hrTitle : item.techTitle));
      copy.appendChild(el("p", "ed-desc", appState.view === "hr" ? item.hrDesc : item.techDesc));
      copy.appendChild(el("div", "ed-point", appState.view === "hr" ? item.hrPoint : item.techPoint));

      const acts = el("div", "ed-actions");
      const detBtn = el("button", "btn btn-outline btn-sm", "제작 배경 · 해결 과정 보기");
      detBtn.type = "button";
      detBtn.addEventListener("click", () => openDetailModal(item));
      acts.appendChild(detBtn);

      if (item.sandboxApp) {
        const tryBtn = el("button", "btn btn-gold btn-sm", "위 체험관에서 바로 눌러보기 ↑");
        tryBtn.type = "button";
        tryBtn.addEventListener("click", () => {
          sb.activeApp = item.sandboxApp;
          renderSandbox();
          document.getElementById("sandbox").scrollIntoView({ behavior: "smooth" });
        });
        acts.appendChild(tryBtn);
      }
      copy.appendChild(acts);

      row.append(media, copy);
      list.appendChild(row);
    });
  }

  function renderCompanions() {
    const grid = document.getElementById("companion-grid");
    if (!grid) return;
    grid.textContent = "";
    COMPANION_TOOLS.forEach((c) => {
      const card = el("button", "comp-card");
      card.type = "button";
      card.appendChild(el("small", "eyebrow-gold", c.kicker));
      card.appendChild(el("strong", "", c.title));
      card.appendChild(el("p", "", appState.view === "hr" ? c.hrDesc : c.techDesc));
      card.appendChild(el("span", "", "자세히 보기 →"));
      card.addEventListener("click", () => openDetailModal(c));
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Before & After Drag Slider
     ------------------------------------------------------------------------ */
  function escXml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildBeforeSvg(sc) {
    const rows = sc.rows
      .map(
        (r, i) => `
      <g transform="translate(36, ${110 + i * 78})">
        <rect width="728" height="60" rx="10" fill="#18121a" stroke="rgba(212,175,55,0.24)"/>
        <text x="18" y="36" fill="#f6f0e6" font-size="16" font-weight="800" font-family="sans-serif">${escXml(r[0])}</text>
        <text x="180" y="36" fill="#bfb4a7" font-size="15" font-family="sans-serif">${escXml(r[1])}</text>
        <rect x="576" y="14" width="134" height="32" rx="8" fill="rgba(140,35,56,0.34)" stroke="#fb7185"/>
        <text x="643" y="35" text-anchor="middle" fill="#fecdd3" font-size="13" font-weight="800" font-family="sans-serif">${escXml(r[2])}</text>
      </g>`
      )
      .join("");
    return svgFrom(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="440" fill="#0d0a0f"/>
        <rect x="20" y="56" width="760" height="364" rx="14" fill="#120e15" stroke="rgba(158,43,64,0.45)"/>
        <text x="42" y="90" fill="#e7c978" font-size="15" font-weight="800" font-family="sans-serif">${escXml(sc.beforeBadge)}</text>
        ${rows}
      </svg>
    `);
  }

  function selectBa(idx) {
    appState.baIdx = idx;
    const sc = BA_SCENARIOS[idx];
    document.getElementById("ba-after-img").src = sc.afterImg;
    document.getElementById("ba-after-label").textContent = sc.afterBadge;
    document.getElementById("ba-before-label").textContent = sc.beforeBadge;
    document.getElementById("ba-note").textContent = sc.note;
    const scene = document.getElementById("ba-before-scene");
    scene.textContent = "";
    scene.appendChild(buildBeforeSvg(sc));

    document.querySelectorAll(".ba-tab").forEach((b, i) => {
      const act = i === idx;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
  }

  /* ------------------------------------------------------------------------
     Modal, Lightbox & FAQ
     ------------------------------------------------------------------------ */
  function openDetailModal(item) {
    document.getElementById("dm-kicker").textContent = item.num || item.kicker || "DETAIL";
    document.getElementById("dm-title").textContent = item.hrTitle || item.title;
    const body = document.getElementById("dm-body");
    body.textContent = "";

    const imgSrc = item.slides ? item.slides[0].src : item.img;
    if (imgSrc) {
      const wrap = el("div", "ed-frame");
      const im = document.createElement("img");
      im.src = imgSrc;
      im.alt = item.hrTitle || item.title;
      wrap.appendChild(im);
      wrap.addEventListener("click", () =>
        openLightbox([{ src: imgSrc, caption: item.hrTitle || item.title }], 0)
      );
      body.appendChild(wrap);
    }

    const g = el("div", "dm-grid");
    [
      ["01. 기존 불편 (문제)", item.problem],
      ["02. 해결 방식 (설계)", item.design],
      ["03. 도입 결과 (변화)", item.result],
    ].forEach(([t, p]) => {
      const b = el("div", "dm-box");
      b.appendChild(el("strong", "", t));
      b.appendChild(el("p", "", p));
      g.appendChild(b);
    });
    body.appendChild(g);

    if (item.techPoint || item.techDesc) {
      body.appendChild(el("div", "ed-point", `기술 설계 요약: ${item.techPoint || item.techDesc}`));
    }

    document.getElementById("detail-modal").classList.remove("hidden");
  }

  function closeDetailModal() {
    document.getElementById("detail-modal").classList.add("hidden");
  }

  function openLightbox(slides, idx) {
    appState.lbSlides = slides;
    appState.lbIdx = idx || 0;
    renderLightbox();
    document.getElementById("lightbox").classList.remove("hidden");
  }

  function renderLightbox() {
    const s = appState.lbSlides[appState.lbIdx];
    if (!s) return;
    document.getElementById("lb-img").src = s.src;
    document.getElementById("lb-img").alt = s.caption;
    document.getElementById("lb-caption").textContent = s.caption;
    document.getElementById("lb-count").textContent = `${appState.lbIdx + 1} / ${appState.lbSlides.length}`;
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  function renderFaq() {
    const host = document.getElementById("faq-list");
    if (!host) return;
    host.textContent = "";
    FAQ_ITEMS.forEach((f, idx) => {
      const box = el("div", "faq-item" + (idx === 0 ? " is-open" : ""));
      const btn = el("button", "faq-q");
      btn.type = "button";
      btn.setAttribute("aria-expanded", String(idx === 0));
      btn.appendChild(el("span", "", f.q));
      btn.appendChild(el("span", "", "▾"));
      const ans = el("div", "faq-a", f.a);
      btn.addEventListener("click", () => {
        const open = box.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
      box.append(btn, ans);
      host.appendChild(box);
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    try {
      const saved = localStorage.getItem("shadow_luxury_theme");
      applyTheme(saved === "light" ? "light" : "dark");
    } catch (_e) {
      applyTheme("dark");
    }

    document.querySelectorAll("[data-view-target]").forEach((b) =>
      b.addEventListener("click", () => applyViewMode(b.dataset.viewTarget))
    );

    document.getElementById("theme-toggle").addEventListener("click", () =>
      applyTheme(appState.theme === "dark" ? "light" : "dark")
    );

    const nav = document.getElementById("site-nav");
    const mBtn = document.getElementById("mobile-menu-btn");
    mBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      mBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        mBtn.setAttribute("aria-expanded", "false");
      })
    );

    document.querySelectorAll(".sb-app-tab").forEach((t) =>
      t.addEventListener("click", () => {
        sb.activeApp = t.dataset.app;
        renderSandbox();
      })
    );
    document.getElementById("sb-reset-all").addEventListener("click", () => {
      const curApp = sb.activeApp;
      sb = createInitialSandboxState();
      sb.activeApp = curApp;
      toast("체험 데이터를 초기 상태로 되돌렸습니다.");
      renderSandbox();
    });

    const baRange = document.getElementById("ba-range");
    const baSlider = document.getElementById("ba-slider");
    baRange.addEventListener("input", () => {
      baSlider.dataset.split = String(baRange.value);
    });
    document.querySelectorAll(".ba-tab").forEach((b) =>
      b.addEventListener("click", () => selectBa(Number(b.dataset.baIdx)))
    );

    document.querySelectorAll("[data-copy-email]").forEach((b) =>
      b.addEventListener("click", () => copyText(b.dataset.copyEmail, "이메일(info@bubutech2.com)"))
    );
    ["btn-print-hero", "btn-print-footer"].forEach((id) => {
      const n = document.getElementById(id);
      if (n) n.addEventListener("click", () => window.print());
    });

    document.getElementById("dm-close").addEventListener("click", closeDetailModal);
    document.getElementById("dm-ok").addEventListener("click", closeDetailModal);
    document.getElementById("detail-modal").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal") closeDetailModal();
    });

    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", () => {
      if (!appState.lbSlides.length) return;
      appState.lbIdx = (appState.lbIdx - 1 + appState.lbSlides.length) % appState.lbSlides.length;
      renderLightbox();
    });
    document.getElementById("lb-next").addEventListener("click", () => {
      if (!appState.lbSlides.length) return;
      appState.lbIdx = (appState.lbIdx + 1) % appState.lbSlides.length;
      renderLightbox();
    });
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      const lbOpen = !document.getElementById("lightbox").classList.contains("hidden");
      const dmOpen = !document.getElementById("detail-modal").classList.contains("hidden");
      if (e.key === "Escape") {
        if (lbOpen) closeLightbox();
        else if (dmOpen) closeDetailModal();
      } else if (lbOpen && e.key === "ArrowLeft") document.getElementById("lb-prev").click();
      else if (lbOpen && e.key === "ArrowRight") document.getElementById("lb-next").click();
    });

    applyViewMode("hr");
    renderSandbox();
    selectBa(0);
    renderFaq();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
