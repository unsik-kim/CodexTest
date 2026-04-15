const jobs = [
  {
    id: "frontend",
    title: "프론트엔드 개발자",
    company: "스마트워크",
    location: "서울 강남구",
    type: "정규직",
    deadline: "2026-05-20",
    summary:
      "React/TypeScript 기반 대시보드를 개발하며 사용자 경험을 개선하는 역할입니다.",
    responsibilities: [
      "웹 서비스 UI 개발 및 유지보수",
      "디자인 시스템 컴포넌트 개발",
      "기획/디자인/백엔드와 협업"
    ],
    qualifications: [
      "React 실무 경험 3년 이상",
      "TypeScript 사용 경험",
      "반응형 웹 및 접근성 이해"
    ]
  },
  {
    id: "backend",
    title: "백엔드 개발자",
    company: "데이터브릿지",
    location: "판교",
    type: "정규직",
    deadline: "2026-05-15",
    summary: "대용량 트래픽 환경에서 안정적인 API와 데이터 파이프라인을 구축합니다.",
    responsibilities: [
      "Node.js 기반 API 설계/개발",
      "MySQL/Redis 성능 최적화",
      "클라우드 인프라 운영 자동화"
    ],
    qualifications: [
      "서버 개발 경력 4년 이상",
      "REST API 설계 및 운영 경험",
      "AWS 또는 GCP 사용 경험"
    ]
  },
  {
    id: "pm",
    title: "프로덕트 매니저",
    company: "핀테크랩",
    location: "서울 여의도",
    type: "계약직(1년)",
    deadline: "2026-05-30",
    summary: "사용자 문제를 정의하고 기능 우선순위를 설계해 제품 성장을 이끕니다.",
    responsibilities: [
      "제품 로드맵/지표 수립",
      "개발/디자인 조직과 일정 조율",
      "사용자 인터뷰 및 요구사항 정리"
    ],
    qualifications: [
      "디지털 서비스 PM 경력 2년 이상",
      "데이터 기반 의사결정 역량",
      "명확한 커뮤니케이션 능력"
    ]
  }
];

const tabList = document.getElementById("jobTabList");
const detailCard = document.getElementById("jobDetailCard");
let selectedJobId = jobs[0].id;

function createTab(job) {
  const li = document.createElement("li");
  const button = document.createElement("button");

  button.className = "tab-button";
  button.type = "button";
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", String(job.id === selectedJobId));
  button.setAttribute("id", `tab-${job.id}`);
  button.innerHTML = `<strong>${job.title}</strong><span>${job.company}</span>`;

  button.addEventListener("click", () => {
    selectedJobId = job.id;
    render();
  });

  li.appendChild(button);
  return li;
}

function renderDetail(job) {
  detailCard.innerHTML = `
    <h2>${job.title}</h2>
    <p>${job.summary}</p>
    <div class="meta">
      <span>회사: ${job.company}</span>
      <span>근무지: ${job.location}</span>
      <span>고용형태: ${job.type}</span>
      <span>마감일: ${job.deadline}</span>
    </div>

    <h3>주요 업무</h3>
    <ul>
      ${job.responsibilities.map((item) => `<li>${item}</li>`).join("")}
    </ul>

    <h3>자격 요건</h3>
    <ul>
      ${job.qualifications.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function renderTabs() {
  tabList.innerHTML = "";
  jobs.forEach((job) => tabList.appendChild(createTab(job)));
}

function render() {
  renderTabs();
  const selectedJob = jobs.find((job) => job.id === selectedJobId);
  renderDetail(selectedJob);
}

render();
