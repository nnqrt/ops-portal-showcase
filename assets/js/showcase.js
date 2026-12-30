/* ==========================================================================
   Ops-Portal & VDI SRM — Static Showcase Interactive Engine (Zero CDN)
   Strict CSP Compliant: zero inline styles, zero inline handlers, pure DOM APIs
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     [커스텀 브랜드 / 연락처 변수] — 배포 전 아래 값만 수정하면 전체 반영됩니다.
     ------------------------------------------------------------------------ */
  const SHOWCASE_CONFIG = Object.freeze({
    brandName: "Butech Enterprise Ops",
    contactEmail: "contact@example.com",
    blogOrGithubUrl: "https://github.com/",
    productName: "Ops-Portal & VDI SRM",
    demoOrgName: "가상금융지주",
    demoOpsOrgName: "알파정보시스템",
    versionLabel: "v2.8",
  });

  /* ------------------------------------------------------------------------
     Constants & Domain Dictionaries (100% Virtual Demo Data / RFC 5737 IPs)
     ------------------------------------------------------------------------ */
  const NETWORK_ZONES = [
    { code: "SMART", label: "스마트워크", short: "스마트워크", cls: "zone-smart" },
    { code: "INET", label: "인터넷", short: "인터넷", cls: "zone-inet" },
    { code: "SBC", label: "SBC", short: "SBC", cls: "zone-sbc" },
    { code: "OPS_DEV", label: "운영/개발", short: "운영/개발", cls: "zone-ops" },
  ];

  const ZONE_MAP = Object.fromEntries(NETWORK_ZONES.map((z) => [z.code, z]));

  const CATEGORIES = [
    {
      code: "VDI_APPLY",
      label: "VDI 신청",
      notice: "결재 완료 및 실무자 반영 후 영업일 기준 1~2일 내 프로비저닝됩니다. 대상 망을 정확히 선택해 주십시오.",
      defaultDateLabel: "생성 요청일",
    },
    {
      code: "VDI_DELETE",
      label: "삭제",
      notice: "삭제된 Cloud PC 데이터는 복구가 불가하므로 사전 백업 확인이 필수입니다. 타 망 자산 삭제 요청은 자동 차단됩니다.",
      defaultDateLabel: "삭제 요청일",
    },
    {
      code: "VM_CHANGE",
      label: "자원변경",
      notice: "CPU·RAM·Disk 변경 시 일시 재부팅이 발생할 수 있습니다. 선택한 Cloud PC 소속 망과 동일한 망에서만 증설 가능합니다.",
      defaultDateLabel: "변경 요청일",
    },
    {
      code: "TEAM_FOLDER",
      label: "팀폴더/프로젝트/TF",
      notice: "공유폴더는 선택한 단일 망 내부에서만 접근 권한이 부여됩니다. 종료 시 반드시 권한제거를 신청해 주십시오.",
      defaultDateLabel: "생성/종료 요청일",
    },
    {
      code: "HANDOVER",
      label: "인수인계",
      notice: "인수인계는 동일한 망 내에서만 가능하며 반영 완료 시 CMDB 소유자가 인수자로 자동 이전됩니다.",
      defaultDateLabel: "인수인계 요청일",
    },
    {
      code: "ETC",
      label: "기타",
      notice: "정형 분류에 해당하지 않는 요청은 대상 망과 상세 사유를 구체적으로 입력해 주십시오.",
      defaultDateLabel: "실행 요청일",
    },
  ];

  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.code, c]));

  const ROLE_PERSONAS = {
    USER: { name: "홍길동 대리", dept: "디지털기획팀 · 가상금융지주", empNo: "E10042" },
    APPROVER: { name: "이수민 팀장", dept: "디지털기획팀 · 가상금융지주", empNo: "E10008" },
    OPERATOR: { name: "박준호 선임", dept: "IT통합운영팀 · 알파정보시스템", empNo: "E20015" },
    ADMIN: { name: "최지영 관리자", dept: "통합시스템관리자 · 알파정보시스템", empNo: "E20001" },
  };

  const STEP_LABELS = [
    "부서 승인",
    "실무자 확인",
    "팀장 검토",
    "실무자 반영",
    "부서, 신청자 확인",
  ];

  const APPROVER_POOL = {
    0: ["이수민 팀장 (디지털기획팀)", "정하은 부서장 (경영지원팀)", "오승훈 실장 (리스크관리팀)"],
    1: ["박준호 선임 (IT통합운영팀)", "김도윤 책임 (VDI운영파트)", "서민지 주임 (클라우드운영팀)"],
    2: ["윤태호 팀장 (IT통합운영팀)", "한지훈 파트장 (인프라운영팀)"],
    3: ["박준호 선임 (IT통합운영팀)", "김도윤 책임 (VDI운영파트)"],
    4: ["신청자 · 소속 부서 자동 지정"],
  };

  const REPORT_SERIES = {
    daily: [
      { label: "12-24", smart: 42, inet: 24, sbc: 14, ops: 11, voc: 6 },
      { label: "12-25", smart: 18, inet: 12, sbc: 9, ops: 6, voc: 2 },
      { label: "12-26", smart: 48, inet: 29, sbc: 16, ops: 13, voc: 8 },
      { label: "12-27", smart: 51, inet: 30, sbc: 18, ops: 14, voc: 5 },
      { label: "12-28", smart: 56, inet: 33, sbc: 19, ops: 15, voc: 9 },
      { label: "12-29", smart: 60, inet: 36, sbc: 21, ops: 16, voc: 7 },
      { label: "12-30", smart: 64, inet: 38, sbc: 22, ops: 18, voc: 4 },
    ],
    monthly: [
      { label: "7월", smart: 312, inet: 178, sbc: 102, ops: 84, voc: 48 },
      { label: "8월", smart: 328, inet: 186, sbc: 110, ops: 90, voc: 44 },
      { label: "9월", smart: 346, inet: 194, sbc: 116, ops: 92, voc: 52 },
      { label: "10월", smart: 368, inet: 205, sbc: 124, ops: 98, voc: 39 },
      { label: "11월", smart: 389, inet: 220, sbc: 131, ops: 106, voc: 34 },
      { label: "12월", smart: 412, inet: 236, sbc: 138, ops: 114, voc: 28 },
    ],
    period: [
      { label: "1분기", smart: 890, inet: 510, sbc: 295, ops: 240, voc: 156 },
      { label: "2분기", smart: 965, inet: 548, sbc: 322, ops: 262, voc: 138 },
      { label: "3분기", smart: 1042, inet: 592, sbc: 350, ops: 284, voc: 121 },
      { label: "4분기", smart: 1169, inet: 661, sbc: 393, ops: 318, voc: 101 },
    ],
  };

  const MODULE_DETAILS = {
    srm: {
      tag: "CORE · :8092",
      tagClass: "tag-blue",
      title: "VDI 통합 신청포탈 (SRM)",
      summary: "관계사·부서별 VDI 신청·삭제·자원변경·팀폴더·인수인계·기타 6종 워크플로를 4대 망분리 정책과 5단계 전자결재로 통합합니다.",
      pains: [
        "공문·이메일·첨부 엑셀 왕복으로 인한 사번/IP 오기재 및 누락 해소",
        "타 망 교차 신청·인수인계·삭제를 백엔드 코드 레벨(400)에서 사전 차단",
        "실무자 반영 시 CMDB 자산 대장·알림 발송·불변 감사원장 원클릭 현행화",
      ],
      specs: [
        "Python 3 표준 라이브러리 + Read/Write 분리 SQLite WAL",
        "PC 레지스트리 15초 Nonce HMAC-SHA256 v2 자동 로그인 에이전트",
        "순수 stdlib OpenXML(.xlsx) 내보내기 & 수식 인젝션 방어",
        "관리자 전용 리포트(일별/월별/기간), 결재선 설정, 공지/FAQ CRUD",
      ],
      wire: ["HOME", "APPLY", "APPROVE", "CMDB SYNC", "AUDIT"],
    },
    monitor: {
      tag: "OBSERVABILITY",
      tagClass: "tag-teal",
      title: "실시간 인프라 관제 모니터",
      summary: "Zabbix 연동 및 런처 에이전트 상태를 허니콤 히트맵과 풀 타일로 시각화해 장애 전조와 중지 상태를 즉시 구분합니다.",
      pains: [
        "주의(노랑)와 중지/미수집(회색) 상태를 명확히 분리해 오탐 피로도 절감",
        "백그라운드 폴링 Double-Checked Locking 및 지수 백오프로 DB 경합 차단",
        "런처 설정·테스트 ADMIN 전용 + 허용 CIDR 화이트리스트로 SSRF 방어",
      ],
      specs: [
        "복합 인덱스 기반 피크 조회 푸시다운 & Stale 배너 자동 복구",
        "Tier-1 OS 계정 분리 및 전용 파생키 환경변수 격리 지원",
        "visibilitychange 감지 폴링 일시중지 및 인라인 편집 보호",
      ],
      wire: ["HEX MAP", "POOL TILE", "ALERT", "BACKOFF", "SSRF GUARD"],
    },
    cmdb: {
      tag: "ASSET & IPAM",
      tagClass: "tag-indigo",
      title: "인프라 형상 & 만료 트래커 (CMDB)",
      summary: "서브넷 IPAM 히트맵, 42U 랙 실장도, SSL·라이선스 만료 트래커와 대용량 엑셀 임포터를 통합 제공합니다.",
      pains: [
        "분산된 엑셀 자산 대장의 IP 중복 할당 및 랙 위치 불일치 방지",
        "SSL 인증서·라이선스 만료 누락으로 인한 서비스 중단 사고 예방",
        "500건 청크 IN 조회와 단일 시트 지연 파싱으로 대량 처리 지연 해소",
      ],
      specs: [
        "OpenXML 지연 파싱 임포터(최대 15MB, 비정상 수치 차단)",
        "전체 SSL 스캔 안전 상한(LIMIT 200) 및 허용 CIDR 검증",
        "낙관적 락(expected_updated_at -> 409 Conflict) 동시 수정 보호",
      ],
      wire: ["IPAM MAP", "42U RACK", "SSL SCAN", "EXCEL", "API SYNC"],
    },
    incidents: {
      tag: "KNOWLEDGE BASE",
      tagClass: "tag-amber",
      title: "장애 지식고 & 표준 플레이북",
      summary: "실전 장애 조치 이력과 표준 플레이북을 자산화해 담당자 교체 시에도 동일한 대응 품질을 유지합니다.",
      pains: [
        "메신저·개인 메모에 묻히는 트러블슈팅 노하우를 검색 가능한 지식고로 전환",
        "로그 붙여넣기 시 개인키(PEM)·시크릿 자동 마스킹(선형 파서, ReDoS 차단)",
        "구형 SQLite 환경을 위한 FTS5 자동 감지 및 LIKE 토큰 검색 폴백",
      ],
      specs: [
        "CMDB·VoC·칸반 연동 시 읽기 전용(query_only=ON) 원칙 준수",
        "장애 카드 → 칸반 2단계 atomic 선점 연동(중복/고아 카드 차단)",
        "SQL COUNT + LIMIT/OFFSET 페이지네이션 및 XLSX 내보내기",
      ],
      wire: ["FTS5", "MASKING", "PLAYBOOK", "KANBAN", "EXPORT"],
    },
    kanban: {
      tag: "COLLABORATION",
      tagClass: "tag-blue",
      title: "업무 칸반 & 통합 일정 달력",
      summary: "개인/공용 이중 워크스페이스, 검토·승인 잠금, 무의존성 WBS 간트 PDF 출력 및 통합 일정 허브를 제공합니다.",
      pains: [
        "비공개 메모(private_note)는 공용 조회 시 응답 JSON에서 키 자체를 제거 격리",
        "외부 라이브러리 없이 브라우저에서 A4/A3 가로 1페이지 WBS 간트 PDF 생성",
        "주간보고·CMDB 만료·칸반 마감을 병합형 비동기 큐로 일정 달력에 동기화",
      ],
      specs: [
        "최근 90일 완료 기본 필터 + 전체 보기 토글로 장기 운영 성능 보장",
        "첨부파일 매직 넘버 & ZIP Bomb 이중 검증, 스트리밍 업로드 쿼터",
        "2초 경량 버전 해시(/api/sync) 동기화 및 낙관적 락(409) 지원",
      ],
      wire: ["KANBAN", "WBS PDF", "REVIEW", "CALENDAR", "SYNC"],
    },
    weekly: {
      tag: "REPORTING",
      tagClass: "tag-teal",
      title: "주간보고 자동 취합",
      summary: "정기 주간회의 회차를 자동 생성하고 전주 미완료 Action Item·칸반 작업·CMDB 현황을 손쉽게 취합·발행합니다.",
      pains: [
        "매주 반복되는 PPT/엑셀 복사·붙여넣기 및 회차 취합 공수 단축",
        "미래 회차만 담당자/장비 전파(meeting_date > ?)해 과거 완료 이력 무결성 보존",
        "GET 순수 읽기 전용화와 POST 회차 생성 분리로 동시성 충돌 제거",
      ],
      specs: [
        "편집 모드 · 보고서 뷰 · A4 가로 인쇄/PDF 조판 내장",
        "수식 인젝션 방어 OpenXML(.xlsx) 공식 서식 내보내기",
        "불변 감사 로그 및 엄격 CSP(인라인 스타일 미사용)",
      ],
      wire: ["CYCLE", "INHERIT", "CMDB LINK", "A4 PRINT", "XLSX"],
    },
    voc: {
      tag: "SUPPORT & CONTACT",
      tagClass: "tag-indigo",
      title: "관계사 VoC & 비상연락망",
      summary: "사번 기반 실시간 사용자 조회, 스마트 KB 추천, 서버사이드 개인정보 마스킹 및 초성·다중 AND 검색을 결합합니다.",
      pains: [
        "반복 기술지원 문의에 유사 해결책을 자동 추천해 1차 응답 시간 단축",
        "비인가/일반 사용자에게 서버 응답 레벨에서 전화번호 마스킹 + 화면 블러 적용",
        "1,000행 청크 스트리밍 CSV 내보내기 및 30회 자동 백업 로테이션",
      ],
      specs: [
        "scrypt / PBKDF2 솔트 해싱 + 계정 잠금 + 온라인 backup() API",
        "일일 VoC 리포트 및 순수 SVG 통계 대시보드 제공",
        "연락처 정/부 배지, 초슬림 컴팩트 뷰 및 개인화 뷰 저장",
      ],
      wire: ["VOC LOG", "SMART KB", "MASKING", "CHOSUNG", "BACKUP"],
    },
    community: {
      tag: "FEEDBACK & CULTURE",
      tagClass: "tag-slate",
      title: "현장 개선 보드 & 사내 소통 모듈",
      summary: "운영 포털 개선 요청과 패치노트를 로드맵 보드로 투명하게 관리하고 사내 식단·소통 모듈까지 통합합니다.",
      pains: [
        "현장 운영자의 개선 의견을 접수 → 검토 → 반영 → 패치노트로 투명하게 추적",
        "개선 카드에서 칸반 업무 카드로 2단계 선점 전환(중복 생성 방지)",
        "단일 SSO 세션과 공통 상단바로 모든 업무/소통 모듈을 원클릭 전환",
      ],
      specs: [
        "첨부 이미지 base64 검증 및 저장소 용량 쿼터·64KB 스트리밍 처리",
        "전 서비스 공통 30분 유휴 만료 및 교차 탭 만료 동기화 지원",
      ],
      wire: ["ROADMAP", "UPVOTE", "PATCHNOTE", "SSO BAR", "QUOTA"],
    },
    vault: {
      tag: "SECURITY COMPANION",
      tagClass: "tag-teal",
      title: "엔터프라이즈 자격증명 볼트",
      summary: "WebCrypto AES-256-GCM 종단간 암호화(E2EE)와 한시적(TTL) 열람 승인 워크플로를 제공하는 폐쇄망 패스워드 볼트입니다.",
      pains: [
        "서버는 암호문과 IV만 수신하며 마스터 키는 extractable: false로 추출 차단",
        "운영자 열람 시 관리자 승인 기반 TTL(5~240분) 부여 및 만료 시 자동 잠금",
        "30초 후 클립보드 자동 소거 및 5분 비활성 메모리 즉시 파기",
      ],
      specs: [
        "HttpOnly 쿠키 단일화, Canary Verifier 키 정합성 검증",
        "Tier-1 OS 계정 커널 격리 + 개별 HKDF 파생키 분리 운영",
      ],
      wire: ["E2EE", "TTL REQ", "APPROVE", "AUTO LOCK", "CLIP CLR"],
    },
    compat: {
      tag: "VALIDATION TOOL",
      tagClass: "tag-slate",
      title: "가상화 호환성 검증 도구",
      summary: "하이퍼바이저/게스트 OS 업그레이드 전후의 성능을 격리 환경에서 자동 비교·검증하는 보조 도구입니다.",
      pains: [
        "잡별 격리 임시 디렉터리와 동시 실행 409 락으로 시험 환경 오염 방지",
        "알려진 SSH 호스트 키(RejectPolicy) 및 인증서 검증 강제로 중간자 공격 차단",
      ],
      specs: [
        "비차단 stdout/stderr 동시 폴링(4MB 캡) + CSV 수식 인젝션 방어",
        "허용 CIDR/포트 화이트리스트 및 관리자 토큰 인증 적용",
      ],
      wire: ["PRECHECK", "ISOLATE", "BENCH", "COMPARE", "CSV SAFE"],
    },
  };

  /* ------------------------------------------------------------------------
     Safe DOM Helper (no innerHTML, no inline attributes)
     ------------------------------------------------------------------------ */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === "className") {
          node.className = v;
        } else if (k === "text") {
          node.textContent = v;
        } else if (k === "checked" || k === "disabled" || k === "selected" || k === "open") {
          node[k] = Boolean(v);
        } else if (k === "value") {
          node.value = String(v);
        } else if (k.startsWith("on") && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (k.startsWith("data-") || k.startsWith("aria-") || k === "role" || k === "id" || k === "for" || k === "type" || k === "name" || k === "placeholder" || k === "maxlength" || k === "rows" || k === "href" || k === "target" || k === "rel" || k === "tabindex" || k === "colspan" || k === "scope") {
          node.setAttribute(k, String(v));
        }
      });
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(
          typeof child === "string" || typeof child === "number"
            ? document.createTextNode(String(child))
            : child
        );
      });
    }
    return node;
  }

  function svgEl(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v === undefined || v === null) return;
        if (k === "text") {
          node.textContent = String(v);
        } else {
          node.setAttribute(k === "className" ? "class" : k, String(v));
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c) node.appendChild(c);
      });
    }
    return node;
  }

  function nowStamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function todayDateStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function zoneBadge(code) {
    const z = ZONE_MAP[code] || ZONE_MAP.SMART;
    return el("span", { className: `zone-badge ${z.cls}`, text: `${z.label}` });
  }

  function statusBadge(req) {
    if (req.status === "REJECTED") {
      return el("span", { className: "status-badge st-rejected", text: "반려" });
    }
    if (req.status === "COMPLETED") {
      return el("span", { className: "status-badge st-done", text: "완료" });
    }
    const label = STEP_LABELS[req.stepIndex] || "진행중";
    const cls = req.stepIndex === 0 ? "st-pending" : "st-progress";
    return el("span", { className: `status-badge ${cls}`, text: `${label} 대기` });
  }

  /* ------------------------------------------------------------------------
     Initial Demo State Factory (100% Virtual / RFC 5737 Documentation IPs)
     ------------------------------------------------------------------------ */
  function createInitialState() {
    return {
      role: "USER",
      nextReqSeq: 105,
      nextVmSeq: 19,
      activeCategory: "VDI_APPLY",
      activeZone: "SMART",
      selectedTargetVmId: "VM-SMART-014",
      approverFilter: "PENDING",
      selectedReqId: "REQ-2026-101",
      operatorSubtab: "QUEUE",
      adminSubtab: "REPORTS",
      reportMode: "monthly",
      selectedChartIdx: 5,
      auditTab: "CHANGE",
      formulaPreviewOpen: false,
      policyCrossZoneBlock: true,
      policyFormulaGuard: true,
      defaultApprovers: {
        0: APPROVER_POOL[0][0],
        1: APPROVER_POOL[1][0],
        2: APPROVER_POOL[2][0],
        3: APPROVER_POOL[3][0],
        4: APPROVER_POOL[4][0],
      },
      draftForm: {
        targetUser: "홍길동 (E10042)",
        specPreset: "4 Core / 8 GB / 120 GB",
        folderKind: "팀폴더",
        folderName: "디지털기획_2027_TF",
        folderPerm: "읽기/쓰기",
        handoverTo: "김민서 선임 (E10118)",
        backupChecked: false,
        requestDate: todayDateStr(),
        reason: "",
      },
      vms: [
        {
          id: "VM-SMART-014",
          zone: "SMART",
          ip: "198.51.100.24",
          owner: "홍길동",
          empNo: "E10042",
          dept: "디지털기획팀",
          cpu: 4,
          ram: 8,
          disk: 120,
          status: "ACTIVE",
        },
        {
          id: "VM-INET-008",
          zone: "INET",
          ip: "203.0.113.42",
          owner: "홍길동",
          empNo: "E10042",
          dept: "디지털기획팀",
          cpu: 4,
          ram: 8,
          disk: 100,
          status: "ACTIVE",
        },
        {
          id: "VM-OPS-003",
          zone: "OPS_DEV",
          ip: "192.0.2.88",
          owner: "홍길동",
          empNo: "E10042",
          dept: "디지털기획팀",
          cpu: 8,
          ram: 16,
          disk: 250,
          status: "ACTIVE",
        },
        {
          id: "VM-SBC-011",
          zone: "SBC",
          ip: "192.0.2.54",
          owner: "정하은",
          empNo: "E10077",
          dept: "경영지원팀",
          cpu: 4,
          ram: 8,
          disk: 100,
          status: "ACTIVE",
        },
        {
          id: "VM-SMART-017",
          zone: "SMART",
          ip: "198.51.100.37",
          owner: "김민서",
          empNo: "E10118",
          dept: "디지털기획팀",
          cpu: 8,
          ram: 16,
          disk: 200,
          status: "ACTIVE",
        },
        {
          id: "VM-INET-012",
          zone: "INET",
          ip: "203.0.113.65",
          owner: "오승훈",
          empNo: "E10051",
          dept: "리스크관리팀",
          cpu: 4,
          ram: 8,
          disk: 100,
          status: "ACTIVE",
        },
      ],
      requests: [
        {
          id: "REQ-2026-101",
          category: "VM_CHANGE",
          zone: "SMART",
          title: "VM-SMART-014 메모리 증설 요청 (8GB → 16GB)",
          requester: "홍길동 대리",
          requesterEmpNo: "E10042",
          dept: "디지털기획팀",
          targetVmId: "VM-SMART-014",
          spec: "8 Core / 16 GB / 120 GB",
          requestDate: "2026-12-31",
          reason: "연말 경영리포트 시각화 검증 업무 증가로 메모리 및 코어 증설 필요",
          status: "IN_PROGRESS",
          stepIndex: 0,
          createdAt: "2026-12-30 09:40",
          history: [
            { step: "상신", actor: "홍길동 대리", action: "SUBMIT", note: "신규 신청서 상신 완료", at: "2026-12-30 09:40" },
          ],
        },
        {
          id: "REQ-2026-102",
          category: "VDI_APPLY",
          zone: "INET",
          title: "신규 입사 예정자 인터넷망 VDI 생성",
          requester: "정하은 주임",
          requesterEmpNo: "E10077",
          dept: "경영지원팀",
          targetVmId: "",
          spec: "4 Core / 8 GB / 100 GB",
          requestDate: "2027-01-04",
          reason: "외부 법령·시장 자료 조사 전용 인터넷 분리 VDI 발급",
          status: "IN_PROGRESS",
          stepIndex: 1,
          createdAt: "2026-12-30 10:12",
          history: [
            { step: "상신", actor: "정하은 주임", action: "SUBMIT", note: "입사일 기준 발급 요청", at: "2026-12-30 10:12" },
            { step: "부서 승인", actor: "정하은 부서장", action: "APPROVE", note: "업무 목적 확인 완료", at: "2026-12-30 11:05" },
          ],
        },
        {
          id: "REQ-2026-103",
          category: "TEAM_FOLDER",
          zone: "SMART",
          title: "팀폴더 [차세대_통계_TF] 읽기/쓰기 권한 신청",
          requester: "김민서 선임",
          requesterEmpNo: "E10118",
          dept: "디지털기획팀",
          targetVmId: "",
          folderKind: "TF",
          folderName: "차세대_통계_TF",
          folderPerm: "읽기/쓰기",
          requestDate: "2026-12-30",
          reason: "단기 공동 분석 자료 공유 (2027-03-31 종료 예정)",
          status: "IN_PROGRESS",
          stepIndex: 3,
          createdAt: "2026-12-29 15:20",
          history: [
            { step: "상신", actor: "김민서 선임", action: "SUBMIT", note: "TF 개설 신청", at: "2026-12-29 15:20" },
            { step: "부서 승인", actor: "이수민 팀장", action: "APPROVE", note: "승인", at: "2026-12-29 16:02" },
            { step: "실무자 확인", actor: "박준호 선임", action: "APPROVE", note: "쿼터 및 망 일치 확인", at: "2026-12-29 17:15" },
            { step: "팀장 검토", actor: "윤태호 팀장", action: "APPROVE", note: "반영 승인", at: "2026-12-30 09:08" },
          ],
        },
        {
          id: "REQ-2026-104",
          category: "HANDOVER",
          zone: "SBC",
          title: "VM-SBC-011 소유자 인수인계 완료 건",
          requester: "오승훈 차장",
          requesterEmpNo: "E10051",
          dept: "리스크관리팀",
          targetVmId: "VM-SBC-011",
          handoverTo: "정하은 (E10077)",
          requestDate: "2026-12-28",
          reason: "부서 이동에 따른 동일 SBC 망 내 소유자 변경",
          status: "COMPLETED",
          stepIndex: 5,
          createdAt: "2026-12-27 14:11",
          history: [
            { step: "상신", actor: "오승훈 차장", action: "SUBMIT", note: "동일 망 인수인계", at: "2026-12-27 14:11" },
            { step: "실무자 반영", actor: "박준호 선임", action: "APPLY", note: "CMDB 소유자 자동 이전", at: "2026-12-28 11:20" },
            { step: "부서, 신청자 확인", actor: "정하은 주임", action: "COMPLETE", note: "접속 이상 없음", at: "2026-12-28 13:45" },
          ],
        },
      ],
      notifications: [
        { id: "NTF-301", reqId: "REQ-2026-101", channel: "메일 · 메신저", recipient: "이수민 팀장", summary: "[결재 요청] VM-SMART-014 메모리 증설", status: "DELIVERED", at: "2026-12-30 09:40" },
        { id: "NTF-302", reqId: "REQ-2026-102", channel: "메일", recipient: "박준호 선임", summary: "[실무자 확인 요청] 인터넷망 VDI 생성", status: "DELIVERED", at: "2026-12-30 11:05" },
        { id: "NTF-303", reqId: "REQ-2026-103", channel: "메신저", recipient: "김민서 선임", summary: "[반영 대기] 팀폴더 권한 신청 검토 완료", status: "RETRY_NEEDED", at: "2026-12-30 09:08" },
      ],
      changeAudits: [
        {
          id: "AUD-9005",
          action: "REQUEST_SUBMIT",
          actor: "홍길동 (E10042)",
          target: "REQ-2026-101",
          summary: "VM-SMART-014 자원변경 신청서 상신",
          before: "null",
          after: '{"zone":"SMART","step":"DEPT_APPROVE","vm":"VM-SMART-014"}',
          at: "2026-12-30 09:40",
        },
        {
          id: "AUD-9004",
          action: "STEP_APPROVE",
          actor: "윤태호 팀장 (E20004)",
          target: "REQ-2026-103",
          summary: "팀폴더 신청 팀장 검토 승인 → 실무자 반영 단계",
          before: '{"step":"LEAD_REVIEW"}',
          after: '{"step":"STAFF_APPLY","zone":"SMART"}',
          at: "2026-12-30 09:08",
        },
        {
          id: "AUD-9003",
          action: "CMDB_SYNC_OWNER",
          actor: "박준호 선임 (E20015)",
          target: "VM-SBC-011",
          summary: "인수인계 반영으로 CMDB 소유자 자동 변경",
          before: '{"owner":"오승훈","zone":"SBC"}',
          after: '{"owner":"정하은","zone":"SBC"}',
          at: "2026-12-28 11:20",
        },
      ],
      loginAudits: [
        { id: "LOG-412", empNo: "E10042", actor: "홍길동", method: "PC_REGISTRY_SSO_V2", ip: "198.51.100.24", result: "SUCCESS", at: "2026-12-30 09:38" },
        { id: "LOG-411", empNo: "E10008", actor: "이수민", method: "PORTAL_POST_SSO", ip: "198.51.100.19", result: "SUCCESS", at: "2026-12-30 09:12" },
        { id: "LOG-410", empNo: "E20015", actor: "박준호", method: "PORTAL_POST_SSO", ip: "192.0.2.21", result: "SUCCESS", at: "2026-12-30 08:55" },
        { id: "LOG-409", empNo: "UNKNOWN", actor: "미등록 단말", method: "PC_REGISTRY_SSO_V2", ip: "203.0.113.99", result: "BLOCKED_ORIGIN", at: "2026-12-30 08:41" },
      ],
      folders: [
        { name: "디지털기획_공용문서", kind: "팀폴더", zone: "SMART", perm: "읽기/쓰기", owner: "홍길동" },
        { name: "보안점검_아카이브", kind: "프로젝트", zone: "OPS_DEV", perm: "읽기전용", owner: "박준호" },
      ],
      notices: [
        {
          id: "N1",
          tag: "필독",
          title: "4대 망분리 교차 신청 차단 정책 상시 적용 안내",
          body: "스마트워크·인터넷·SBC·운영/개발 망 간 교차 증설·인수인계·삭제 요청은 시스템 정책(400 NETWORK_ISOLATION_VIOLATION)으로 즉시 차단됩니다.",
        },
        {
          id: "N2",
          tag: "보안",
          title: "VDI 사번 자동 로그인(PC SSO) 15초 Nonce 검증 전환 완료",
          body: "로컬 루프백 에이전트를 통한 HMAC-SHA256 v2 어설션으로 별도 계정 입력 없이 안전하게 신청포탈에 접속할 수 있습니다.",
        },
        {
          id: "N3",
          tag: "점검",
          title: "연말정산 기간 Cloud PC 자원변경 처리 SLA 안내",
          body: "부서 승인 후 영업일 기준 4시간 이내 실무자 확인이 진행되며, 대량 증설 요청은 최소 2영업일 전 상신을 권장합니다.",
        },
      ],
      faqs: [
        {
          q: "보유 중인 Cloud PC의 IP나 사양을 모르고 자원변경을 신청할 수 있나요?",
          a: "네. 일반 직원 Home 화면의 보유 Cloud PC 카드에서 [자원변경] 버튼을 누르면 대상 VM과 소속 망이 자동으로 고정되어 실수 없이 상신할 수 있습니다.",
        },
        {
          q: "인수인계 시 다른 망에 있는 VM으로 이전할 수 있나요?",
          a: "불가합니다. 망분리 보안 규정상 동일한 망 내부에서만 소유자 이전이 가능하며, 타 망을 선택하면 상신 단계에서 자동 차단됩니다.",
        },
        {
          q: "반영 완료 후 CMDB 대장과 감사 로그는 따로 입력해야 하나요?",
          a: "아니요. IT 운영자가 [실무자 반영 완료]를 클릭하면 CMDB 스펙/소유자, 알림 발송이력, Before/After JSON 감사 원장이 동시에 자동 기록됩니다.",
        },
      ],
    };
  }

  let state = createInitialState();

  /* ------------------------------------------------------------------------
     Utility: Toasts, Clipboard, Formula Safe Export
     ------------------------------------------------------------------------ */
  function showGlobalToast(msg) {
    const host = document.getElementById("global-toast-host");
    if (!host) return;
    const node = el("div", { className: "global-toast", text: msg });
    host.appendChild(node);
    window.setTimeout(() => {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 2600);
  }

  function showSandboxToast(msg, kind, actionLabel, onAction) {
    const host = document.getElementById("sb-toast-host");
    if (!host) return;
    host.textContent = "";
    const cls = kind === "error" ? "sb-toast is-error" : kind === "success" ? "sb-toast is-success" : "sb-toast";
    const row = el("div", { className: cls }, [
      el("span", { text: msg }),
      actionLabel && onAction
        ? el("button", {
            type: "button",
            className: "btn btn-secondary btn-xs",
            text: actionLabel,
            onClick: onAction,
          })
        : null,
    ]);
    host.appendChild(row);
  }

  function copyText(text, successMsg) {
    const done = () => showGlobalToast(successMsg || "클립보드에 복사되었습니다.");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "readonly");
    ta.className = "hidden";
    document.body.appendChild(ta);
    ta.classList.remove("hidden");
    ta.select();
    try {
      document.execCommand("copy");
      if (cb) cb();
    } catch (_e) {
      showGlobalToast("복사 권한이 없어 직접 선택해 복사해 주세요.");
    }
    document.body.removeChild(ta);
  }

  function sanitizeSpreadsheetCell(val) {
    const s = String(val === null || val === undefined ? "" : val).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "");
    if (/^[=+\-@\t\r]/.test(s)) {
      return "'" + s;
    }
    return s;
  }

  function downloadSafeCsv() {
    const rows = REPORT_SERIES[state.reportMode];
    const header = ["구간", "스마트워크", "인터넷", "SBC", "운영/개발", "VoC 건수"];
    const lines = [header.join(",")];
    rows.forEach((r) => {
      const cells = [r.label, r.smart, r.inet, r.sbc, r.ops, r.voc].map((c) => {
        const safe = state.policyFormulaGuard ? sanitizeSpreadsheetCell(c) : String(c);
        return `"${safe.replace(/"/g, '""')}"`;
      });
      lines.push(cells.join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `vdi_report_${state.reportMode}_demo.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSandboxToast("수식 인젝션 방어가 적용된 데모 CSV 리포트를 다운로드했습니다.", "success");
  }

  function parseSpec(specStr) {
    const m = String(specStr || "").match(/(\d+)\s*Core\s*\/\s*(\d+)\s*GB\s*\/\s*(\d+)\s*GB/i);
    if (!m) return { cpu: 4, ram: 8, disk: 100 };
    return { cpu: Number(m[1]), ram: Number(m[2]), disk: Number(m[3]) };
  }

  /* ------------------------------------------------------------------------
     State Mutations (Workflow, CMDB Auto-Sync, Notifications, Audit)
     ------------------------------------------------------------------------ */
  function appendAudit(action, actor, target, summary, beforeObj, afterObj) {
    const seq = 9006 + state.changeAudits.length;
    state.changeAudits.unshift({
      id: `AUD-${seq}`,
      action,
      actor,
      target,
      summary,
      before: beforeObj === null ? "null" : JSON.stringify(beforeObj),
      after: afterObj === null ? "null" : JSON.stringify(afterObj),
      at: nowStamp(),
    });
  }

  function appendNotification(reqId, recipient, summary, status) {
    const seq = 304 + state.notifications.length;
    state.notifications.unshift({
      id: `NTF-${seq}`,
      reqId,
      channel: "메일 · 메신저",
      recipient,
      summary,
      status: status || "DELIVERED",
      at: nowStamp(),
    });
  }

  function submitRequest() {
    const cat = state.activeCategory;
    const zone = state.activeZone;
    const f = state.draftForm;
    const needsVm = cat === "VM_CHANGE" || cat === "VDI_DELETE" || cat === "HANDOVER";

    if (needsVm && state.selectedTargetVmId) {
      const vm = state.vms.find((v) => v.id === state.selectedTargetVmId);
      if (vm && vm.zone !== zone && state.policyCrossZoneBlock) {
        appendAudit(
          "POLICY_BLOCK_CROSS_ZONE",
          "홍길동 (E10042)",
          vm.id,
          `타 망 교차 요청 차단 (${ZONE_MAP[vm.zone].label} VM → ${ZONE_MAP[zone].label} 신청)`,
          { vmZone: vm.zone },
          { requestedZone: zone, code: "400 NETWORK_ISOLATION_VIOLATION" }
        );
        showSandboxToast(
          `[400 NETWORK_ISOLATION_VIOLATION] ${vm.id}는 ${ZONE_MAP[vm.zone].label} 망 자산입니다. ${ZONE_MAP[zone].label} 망으로 교차 신청할 수 없습니다.`,
          "error"
        );
        renderChromeCounts();
        return;
      }
    }

    if (cat === "VDI_DELETE" && !f.backupChecked) {
      showSandboxToast("삭제 신청 전 '데이터 백업 완료 확인' 체크박스에 동의해 주세요.", "error");
      return;
    }

    const reqId = `REQ-2026-${state.nextReqSeq++}`;
    let title = "";
    if (cat === "VDI_APPLY") title = `${f.targetUser || "신규 사용자"} ${ZONE_MAP[zone].label} VDI 신규 신청`;
    else if (cat === "VDI_DELETE") title = `${state.selectedTargetVmId || "대상 VM"} 삭제 신청`;
    else if (cat === "VM_CHANGE") title = `${state.selectedTargetVmId || "대상 VM"} 자원변경 (${f.specPreset})`;
    else if (cat === "TEAM_FOLDER") title = `${f.folderKind} [${f.folderName || "공유폴더"}] ${f.folderPerm} 신청`;
    else if (cat === "HANDOVER") title = `${state.selectedTargetVmId || "대상 VM"} 인수인계 → ${f.handoverTo}`;
    else title = `[기타] ${ZONE_MAP[zone].label} 서비스 요청`;

    const req = {
      id: reqId,
      category: cat,
      zone,
      title,
      requester: "홍길동 대리",
      requesterEmpNo: "E10042",
      dept: "디지털기획팀",
      targetVmId: needsVm ? state.selectedTargetVmId : "",
      spec: f.specPreset,
      folderKind: f.folderKind,
      folderName: f.folderName,
      folderPerm: f.folderPerm,
      handoverTo: f.handoverTo,
      requestDate: f.requestDate || todayDateStr(),
      reason: f.reason.trim() || `${CAT_MAP[cat].label} 데모 신청 (브라우저 라이브 체험)`,
      status: "IN_PROGRESS",
      stepIndex: 0,
      createdAt: nowStamp(),
      history: [
        { step: "상신", actor: "홍길동 대리", action: "SUBMIT", note: "신청서 상신 완료", at: nowStamp() },
      ],
    };

    state.requests.unshift(req);
    state.selectedReqId = reqId;
    appendNotification(reqId, state.defaultApprovers[0], `[결재 요청] ${title}`, "DELIVERED");
    appendAudit("REQUEST_SUBMIT", "홍길동 (E10042)", reqId, `${title} 상신`, null, {
      zone,
      category: cat,
      step: "DEPT_APPROVE",
    });

    state.draftForm.reason = "";
    renderAll();
    showSandboxToast(
      `신청서 ${reqId}가 상신되어 부서 승인자 결재함에 실시간 등록되었습니다.`,
      "success",
      "부서 승인자 결재함에서 보기 →",
      () => switchRole("APPROVER")
    );
  }

  function advanceRequest(reqId, actorLabel, comment) {
    const req = state.requests.find((r) => r.id === reqId);
    if (!req || req.status !== "IN_PROGRESS") return;

    const prevStepIdx = req.stepIndex;
    const prevLabel = STEP_LABELS[prevStepIdx];
    const note = (comment || "").trim() || `${prevLabel} 처리 완료`;

    if (prevStepIdx === 3) {
      applyCmdbSideEffect(req, actorLabel);
    }

    req.history.push({
      step: prevLabel,
      actor: actorLabel,
      action: prevStepIdx === 3 ? "APPLY" : prevStepIdx === 4 ? "COMPLETE" : "APPROVE",
      note,
      at: nowStamp(),
    });

    if (prevStepIdx >= 4) {
      req.stepIndex = 5;
      req.status = "COMPLETED";
      appendNotification(req.id, req.requester, `[최종 완료] ${req.title}`, "DELIVERED");
      appendAudit("REQUEST_COMPLETE", actorLabel, req.id, `${req.title} 최종 확인 완료`, { status: "IN_PROGRESS" }, { status: "COMPLETED" });
      showSandboxToast(`${req.id} 건이 최종 완료 처리되었습니다.`, "success");
    } else {
      req.stepIndex = prevStepIdx + 1;
      const nextLabel = STEP_LABELS[req.stepIndex];
      const nextActor = state.defaultApprovers[req.stepIndex] || "담당자";
      appendNotification(req.id, nextActor, `[${nextLabel} 대기] ${req.title}`, "DELIVERED");
      appendAudit("STEP_APPROVE", actorLabel, req.id, `${prevLabel} 승인 → ${nextLabel} 대기`, { step: prevLabel }, { step: nextLabel });

      if (prevStepIdx === 0 && state.role === "APPROVER") {
        showSandboxToast(
          `${req.id} 부서 승인 완료! 다음 단계는 '${nextLabel}'입니다.`,
          "success",
          "IT 운영자 화면으로 이동 →",
          () => switchRole("OPERATOR")
        );
      } else {
        showSandboxToast(`${req.id} '${prevLabel}' 완료 → '${nextLabel}' 단계로 전진했습니다.`, "success");
      }
    }

    renderAll();
  }

  function applyCmdbSideEffect(req, actorLabel) {
    if (req.category === "VDI_APPLY") {
      const num = String(state.nextVmSeq++).padStart(3, "0");
      const prefix = req.zone === "OPS_DEV" ? "OPS" : req.zone;
      const ipBase = req.zone === "SMART" ? "198.51.100." : req.zone === "INET" ? "203.0.113." : "192.0.2.";
      const spec = parseSpec(req.spec);
      const newVm = {
        id: `VM-${prefix}-${num}`,
        zone: req.zone,
        ip: `${ipBase}${120 + (state.nextVmSeq % 80)}`,
        owner: (req.title.split(" ")[0] || "신규사용자").slice(0, 6),
        empNo: "E109" + num.slice(-2),
        dept: req.dept,
        cpu: spec.cpu,
        ram: spec.ram,
        disk: spec.disk,
        status: "ACTIVE",
      };
      state.vms.unshift(newVm);
      req.targetVmId = newVm.id;
      appendAudit("CMDB_PROVISION", actorLabel, newVm.id, "신규 Cloud PC CMDB 자동 등록", null, newVm);
    } else if (req.category === "VM_CHANGE" && req.targetVmId) {
      const vm = state.vms.find((v) => v.id === req.targetVmId);
      if (vm) {
        const before = { cpu: vm.cpu, ram: vm.ram, disk: vm.disk };
        const spec = parseSpec(req.spec);
        vm.cpu = spec.cpu;
        vm.ram = spec.ram;
        vm.disk = spec.disk;
        appendAudit("CMDB_SPEC_UPDATE", actorLabel, vm.id, "자원변경 반영으로 CMDB 스펙 자동 현행화", before, spec);
      }
    } else if (req.category === "VDI_DELETE" && req.targetVmId) {
      const vm = state.vms.find((v) => v.id === req.targetVmId);
      if (vm) {
        const before = { status: vm.status };
        vm.status = "DELETED";
        appendAudit("CMDB_VM_DELETE", actorLabel, vm.id, "삭제 반영으로 CMDB 비활성화", before, { status: "DELETED" });
      }
    } else if (req.category === "HANDOVER" && req.targetVmId) {
      const vm = state.vms.find((v) => v.id === req.targetVmId);
      if (vm) {
        const before = { owner: vm.owner };
        const newOwner = String(req.handoverTo || "인수자").split(" ")[0];
        vm.owner = newOwner;
        appendAudit("CMDB_SYNC_OWNER", actorLabel, vm.id, "인수인계 반영으로 소유자 자동 이전", before, { owner: newOwner });
      }
    } else if (req.category === "TEAM_FOLDER") {
      state.folders.unshift({
        name: req.folderName || "공유폴더",
        kind: req.folderKind || "TF",
        zone: req.zone,
        perm: req.folderPerm || "읽기/쓰기",
        owner: req.requester.split(" ")[0],
      });
      appendAudit("FOLDER_ACL_APPLY", actorLabel, req.folderName || "공유폴더", "공유폴더 권한 자동 등록", null, {
        zone: req.zone,
        perm: req.folderPerm,
      });
    }
  }

  function rejectRequest(reqId, actorLabel, comment) {
    const req = state.requests.find((r) => r.id === reqId);
    if (!req || req.status !== "IN_PROGRESS") return;
    const reason = (comment || "").trim() || "보완 요청 (사유 재기재 후 재상신 필요)";
    const prevLabel = STEP_LABELS[req.stepIndex];
    req.status = "REJECTED";
    req.history.push({ step: prevLabel, actor: actorLabel, action: "REJECT", note: reason, at: nowStamp() });
    appendNotification(req.id, req.requester, `[반려 알림] ${req.title} — ${reason}`, "DELIVERED");
    appendAudit("STEP_REJECT", actorLabel, req.id, `${prevLabel} 단계 반려`, { step: prevLabel }, { status: "REJECTED", reason });
    renderAll();
    showSandboxToast(`${req.id} 건이 반려 처리되었으며 신청자 알림과 감사 원장에 기록되었습니다.`, "error");
  }

  function switchRole(role) {
    if (!ROLE_PERSONAS[role]) return;
    state.role = role;
    document.querySelectorAll(".role-tab").forEach((btn) => {
      const active = btn.getAttribute("data-role") === role;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    const persona = ROLE_PERSONAS[role];
    const pill = document.getElementById("sb-active-user-pill");
    if (pill) pill.textContent = `${persona.name} · ${persona.dept}`;
    const toastHost = document.getElementById("sb-toast-host");
    if (toastHost) toastHost.textContent = "";
    renderWorkspace();
  }

  /* ------------------------------------------------------------------------
     Chrome Counts & Hero Live Sync
     ------------------------------------------------------------------------ */
  function renderChromeCounts() {
    const myActive = state.requests.filter((r) => r.requesterEmpNo === "E10042" && r.status === "IN_PROGRESS").length;
    const deptWait = state.requests.filter((r) => r.status === "IN_PROGRESS" && r.stepIndex === 0).length;
    const opsWait = state.requests.filter((r) => r.status === "IN_PROGRESS" && r.stepIndex >= 1 && r.stepIndex <= 4).length;
    const totalPending = state.requests.filter((r) => r.status === "IN_PROGRESS").length;
    const activeVms = state.vms.filter((v) => v.status === "ACTIVE").length;

    const setTxt = (id, val) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(val);
    };
    setTxt("badge-role-USER", myActive);
    setTxt("badge-role-APPROVER", deptWait);
    setTxt("badge-role-OPERATOR", opsWait);
    setTxt("hero-kpi-pending", totalPending);
    setTxt("hero-kpi-vms", activeVms);
    setTxt("hero-kpi-audits", state.changeAudits.length + state.loginAudits.length);
  }

  /* ------------------------------------------------------------------------
     Role 1: USER (Home · Cloud PCs · 6×4 Form · Notices/FAQ)
     ------------------------------------------------------------------------ */
  function buildUserView() {
    const myVms = state.vms.filter((v) => v.status === "ACTIVE" && v.empNo === "E10042");
    const myReqs = state.requests.filter((r) => r.requesterEmpNo === "E10042");
    const pendingAll = state.requests.filter((r) => r.status === "IN_PROGRESS" && r.stepIndex === 0).length;
    const doneCnt = myReqs.filter((r) => r.status === "COMPLETED").length;

    const kpiRow = el("div", { className: "sb-kpi-row" }, [
      kpiCard("내 진행중 신청", myReqs.filter((r) => r.status === "IN_PROGRESS").length, "5단계 추적중"),
      kpiCard("내 보유 Cloud PC", myVms.length, "활성 자산"),
      kpiCard("결재 대기(전체)", pendingAll, "부서 승인 단계"),
      kpiCard("내 완료 건수", doneCnt, "감사 원장 기록"),
    ]);

    // Left column: Cloud PCs + Notices/FAQ
    const pcCards = myVms.map((vm) =>
      el("div", { className: "pc-card" }, [
        el("div", { className: "pc-card-top" }, [
          el("span", { className: "pc-name", text: vm.id }),
          zoneBadge(vm.zone),
        ]),
        el("div", { className: "pc-specs tabular-nums" }, [
          el("span", { text: `CPU ${vm.cpu} Core` }),
          el("span", { text: `RAM ${vm.ram} GB` }),
          el("span", { text: `Disk ${vm.disk} GB` }),
        ]),
        el("div", { className: "pc-actions" }, [
          el("span", { className: "pc-ip tabular-nums", text: vm.ip }),
          el("button", {
            type: "button",
            className: "btn btn-secondary btn-xs",
            text: "IP 복사",
            onClick: () => copyText(vm.ip, `${vm.id} 문서 표준 IP(${vm.ip})가 복사되었습니다.`),
          }),
          el("button", {
            type: "button",
            className: "btn btn-primary btn-xs",
            text: "자원변경",
            onClick: () => {
              state.activeCategory = "VM_CHANGE";
              state.activeZone = vm.zone;
              state.selectedTargetVmId = vm.id;
              state.draftForm.specPreset = vm.ram < 16 ? "8 Core / 16 GB / 200 GB" : "16 Core / 32 GB / 500 GB";
              renderWorkspace();
              showSandboxToast(`${vm.id} (${ZONE_MAP[vm.zone].label}) 정보가 자원변경 신청 폼에 자동 연동되었습니다.`, "success");
            },
          }),
        ]),
      ])
    );

    const pcPanel = el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("h3", { text: "내 보유 Cloud PC 정보" }),
        el("span", { className: "sb-muted", text: "RFC 5737 문서 표준 IP" }),
      ]),
      el("div", { className: "pc-grid" }, pcCards),
    ]);

    const faqPanel = el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("h3", { text: "공지사항 · FAQ" }),
        el("span", { className: "sb-muted", text: "클릭해 펼치기" }),
      ]),
      ...state.notices.map((n, idx) =>
        el("details", { className: "accordion-item", open: idx === 0 }, [
          el("summary", null, [
            el("span", null, [
              el("span", { className: "status-badge st-progress", text: n.tag }),
              " ",
              n.title,
            ]),
          ]),
          el("div", { className: "accordion-body", text: n.body }),
        ])
      ),
      ...state.faqs.map((f) =>
        el("details", { className: "accordion-item" }, [
          el("summary", { text: `Q. ${f.q}` }),
          el("div", { className: "accordion-body", text: f.a }),
        ])
      ),
    ]);

    // Right column: 6x4 Submission Form + My Requests
    const formPanel = buildRequestFormPanel();

    const myReqPanel = el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("h3", { text: "내 신청 내역" }),
        el("span", { className: "sb-muted tabular-nums", text: `총 ${myReqs.length}건` }),
      ]),
      el("div", { className: "table-wrap" }, [
        el("table", { className: "data-table" }, [
          el("thead", null, [
            el("tr", null, [
              el("th", { text: "신청번호" }),
              el("th", { text: "망" }),
              el("th", { text: "제목" }),
              el("th", { text: "상태" }),
            ]),
          ]),
          el(
            "tbody",
            null,
            myReqs.slice(0, 6).map((r) =>
              el("tr", null, [
                el("td", { className: "mono-cell tabular-nums", text: r.id }),
                el("td", null, [zoneBadge(r.zone)]),
                el("td", { text: r.title }),
                el("td", null, [statusBadge(r)]),
              ])
            )
          ),
        ]),
      ]),
    ]);

    return el("div", null, [
      kpiRow,
      el("div", { className: "sb-two-col" }, [
        el("div", null, [pcPanel, faqPanel]),
        el("div", null, [formPanel, myReqPanel]),
      ]),
    ]);
  }

  function buildRequestFormPanel() {
    const cat = CAT_MAP[state.activeCategory];
    const needsVm = state.activeCategory === "VM_CHANGE" || state.activeCategory === "VDI_DELETE" || state.activeCategory === "HANDOVER";
    const activeVms = state.vms.filter((v) => v.status === "ACTIVE");
    const selVm = activeVms.find((v) => v.id === state.selectedTargetVmId);
    const crossMismatch = needsVm && selVm && selVm.zone !== state.activeZone;

    const catTabs = el(
      "div",
      { className: "cat-tabs", role: "tablist", "aria-label": "신청 분류 6종" },
      CATEGORIES.map((c) =>
        el("button", {
          type: "button",
          role: "tab",
          "aria-selected": c.code === state.activeCategory ? "true" : "false",
          className: `cat-tab${c.code === state.activeCategory ? " is-active" : ""}`,
          text: c.label,
          onClick: () => {
            state.activeCategory = c.code;
            if ((c.code === "VM_CHANGE" || c.code === "VDI_DELETE" || c.code === "HANDOVER") && selVm) {
              state.activeZone = selVm.zone;
            }
            renderWorkspace();
          },
        })
      )
    );

    const zoneButtons = el(
      "div",
      { className: "zone-radio-group", role: "radiogroup", "aria-label": "대상 망 선택" },
      NETWORK_ZONES.map((z) =>
        el("button", {
          type: "button",
          role: "radio",
          "aria-checked": z.code === state.activeZone ? "true" : "false",
          className: `zone-chip${z.code === state.activeZone ? " is-selected" : ""}`,
          text: `${z.label} (${z.code})`,
          onClick: () => {
            state.activeZone = z.code;
            renderWorkspace();
          },
        })
      )
    );

    const fields = [];
    if (needsVm) {
      const vmSelect = el(
        "select",
        {
          id: "sb-vm-select",
          className: "form-control",
          onChange: (e) => {
            state.selectedTargetVmId = e.target.value;
            renderWorkspace();
          },
        },
        activeVms.map((v) =>
          el("option", {
            value: v.id,
            selected: v.id === state.selectedTargetVmId,
            text: `${v.id} · ${ZONE_MAP[v.zone].label} · ${v.ip} (${v.owner})`,
          })
        )
      );
      fields.push(el("div", { className: "field-block field-full" }, [
        el("label", { className: "field-label", for: "sb-vm-select", text: "대상 Cloud PC 선택 (다른 망 선택 시 차단 테스트 가능)" }),
        vmSelect,
      ]));
    }

    if (state.activeCategory === "VDI_APPLY") {
      fields.push(
        el("div", { className: "field-block" }, [
          el("label", { className: "field-label", for: "sb-target-user", text: "사용 대상자 (성명/사번)" }),
          el("input", {
            id: "sb-target-user",
            type: "text",
            className: "form-control",
            value: state.draftForm.targetUser,
            onInput: (e) => { state.draftForm.targetUser = e.target.value; },
          }),
        ]),
        el("div", { className: "field-block" }, [
          el("label", { className: "field-label", for: "sb-spec-select", text: "요청 사양" }),
          el("select", {
            id: "sb-spec-select",
            className: "form-control",
            onChange: (e) => { state.draftForm.specPreset = e.target.value; },
          }, [
            "4 Core / 8 GB / 100 GB",
            "4 Core / 8 GB / 120 GB",
            "8 Core / 16 GB / 200 GB",
            "16 Core / 32 GB / 500 GB",
          ].map((opt) => el("option", { value: opt, selected: opt === state.draftForm.specPreset, text: opt })))
        ])
      );
    } else if (state.activeCategory === "VM_CHANGE") {
      fields.push(
        el("div", { className: "field-block field-full" }, [
          el("label", { className: "field-label", for: "sb-spec-change", text: "변경 희망 사양" }),
          el("select", {
            id: "sb-spec-change",
            className: "form-control",
            onChange: (e) => { state.draftForm.specPreset = e.target.value; },
          }, [
            "4 Core / 8 GB / 120 GB",
            "8 Core / 16 GB / 200 GB",
            "12 Core / 24 GB / 300 GB",
            "16 Core / 32 GB / 500 GB",
          ].map((opt) => el("option", { value: opt, selected: opt === state.draftForm.specPreset, text: opt })))
        ])
      );
    } else if (state.activeCategory === "VDI_DELETE") {
      fields.push(
        el("div", { className: "field-block field-full" }, [
          el("label", { className: "checkbox-row" }, [
            el("input", {
              type: "checkbox",
              checked: state.draftForm.backupChecked,
              onChange: (e) => { state.draftForm.backupChecked = e.target.checked; },
            }),
            "삭제 대상 Cloud PC의 내부 자료 백업 완료를 확인했습니다.",
          ]),
        ])
      );
    } else if (state.activeCategory === "TEAM_FOLDER") {
      fields.push(
        el("div", { className: "field-block" }, [
          el("label", { className: "field-label", for: "sb-folder-kind", text: "폴더 구분" }),
          el("select", {
            id: "sb-folder-kind",
            className: "form-control",
            onChange: (e) => { state.draftForm.folderKind = e.target.value; },
          }, ["팀폴더", "프로젝트", "TF"].map((opt) =>
            el("option", { value: opt, selected: opt === state.draftForm.folderKind, text: opt })
          )),
        ]),
        el("div", { className: "field-block" }, [
          el("label", { className: "field-label", for: "sb-folder-perm", text: "요청 권한" }),
          el("select", {
            id: "sb-folder-perm",
            className: "form-control",
            onChange: (e) => { state.draftForm.folderPerm = e.target.value; },
          }, ["읽기/쓰기", "읽기전용", "권한제거"].map((opt) =>
            el("option", { value: opt, selected: opt === state.draftForm.folderPerm, text: opt })
          )),
        ]),
        el("div", { className: "field-block field-full" }, [
          el("label", { className: "field-label", for: "sb-folder-name", text: "폴더명" }),
          el("input", {
            id: "sb-folder-name",
            type: "text",
            className: "form-control",
            value: state.draftForm.folderName,
            onInput: (e) => { state.draftForm.folderName = e.target.value; },
          }),
        ])
      );
    } else if (state.activeCategory === "HANDOVER") {
      fields.push(
        el("div", { className: "field-block field-full" }, [
          el("label", { className: "field-label", for: "sb-handover-to", text: "인수자 (성명/사번)" }),
          el("input", {
            id: "sb-handover-to",
            type: "text",
            className: "form-control",
            value: state.draftForm.handoverTo,
            onInput: (e) => { state.draftForm.handoverTo = e.target.value; },
          }),
        ])
      );
    }

    fields.push(
      el("div", { className: "field-block" }, [
        el("label", { className: "field-label", for: "sb-req-date", text: cat.defaultDateLabel }),
        el("input", {
          id: "sb-req-date",
          type: "date",
          className: "form-control",
          value: state.draftForm.requestDate,
          onChange: (e) => { state.draftForm.requestDate = e.target.value; },
        }),
      ]),
      el("div", { className: "field-block" }, [
        el("label", { className: "field-label", text: "1차 부서 결재자" }),
        el("input", {
          type: "text",
          className: "form-control",
          value: state.defaultApprovers[0],
          disabled: true,
        }),
      ]),
      el("div", { className: "field-block field-full" }, [
        el("label", { className: "field-label", for: "sb-reason", text: "상세 신청 사유" }),
        el("textarea", {
          id: "sb-reason",
          rows: 2,
          className: "form-control",
          placeholder: "업무 목적 및 필요 기간을 입력해 주세요.",
          value: state.draftForm.reason,
          onInput: (e) => { state.draftForm.reason = e.target.value; },
        }),
      ])
    );

    const mismatchBanner = crossMismatch
      ? el("div", { className: "policy-alert" }, [
          `⚠ 망분리 교차 경고: 선택한 자산(${selVm.id})은 '${ZONE_MAP[selVm.zone].label}' 망입니다. 현재 선택된 '${ZONE_MAP[state.activeZone].label}' 망으로 상신하면 `,
          state.policyCrossZoneBlock
            ? "400 NETWORK_ISOLATION_VIOLATION으로 자동 차단됩니다."
            : "관리자 정책 해제로 경고만 표시됩니다.",
        ])
      : null;

    return el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("h3", { text: "6종 × 4대 망 모의 신청서 작성" }),
        el("span", { className: "sb-muted", text: "5단계 전자결재 자동 배정" }),
      ]),
      catTabs,
      el("div", { className: "field-block" }, [
        el("span", { className: "field-label", text: "대상 망 선택 (망분리 정책)" }),
        zoneButtons,
      ]),
      el("div", { className: "notice-box" }, [
        el("strong", { text: "주의사항 · " }),
        cat.notice,
      ]),
      mismatchBanner,
      el("div", { className: "form-grid" }, fields),
      el("div", { className: "inline-note" }, [
        el("strong", { text: "자동 결재라인: " }),
        `부서 승인(${state.defaultApprovers[0].split(" ")[0]}) → 실무자 확인 → 팀장 검토 → 실무자 반영 → 부서, 신청자 확인`,
      ]),
      el("div", { className: "action-bar" }, [
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: `${cat.label} 신청서 상신하기`,
          onClick: submitRequest,
        }),
        needsVm && selVm && selVm.zone === state.activeZone
          ? el("button", {
              type: "button",
              className: "btn btn-outline btn-sm",
              text: "타 망 교차 차단 테스트",
              onClick: () => {
                state.activeZone = selVm.zone === "SMART" ? "INET" : "SMART";
                renderWorkspace();
              },
            })
          : null,
      ]),
    ]);
  }

  /* ------------------------------------------------------------------------
     Role 2: APPROVER (Dept Approval Queue & 5-Step Detail Action)
     ------------------------------------------------------------------------ */
  function buildApproverView() {
    const filtered = state.requests.filter((r) => {
      if (state.approverFilter === "PENDING") return r.status === "IN_PROGRESS" && r.stepIndex === 0;
      if (state.approverFilter === "ACTIVE") return r.status === "IN_PROGRESS";
      return r.status === "COMPLETED" || r.status === "REJECTED";
    });

    if (filtered.length > 0 && !filtered.some((r) => r.id === state.selectedReqId)) {
      state.selectedReqId = filtered[0].id;
    }
    const activeReq = state.requests.find((r) => r.id === state.selectedReqId) || filtered[0] || null;

    const filterBar = el("div", { className: "subtab-bar" }, [
      subTab("PENDING", `내 결재 대기 (${state.requests.filter((r) => r.status === "IN_PROGRESS" && r.stepIndex === 0).length})`, state.approverFilter, (v) => {
        state.approverFilter = v;
        renderWorkspace();
      }),
      subTab("ACTIVE", `전체 진행중 (${state.requests.filter((r) => r.status === "IN_PROGRESS").length})`, state.approverFilter, (v) => {
        state.approverFilter = v;
        renderWorkspace();
      }),
      subTab("CLOSED", `반려 · 완료 (${state.requests.filter((r) => r.status !== "IN_PROGRESS").length})`, state.approverFilter, (v) => {
        state.approverFilter = v;
        renderWorkspace();
      }),
    ]);

    const listPanel = el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("h3", { text: "결재함 목록" }),
        el("span", { className: "sb-muted", text: "행 클릭 시 상세 결재선 표시" }),
      ]),
      filterBar,
      filtered.length === 0
        ? el("div", { className: "inline-note", text: "해당 조건의 결재 건이 없습니다. 일반 직원 탭에서 새 신청서를 상신하거나 필터를 전환해 보세요." })
        : el("div", { className: "table-wrap" }, [
            el("table", { className: "data-table" }, [
              el("thead", null, [
                el("tr", null, [
                  el("th", { text: "신청번호" }),
                  el("th", { text: "분류/망" }),
                  el("th", { text: "제목" }),
                  el("th", { text: "상태" }),
                ]),
              ]),
              el(
                "tbody",
                null,
                filtered.map((r) =>
                  el(
                    "tr",
                    {
                      className: activeReq && activeReq.id === r.id ? "is-selected-row" : "",
                      onClick: () => {
                        state.selectedReqId = r.id;
                        renderWorkspace();
                      },
                    },
                    [
                      el("td", { className: "mono-cell tabular-nums", text: r.id }),
                      el("td", null, [zoneBadge(r.zone)]),
                      el("td", { text: r.title }),
                      el("td", null, [statusBadge(r)]),
                    ]
                  )
                )
              ),
            ]),
          ]),
    ]);

    const detailPanel = activeReq
      ? buildRequestDetailPanel(activeReq, "APPROVER")
      : el("div", { className: "sb-panel" }, [
          el("div", { className: "inline-note", text: "좌측 목록에서 결재 건을 선택해 주세요." }),
        ]);

    return el("div", { className: "sb-two-col" }, [listPanel, detailPanel]);
  }

  function buildRequestDetailPanel(req, mode) {
    const commentInput = el("input", {
      type: "text",
      className: "form-control",
      placeholder: "승인 의견 또는 반려 사유 입력 (선택)",
    });

    const stepper = el(
      "div",
      { className: "stepper", "aria-label": "5단계 전자결재 진행 상태" },
      STEP_LABELS.map((label, idx) => {
        let cls = "step-node";
        if (req.status === "COMPLETED" || idx < req.stepIndex) cls += " is-done";
        else if (req.status === "REJECTED" && idx === req.stepIndex) cls += " is-rejected";
        else if (req.status === "IN_PROGRESS" && idx === req.stepIndex) cls += " is-current";
        const actor = (state.defaultApprovers[idx] || "").split(" ")[0] || "담당자";
        return el("div", { className: cls }, [
          el("span", { className: "step-num tabular-nums", text: `STEP 0${idx + 1}` }),
          el("span", { className: "step-title", text: label }),
          el("span", { className: "step-actor", text: actor }),
        ]);
      })
    );

    const canApproveAsApprover = mode === "APPROVER" && req.status === "IN_PROGRESS";
    const canActAsOperator = mode === "OPERATOR" && req.status === "IN_PROGRESS";
    const actorName = mode === "APPROVER" ? ROLE_PERSONAS.APPROVER.name : ROLE_PERSONAS.OPERATOR.name;

    let actionControls = null;
    if (canApproveAsApprover) {
      actionControls = el("div", null, [
        commentInput,
        el("div", { className: "action-bar" }, [
          el("button", {
            type: "button",
            className: "btn btn-success",
            text: `✓ ${STEP_LABELS[req.stepIndex]} 승인`,
            onClick: () => advanceRequest(req.id, actorName, commentInput.value),
          }),
          el("button", {
            type: "button",
            className: "btn btn-danger",
            text: "✕ 반려",
            onClick: () => rejectRequest(req.id, actorName, commentInput.value),
          }),
        ]),
      ]);
    } else if (canActAsOperator) {
      const btnText = req.stepIndex === 3
        ? "⚡ 실무자 반영 완료 (CMDB · 알림 · 감사 자동 연동)"
        : `✓ ${STEP_LABELS[req.stepIndex]} 완료 처리`;
      actionControls = el("div", null, [
        commentInput,
        el("div", { className: "action-bar" }, [
          el("button", {
            type: "button",
            className: "btn btn-primary",
            text: btnText,
            onClick: () => advanceRequest(req.id, actorName, commentInput.value),
          }),
          el("button", {
            type: "button",
            className: "btn btn-danger btn-sm",
            text: "반려",
            onClick: () => rejectRequest(req.id, actorName, commentInput.value),
          }),
        ]),
      ]);
    } else {
      actionControls = el("div", {
        className: "inline-note",
        text: req.status === "COMPLETED"
          ? "모든 결재와 반영, 최종 확인이 완료되어 감사 원장에 보존되었습니다."
          : "반려된 신청 건입니다. 사유는 아래 처리 이력 및 감사 원장에 기록되어 있습니다.",
      });
    }

    return el("div", { className: "sb-panel" }, [
      el("div", { className: "sb-panel-head" }, [
        el("div", null, [
          el("div", { className: "sb-muted mono-cell", text: req.id }),
          el("h3", { text: req.title }),
        ]),
        statusBadge(req),
      ]),
      el("div", { className: "detail-meta-grid" }, [
        el("div", null, [el("strong", { text: "신청자 / 부서" }), `${req.requester} · ${req.dept}`]),
        el("div", null, [el("strong", { text: "대상 망 / 분류" }), `${ZONE_MAP[req.zone].label} · ${CAT_MAP[req.category].label}`]),
        el("div", null, [el("strong", { text: "대상 자산 / 요청값" }), req.targetVmId || req.folderName || req.spec || "-"]),
        el("div", null, [el("strong", { text: "요청일" }), req.requestDate]),
        el("div", { className: "field-full" }, [el("strong", { text: "상세 사유" }), req.reason]),
      ]),
      stepper,
      actionControls,
      el("div", { className: "inline-note" }, [
        el("strong", { text: "처리 이력" }),
        el(
          "ul",
          { className: "modal-list" },
          req.history.map((h) => el("li", { text: `[${h.at}] ${h.step} · ${h.actor} — ${h.note}` }))
        ),
      ]),
    ]);
  }

  /* ------------------------------------------------------------------------
     Role 3: OPERATOR (Apply Queue · Live CMDB Ledger · Notifications)
     ------------------------------------------------------------------------ */
  function buildOperatorView() {
    const queue = state.requests.filter((r) => r.status === "IN_PROGRESS");
    const activeVms = state.vms.filter((v) => v.status === "ACTIVE");

    const subtabs = el("div", { className: "subtab-bar" }, [
      subTab("QUEUE", `실무 반영 · 처리 대기 (${queue.length})`, state.operatorSubtab, (v) => {
        state.operatorSubtab = v;
        renderWorkspace();
      }),
      subTab("CMDB", `CMDB 자산 대장 (${activeVms.length} VM · ${state.folders.length} 폴더)`, state.operatorSubtab, (v) => {
        state.operatorSubtab = v;
        renderWorkspace();
      }),
      subTab("NOTIFY", `알림 발송이력 (${state.notifications.length})`, state.operatorSubtab, (v) => {
        state.operatorSubtab = v;
        renderWorkspace();
      }),
    ]);

    if (state.operatorSubtab === "CMDB") {
      return el("div", null, [
        subtabs,
        el("div", { className: "sb-panel" }, [
          el("div", { className: "sb-panel-head" }, [
            el("h3", { text: "실시간 연동 CMDB Cloud PC 자산 대장" }),
            el("span", { className: "sb-muted", text: "실무자 반영 시 자동 추가/수정/삭제/이전" }),
          ]),
          el("div", { className: "table-wrap" }, [
            el("table", { className: "data-table" }, [
              el("thead", null, [
                el("tr", null, [
                  el("th", { text: "VM ID" }),
                  el("th", { text: "망 구분" }),
                  el("th", { text: "문서 표준 IP" }),
                  el("th", { text: "소유자" }),
                  el("th", { text: "사양 (C / RAM / Disk)" }),
                  el("th", { text: "상태" }),
                ]),
              ]),
              el(
                "tbody",
                null,
                state.vms.map((v) =>
                  el("tr", null, [
                    el("td", { className: "mono-cell", text: v.id }),
                    el("td", null, [zoneBadge(v.zone)]),
                    el("td", { className: "mono-cell tabular-nums", text: v.ip }),
                    el("td", { text: `${v.owner} (${v.dept})` }),
                    el("td", { className: "mono-cell tabular-nums", text: `${v.cpu}C / ${v.ram}GB / ${v.disk}GB` }),
                    el("td", null, [
                      el("span", {
                        className: `status-badge ${v.status === "ACTIVE" ? "st-done" : "st-neutral"}`,
                        text: v.status === "ACTIVE" ? "운용중" : "삭제됨",
                      }),
                    ]),
                  ])
                )
              ),
            ]),
          ]),
        ]),
        el("div", { className: "sb-panel" }, [
          el("div", { className: "sb-panel-head" }, [el("h3", { text: "공유폴더 · TF 권한 현황" })]),
          el("div", { className: "table-wrap" }, [
            el("table", { className: "data-table" }, [
              el("thead", null, [
                el("tr", null, [
                  el("th", { text: "폴더명" }),
                  el("th", { text: "구분" }),
                  el("th", { text: "망" }),
                  el("th", { text: "권한" }),
                  el("th", { text: "신청자" }),
                ]),
              ]),
              el(
                "tbody",
                null,
                state.folders.map((fd) =>
                  el("tr", null, [
                    el("td", { className: "mono-cell", text: fd.name }),
                    el("td", { text: fd.kind }),
                    el("td", null, [zoneBadge(fd.zone)]),
                    el("td", { text: fd.perm }),
                    el("td", { text: fd.owner }),
                  ])
                )
              ),
            ]),
          ]),
        ]),
      ]);
    }

    if (state.operatorSubtab === "NOTIFY") {
      return el("div", null, [
        subtabs,
        el("div", { className: "sb-panel" }, [
          el("div", { className: "sb-panel-head" }, [
            el("h3", { text: "알림 발송이력 (메일 · 메신저 모의 연동)" }),
            el("span", { className: "sb-muted", text: "실패 건 원클릭 재발송 가능" }),
          ]),
          el("div", { className: "table-wrap" }, [
            el("table", { className: "data-table" }, [
              el("thead", null, [
                el("tr", null, [
                  el("th", { text: "ID" }),
                  el("th", { text: "수신자" }),
                  el("th", { text: "내용" }),
                  el("th", { text: "상태" }),
                  el("th", { text: "일시" }),
                  el("th", { text: "작업" }),
                ]),
              ]),
              el(
                "tbody",
                null,
                state.notifications.map((n) =>
                  el("tr", null, [
                    el("td", { className: "mono-cell tabular-nums", text: n.id }),
                    el("td", { text: n.recipient }),
                    el("td", { text: n.summary }),
                    el("td", null, [
                      el("span", {
                        className: `status-badge ${n.status === "DELIVERED" ? "st-done" : "st-pending"}`,
                        text: n.status === "DELIVERED" ? "발송완료" : "재시도필요",
                      }),
                    ]),
                    el("td", { className: "mono-cell tabular-nums", text: n.at }),
                    el("td", null, [
                      el("button", {
                        type: "button",
                        className: "btn btn-secondary btn-xs",
                        text: "재발송",
                        onClick: () => {
                          n.status = "DELIVERED";
                          n.at = nowStamp();
                          appendAudit("NOTIF_RESEND", ROLE_PERSONAS.OPERATOR.name, n.id, `알림(${n.recipient}) 수동 재발송 완료`, { status: "PREV" }, { status: "DELIVERED" });
                          renderWorkspace();
                          showSandboxToast(`${n.id} 알림을 '${n.recipient}'에게 재발송했습니다.`, "success");
                        },
                      }),
                    ]),
                  ])
                )
              ),
            ]),
          ]),
        ]),
      ]);
    }

    if (queue.length > 0 && !queue.some((r) => r.id === state.selectedReqId)) {
      state.selectedReqId = queue[0].id;
    }
    const activeReq = queue.find((r) => r.id === state.selectedReqId) || null;

    return el("div", null, [
      subtabs,
      el("div", { className: "sb-two-col" }, [
        el("div", { className: "sb-panel" }, [
          el("div", { className: "sb-panel-head" }, [
            el("h3", { text: "운영자 실무 처리 큐" }),
            el("span", { className: "sb-muted", text: "단계별 원클릭 반영" }),
          ]),
          queue.length === 0
            ? el("div", { className: "inline-note", text: "현재 대기 중인 작업이 없습니다." })
            : el("div", { className: "table-wrap" }, [
                el("table", { className: "data-table" }, [
                  el("thead", null, [
                    el("tr", null, [
                      el("th", { text: "신청번호" }),
                      el("th", { text: "망" }),
                      el("th", { text: "요청명" }),
                      el("th", { text: "단계" }),
                    ]),
                  ]),
                  el(
                    "tbody",
                    null,
                    queue.map((r) =>
                      el(
                        "tr",
                        {
                          className: activeReq && activeReq.id === r.id ? "is-selected-row" : "",
                          onClick: () => {
                            state.selectedReqId = r.id;
                            renderWorkspace();
                          },
                        },
                        [
                          el("td", { className: "mono-cell tabular-nums", text: r.id }),
                          el("td", null, [zoneBadge(r.zone)]),
                          el("td", { text: r.title }),
                          el("td", null, [statusBadge(r)]),
                        ]
                      )
                    )
                  ),
                ]),
              ]),
        ]),
        activeReq
          ? buildRequestDetailPanel(activeReq, "OPERATOR")
          : el("div", { className: "sb-panel" }, [
              el("div", { className: "inline-note", text: "좌측 큐에서 처리할 항목을 선택하세요." }),
            ]),
      ]),
    ]);
  }

  /* ------------------------------------------------------------------------
     Role 4: ADMIN (SVG Reports · Immutable Audit Ledger · Approver Settings)
     ------------------------------------------------------------------------ */
  function buildAdminView() {
    const subtabs = el("div", { className: "subtab-bar" }, [
      subTab("REPORTS", "리포트 (VM 사용량 · VoC SVG)", state.adminSubtab, (v) => {
        state.adminSubtab = v;
        renderWorkspace();
      }),
      subTab("AUDIT", `불변 감사원장 (${state.changeAudits.length + state.loginAudits.length})`, state.adminSubtab, (v) => {
        state.adminSubtab = v;
        renderWorkspace();
      }),
      subTab("SETTINGS", "결재자 순서 · 보안 정책 설정", state.adminSubtab, (v) => {
        state.adminSubtab = v;
        renderWorkspace();
      }),
    ]);

    if (state.adminSubtab === "AUDIT") {
      return el("div", null, [subtabs, buildAuditView()]);
    }
    if (state.adminSubtab === "SETTINGS") {
      return el("div", null, [subtabs, buildSettingsView()]);
    }
    return el("div", null, [subtabs, buildReportView()]);
  }

  function buildReportView() {
    const rawSeries = REPORT_SERIES[state.reportMode];
    // Reflect live sandbox VM changes subtly on latest bucket
    const activeVms = state.vms.filter((v) => v.status === "ACTIVE");
    const extraSmart = activeVms.filter((v) => v.zone === "SMART").length - 2;
    const extraInet = activeVms.filter((v) => v.zone === "INET").length - 2;
    const extraSbc = activeVms.filter((v) => v.zone === "SBC").length - 1;
    const extraOps = activeVms.filter((v) => v.zone === "OPS_DEV").length - 1;

    const series = rawSeries.map((pt, i) => {
      if (i !== rawSeries.length - 1) return pt;
      return {
        label: pt.label,
        smart: Math.max(0, pt.smart + extraSmart),
        inet: Math.max(0, pt.inet + extraInet),
        sbc: Math.max(0, pt.sbc + extraSbc),
        ops: Math.max(0, pt.ops + extraOps),
        voc: pt.voc,
      };
    });

    const totals = series.reduce(
      (acc, r) => ({
        smart: acc.smart + r.smart,
        inet: acc.inet + r.inet,
        sbc: acc.sbc + r.sbc,
        ops: acc.ops + r.ops,
        voc: acc.voc + r.voc,
      }),
      { smart: 0, inet: 0, sbc: 0, ops: 0, voc: 0 }
    );
    const grandVm = totals.smart + totals.inet + totals.sbc + totals.ops;

    const safeIdx = Math.min(state.selectedChartIdx, series.length - 1);
    const focusPt = series[safeIdx];

    const readout = el("div", { className: "chart-readout tabular-nums", id: "chart-readout" }, [
      el("strong", { text: `[${focusPt.label}]` }),
      el("span", { text: `스마트워크 ${focusPt.smart}` }),
      el("span", { text: `인터넷 ${focusPt.inet}` }),
      el("span", { text: `SBC ${focusPt.sbc}` }),
      el("span", { text: `운영/개발 ${focusPt.ops}` }),
      el("span", { text: `VoC ${focusPt.voc}건` }),
    ]);

    const svgChart = buildComboSvgChart(series, (idx) => {
      state.selectedChartIdx = idx;
      const pt = series[idx];
      readout.textContent = "";
      [
        el("strong", { text: `[${pt.label}]` }),
        el("span", { text: `스마트워크 ${pt.smart}` }),
        el("span", { text: `인터넷 ${pt.inet}` }),
        el("span", { text: `SBC ${pt.sbc}` }),
        el("span", { text: `운영/개발 ${pt.ops}` }),
        el("span", { text: `VoC ${pt.voc}건` }),
      ].forEach((n) => readout.appendChild(n));
    });

    const formulaBox = state.formulaPreviewOpen
      ? el("div", { className: "inline-note" }, [
          el("strong", { text: "OpenXML / CSV 수식 인젝션 방어 미리보기: " }),
          "외부 입력값이 ",
          el("code", { text: "=CMD|' /C calc'!A0" }),
          " 또는 ",
          el("code", { text: "+SUM(A1:A2)" }),
          " 로 시작할 때 → ",
          el("code", { text: sanitizeSpreadsheetCell("=CMD|' /C calc'!A0") }),
          " / ",
          el("code", { text: sanitizeSpreadsheetCell("+SUM(A1:A2)") }),
          " 로 자동 이스케이프됩니다.",
        ])
      : null;

    return el("div", null, [
      el("div", { className: "sb-kpi-row" }, [
        kpiCard("누적 VM 사용 지표", grandVm.toLocaleString("ko-KR"), "4대 망 합산"),
        kpiCard("스마트워크 비중", `${Math.round((totals.smart / grandVm) * 100)}%`, `${totals.smart.toLocaleString("ko-KR")} 단위`),
        kpiCard("VoC 접수 합계", totals.voc.toLocaleString("ko-KR"), "추세 꺾은선"),
        kpiCard("활성 Cloud PC", activeVms.length, "실시간 반영"),
      ]),
      el("div", { className: "sb-panel" }, [
        el("div", { className: "chart-toolbar" }, [
          el("div", { className: "segmented", role: "group", "aria-label": "리포트 기간 전환" }, [
            segBtn("daily", "일별", state.reportMode),
            segBtn("monthly", "월별", state.reportMode),
            segBtn("period", "기간", state.reportMode),
          ]),
          el("div", { className: "action-bar" }, [
            el("button", {
              type: "button",
              className: "btn btn-outline btn-xs",
              text: "수식 방어 검증 보기",
              onClick: () => {
                state.formulaPreviewOpen = !state.formulaPreviewOpen;
                renderWorkspace();
              },
            }),
            el("button", {
              type: "button",
              className: "btn btn-secondary btn-xs",
              text: "안전 CSV 다운로드",
              onClick: downloadSafeCsv,
            }),
          ]),
        ]),
        el("div", { className: "chart-legend" }, [
          legendItem("sw-smart", "스마트워크"),
          legendItem("sw-inet", "인터넷"),
          legendItem("sw-sbc", "SBC"),
          legendItem("sw-ops", "운영/개발"),
          legendItem("sw-voc", "VoC 추이(우축)"),
        ]),
        el("div", { className: "chart-svg-wrap" }, [svgChart]),
        readout,
        formulaBox,
      ]),
    ]);
  }

  function segBtn(mode, label, current) {
    return el("button", {
      type: "button",
      className: `seg-btn${mode === current ? " is-active" : ""}`,
      "aria-pressed": mode === current ? "true" : "false",
      text: label,
      onClick: () => {
        state.reportMode = mode;
        state.selectedChartIdx = REPORT_SERIES[mode].length - 1;
        renderWorkspace();
      },
    });
  }

  function legendItem(swatchClass, label) {
    return el("span", { className: "legend-item" }, [
      el("span", { className: `legend-swatch ${swatchClass}`, "aria-hidden": "true" }),
      label,
    ]);
  }

  function buildComboSvgChart(series, onSelect) {
    const W = 720;
    const H = 260;
    const pad = { top: 24, right: 48, bottom: 34, left: 48 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const maxStack = Math.max(10, ...series.map((d) => d.smart + d.inet + d.sbc + d.ops));
    const maxVoc = Math.max(5, ...series.map((d) => d.voc));

    const svg = svgEl("svg", {
      viewBox: `0 0 ${W} ${H}`,
      className: "report-svg",
      role: "img",
      "aria-label": "4대 망별 VM 사용량 누적 막대 및 VoC 추이 꺾은선 복합 차트",
    });

    // Horizontal Gridlines
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (plotH * i) / 4;
      const val = Math.round(maxStack * (1 - i / 4));
      const vocVal = Math.round(maxVoc * (1 - i / 4));
      svg.appendChild(svgEl("line", { x1: pad.left, y1: y, x2: W - pad.right, y2: y, className: "chart-grid-line" }));
      svg.appendChild(svgEl("text", { x: pad.left - 8, y: y + 4, "text-anchor": "end", className: "chart-axis-text", text: val }));
      svg.appendChild(svgEl("text", { x: W - pad.right + 8, y: y + 4, "text-anchor": "start", className: "chart-axis-text", text: `${vocVal}` }));
    }

    const slotW = plotW / series.length;
    const barW = Math.min(48, slotW * 0.56);
    const vocPoints = [];

    series.forEach((d, i) => {
      const cx = pad.left + slotW * i + slotW / 2;
      const bx = cx - barW / 2;
      let yCursor = pad.top + plotH;

      const segments = [
        { val: d.smart, cls: "chart-bar-smart" },
        { val: d.inet, cls: "chart-bar-inet" },
        { val: d.sbc, cls: "chart-bar-sbc" },
        { val: d.ops, cls: "chart-bar-ops" },
      ];

      const group = svgEl("g", { tabindex: "0", role: "button", "aria-label": `${d.label} 상세 수치 보기` });
      segments.forEach((seg) => {
        const h = Math.max(0, (seg.val / maxStack) * plotH);
        yCursor -= h;
        group.appendChild(svgEl("rect", { x: bx, y: yCursor, width: barW, height: h, className: seg.cls, rx: 1.5 }));
      });
      group.appendChild(svgEl("text", { x: cx, y: H - 10, "text-anchor": "middle", className: "chart-axis-text", text: d.label }));
      group.addEventListener("mouseenter", () => onSelect(i));
      group.addEventListener("click", () => onSelect(i));
      group.addEventListener("focus", () => onSelect(i));
      svg.appendChild(group);

      const vy = pad.top + plotH - (d.voc / maxVoc) * plotH;
      vocPoints.push({ x: cx, y: vy, idx: i });
    });

    const dPath = vocPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    svg.appendChild(svgEl("path", { d: dPath, className: "chart-line-voc" }));
    vocPoints.forEach((p) => {
      const dot = svgEl("circle", { cx: p.x, cy: p.y, r: 4.5, className: "chart-dot-voc" });
      dot.addEventListener("mouseenter", () => onSelect(p.idx));
      dot.addEventListener("click", () => onSelect(p.idx));
      svg.appendChild(dot);
    });

    return svg;
  }

  function buildAuditView() {
    const toggleBar = el("div", { className: "chart-toolbar" }, [
      el("div", { className: "segmented" }, [
        el("button", {
          type: "button",
          className: `seg-btn${state.auditTab === "CHANGE" ? " is-active" : ""}`,
          text: `변경 감사이력 (${state.changeAudits.length})`,
          onClick: () => { state.auditTab = "CHANGE"; renderWorkspace(); },
        }),
        el("button", {
          type: "button",
          className: `seg-btn${state.auditTab === "LOGIN" ? " is-active" : ""}`,
          text: `로그인 감사이력 (${state.loginAudits.length})`,
          onClick: () => { state.auditTab = "LOGIN"; renderWorkspace(); },
        }),
      ]),
      el("button", {
        type: "button",
        className: "btn btn-danger btn-xs",
        text: "위변조 시도 테스트 (WORM 트리거)",
        onClick: () => {
          showSandboxToast(
            "[DB TRIGGER ABORT] SQLite BEFORE UPDATE/DELETE 불변 트리거가 감사 원장 변경 시도를 원천 차단했습니다. (IMMUTABLE_AUDIT_LEDGER)",
            "error"
          );
        },
      }),
    ]);

    if (state.auditTab === "LOGIN") {
      return el("div", { className: "sb-panel" }, [
        toggleBar,
        el("div", { className: "table-wrap" }, [
          el("table", { className: "data-table" }, [
            el("thead", null, [
              el("tr", null, [
                el("th", { text: "ID" }),
                el("th", { text: "사용자(사번)" }),
                el("th", { text: "인증 채널" }),
                el("th", { text: "문서 표준 IP" }),
                el("th", { text: "결과" }),
                el("th", { text: "시각" }),
              ]),
            ]),
            el(
              "tbody",
              null,
              state.loginAudits.map((l) =>
                el("tr", null, [
                  el("td", { className: "mono-cell tabular-nums", text: l.id }),
                  el("td", { text: `${l.actor} (${l.empNo})` }),
                  el("td", { className: "mono-cell", text: l.method }),
                  el("td", { className: "mono-cell tabular-nums", text: l.ip }),
                  el("td", null, [
                    el("span", {
                      className: `status-badge ${l.result === "SUCCESS" ? "st-done" : "st-rejected"}`,
                      text: l.result,
                    }),
                  ]),
                  el("td", { className: "mono-cell tabular-nums", text: l.at }),
                ])
              )
            ),
          ]),
        ]),
      ]);
    }

    return el("div", { className: "sb-panel" }, [
      toggleBar,
      el("div", { className: "table-wrap" }, [
        el("table", { className: "data-table" }, [
          el("thead", null, [
            el("tr", null, [
              el("th", { text: "ID / 시각" }),
              el("th", { text: "행위 / 수행자" }),
              el("th", { text: "대상" }),
              el("th", { text: "Before / After JSON 스냅샷" }),
            ]),
          ]),
          el(
            "tbody",
            null,
            state.changeAudits.map((a) =>
              el("tr", null, [
                el("td", { className: "mono-cell tabular-nums" }, [
                  el("div", { text: a.id }),
                  el("div", { className: "sb-muted", text: a.at }),
                ]),
                el("td", null, [
                  el("div", null, [el("span", { className: "status-badge st-progress", text: a.action })]),
                  el("div", { className: "sb-muted", text: a.actor }),
                ]),
                el("td", { className: "mono-cell", text: a.target }),
                el("td", null, [
                  el("div", { className: "sb-muted", text: a.summary }),
                  el("div", { className: "audit-diff", text: `BEFORE: ${a.before}\nAFTER:  ${a.after}` }),
                ]),
              ])
            )
          ),
        ]),
      ]),
    ]);
  }

  function buildSettingsView() {
    const rows = [0, 1, 2, 3].map((idx) =>
      el("div", { className: "field-block" }, [
        el("label", { className: "field-label", for: `cfg-step-${idx}`, text: `STEP 0${idx + 1} · ${STEP_LABELS[idx]} 기본 담당자` }),
        el(
          "select",
          {
            id: `cfg-step-${idx}`,
            className: "form-control",
            onChange: (e) => {
              const prev = state.defaultApprovers[idx];
              state.defaultApprovers[idx] = e.target.value;
              appendAudit(
                "APPROVER_LINE_UPDATE",
                ROLE_PERSONAS.ADMIN.name,
                STEP_LABELS[idx],
                `기본 결재자 변경`,
                { approver: prev },
                { approver: e.target.value }
              );
              renderChromeCounts();
              showSandboxToast(`'${STEP_LABELS[idx]}' 기본 결재자가 '${e.target.value}'(으)로 즉시 반영되었습니다.`, "success");
            },
          },
          APPROVER_POOL[idx].map((name) =>
            el("option", { value: name, selected: state.defaultApprovers[idx] === name, text: name })
          )
        ),
      ])
    );

    return el("div", { className: "sb-two-col" }, [
      el("div", { className: "sb-panel" }, [
        el("div", { className: "sb-panel-head" }, [
          el("h3", { text: "5단계 기본 결재선 담당자 설정" }),
          el("span", { className: "sb-muted", text: "변경 시 신청 폼 즉시 연동" }),
        ]),
        ...rows,
      ]),
      el("div", { className: "sb-panel" }, [
        el("div", { className: "sb-panel-head" }, [
          el("h3", { text: "전역 보안 · 망분리 정책" }),
        ]),
        el("div", { className: "field-block" }, [
          el("label", { className: "checkbox-row" }, [
            el("input", {
              type: "checkbox",
              checked: state.policyCrossZoneBlock,
              onChange: (e) => {
                state.policyCrossZoneBlock = e.target.checked;
                showSandboxToast(
                  e.target.checked ? "4대 망 교차 신청 자동 차단이 활성화되었습니다." : "데모 테스트용으로 교차 차단 강제를 임시 해제했습니다.",
                  "success"
                );
              },
            }),
            "4대 망분리 교차 요청 차단 강제 (400 반환)",
          ]),
        ]),
        el("div", { className: "field-block" }, [
          el("label", { className: "checkbox-row" }, [
            el("input", {
              type: "checkbox",
              checked: state.policyFormulaGuard,
              onChange: (e) => {
                state.policyFormulaGuard = e.target.checked;
              },
            }),
            "CSV/XLSX 내보내기 수식 인젝션 방어 활성화",
          ]),
        ]),
        el("div", { className: "inline-note" }, [
          el("strong", { text: "안내: " }),
          "실제 운영 환경에서는 관계사별 AD/HR 디렉터리와 2단계 HKDF-SHA256 파생키가 자동 연동되며, 모든 정책 변경 이력은 감사 원장에 영구 보존됩니다.",
        ]),
      ]),
    ]);
  }

  function kpiCard(label, val, sub) {
    return el("div", { className: "sb-kpi" }, [
      el("span", { className: "sb-kpi-label", text: label }),
      el("strong", { className: "sb-kpi-val tabular-nums", text: val }),
      el("span", { className: "sb-kpi-sub", text: sub }),
    ]);
  }

  function subTab(value, label, current, onClick) {
    return el("button", {
      type: "button",
      className: `subtab-btn${value === current ? " is-active" : ""}`,
      text: label,
      onClick: () => onClick(value),
    });
  }

  function renderWorkspace() {
    const host = document.getElementById("sb-workspace");
    if (!host) return;
    host.textContent = "";
    let view;
    if (state.role === "USER") view = buildUserView();
    else if (state.role === "APPROVER") view = buildApproverView();
    else if (state.role === "OPERATOR") view = buildOperatorView();
    else view = buildAdminView();
    host.appendChild(view);
    renderChromeCounts();
  }

  function renderAll() {
    renderChromeCounts();
    renderWorkspace();
  }

  /* ------------------------------------------------------------------------
     Module Ecosystem Modal
     ------------------------------------------------------------------------ */
  function openModuleModal(moduleId) {
    const data = MODULE_DETAILS[moduleId];
    if (!data) return;
    const modal = document.getElementById("module-modal");
    const tag = document.getElementById("module-modal-tag");
    const title = document.getElementById("module-modal-title");
    const body = document.getElementById("module-modal-body");
    if (!modal || !tag || !title || !body) return;

    tag.className = `bento-tag ${data.tagClass}`;
    tag.textContent = data.tag;
    title.textContent = data.title;
    body.textContent = "";

    const wfSvg = svgEl("svg", { viewBox: "0 0 600 72", className: "modal-wf-svg", role: "img", "aria-label": `${data.title} 데이터 흐름 요약` });
    data.wire.forEach((step, i) => {
      const x = 8 + i * 118;
      wfSvg.appendChild(svgEl("rect", { x, y: 16, width: 100, height: 40, rx: 9, className: i === 0 ? "svg-svc-box svg-svc-accent" : "svg-svc-box" }));
      wfSvg.appendChild(svgEl("text", { x: x + 50, y: 40, "text-anchor": "middle", className: "svg-svc-title", text: step }));
      if (i < data.wire.length - 1) {
        wfSvg.appendChild(svgEl("path", { d: `M ${x + 101} 36 L ${x + 116} 36`, className: "svg-conn-main" }));
      }
    });

    body.appendChild(el("p", { text: data.summary }));
    body.appendChild(el("div", { className: "modal-wireframe" }, [wfSvg]));
    body.appendChild(el("div", null, [
      el("h4", { className: "modal-section-title", text: "해결하는 현장 과제" }),
      el("ul", { className: "modal-list" }, data.pains.map((p) => el("li", { text: p }))),
    ]));
    body.appendChild(el("div", null, [
      el("h4", { className: "modal-section-title", text: "핵심 아키텍처 · 보안 스펙" }),
      el("ul", { className: "modal-list" }, data.specs.map((s) => el("li", { text: s }))),
    ]));

    modal.classList.remove("hidden");
    const closeBtn = document.getElementById("module-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModuleModal() {
    const modal = document.getElementById("module-modal");
    if (modal) modal.classList.add("hidden");
  }

  /* ------------------------------------------------------------------------
     Smart Inquiry Mail Builder
     ------------------------------------------------------------------------ */
  function initInquiryBuilder() {
    let selectedTopic = "VDI 신청포탈";
    const scaleSel = document.getElementById("inq-scale");
    const orgInput = document.getElementById("inq-org");
    const memoInput = document.getElementById("inq-memo");
    const preview = document.getElementById("inq-preview");
    const mailtoBtn = document.getElementById("inq-mailto-btn");
    const copyBtn = document.getElementById("inq-copy-btn");
    const feedback = document.getElementById("inq-feedback");

    const buildText = () => {
      const scale = scaleSel ? scaleSel.value : "50 ~ 300명";
      const org = orgInput && orgInput.value.trim() ? orgInput.value.trim() : "(미기재)";
      const memo = memoInput && memoInput.value.trim() ? memoInput.value.trim() : "파일럿 구성 및 맞춤 결재선 검토 희망";
      const subject = `[도입 문의] ${SHOWCASE_CONFIG.productName} — ${selectedTopic} (${scale})`;
      const body = [
        `안녕하세요, ${SHOWCASE_CONFIG.brandName} 담당자님.`,
        `${SHOWCASE_CONFIG.productName} (${SHOWCASE_CONFIG.versionLabel}) 도입 검토를 위해 문의드립니다.`,
        "",
        `• 도입 관심 분야: ${selectedTopic}`,
        `• 예상 사용 규모: ${scale}`,
        `• 소속 / 담당자: ${org}`,
        `• 상세 메모: ${memo}`,
        "",
        "폐쇄망 반입 패키지 구성 및 파일럿 데모 안내를 부탁드립니다.",
        "감사합니다.",
      ].join("\n");
      return { subject, body };
    };

    const sync = () => {
      const { subject, body } = buildText();
      if (preview) preview.textContent = `제목: ${subject}\n\n${body}`;
      if (mailtoBtn) {
        mailtoBtn.setAttribute(
          "href",
          `mailto:${SHOWCASE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        );
      }
    };

    document.querySelectorAll("#inq-topic-group .choice-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedTopic = chip.getAttribute("data-topic") || "VDI 신청포탈";
        document.querySelectorAll("#inq-topic-group .choice-chip").forEach((c) => {
          const on = c === chip;
          c.classList.toggle("is-selected", on);
          c.setAttribute("aria-checked", on ? "true" : "false");
        });
        sync();
      });
    });

    [scaleSel, orgInput, memoInput].forEach((node) => {
      if (node) {
        node.addEventListener("input", sync);
        node.addEventListener("change", sync);
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const { subject, body } = buildText();
        copyText(`제목: ${subject}\n\n${body}`, "문의 본문이 클립보드에 복사되었습니다.");
        if (feedback) feedback.textContent = "✓ 복사 완료 — 메일 또는 사내 메신저에 바로 붙여넣으세요.";
      });
    }

    sync();
  }

  /* ------------------------------------------------------------------------
     Theme, Header, Config Hydration & Bootstrap
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
      const label = toggle.querySelector(".theme-label");
      if (label) label.textContent = next === "dark" ? "라이트" : "다크";
    }
    try {
      window.localStorage.setItem("ops_showcase_theme", next);
    } catch (_e) {
      /* ignore storage restrictions */
    }
  }

  function hydrateBrandConfig() {
    const setText = (id, text) => {
      const n = document.getElementById(id);
      if (n) n.textContent = text;
    };
    setText("cfg-brand-name", SHOWCASE_CONFIG.brandName);
    setText("footer-brand-name", SHOWCASE_CONFIG.brandName);

    const emailLink = document.getElementById("cfg-email-link");
    if (emailLink) {
      emailLink.textContent = SHOWCASE_CONFIG.contactEmail;
      emailLink.setAttribute("href", `mailto:${SHOWCASE_CONFIG.contactEmail}`);
    }
    const ghLink = document.getElementById("cfg-github-link");
    if (ghLink) {
      ghLink.textContent = SHOWCASE_CONFIG.blogOrGithubUrl;
      ghLink.setAttribute("href", SHOWCASE_CONFIG.blogOrGithubUrl);
    }
  }

  function init() {
    hydrateBrandConfig();

    // Restore saved theme safely
    let initialTheme = "light";
    try {
      const saved = window.localStorage.getItem("ops_showcase_theme");
      if (saved === "dark" || saved === "light") initialTheme = saved;
    } catch (_e) {
      /* default light */
    }
    applyTheme(initialTheme);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    // Mobile Nav Toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Role Tabs & Hero Quick Jumps
    document.querySelectorAll(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchRole(tab.getAttribute("data-role")));
    });
    document.querySelectorAll("[data-jump-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-jump-role");
        switchRole(target);
        const sec = document.getElementById("sandbox");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Reset Demo Data
    const resetBtn = document.getElementById("sb-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state = createInitialState();
        switchRole("USER");
        showSandboxToast("모든 데모 데이터가 초기 가상 상태로 복원되었습니다.", "success");
      });
    }

    // Module Cards & Companion Chips -> Modal
    document.querySelectorAll("[data-module-id]").forEach((card) => {
      card.addEventListener("click", () => openModuleModal(card.getAttribute("data-module-id")));
    });
    const modal = document.getElementById("module-modal");
    const closeBtn = document.getElementById("module-modal-close");
    const okBtn = document.getElementById("module-modal-ok-btn");
    const demoBtn = document.getElementById("module-modal-demo-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModuleModal);
    if (okBtn) okBtn.addEventListener("click", closeModuleModal);
    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        closeModuleModal();
        const sec = document.getElementById("sandbox");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModuleModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModuleModal();
        if (nav && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    // Print Proposal Trigger
    const printBtn = document.getElementById("btn-print-proposal");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    initInquiryBuilder();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
