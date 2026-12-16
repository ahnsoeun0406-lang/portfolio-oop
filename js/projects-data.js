// 프로젝트 데이터: 새 프로젝트를 추가할 때는 이 파일에 객체 하나만 추가하면 된다.
// 필수: title(비어 있으면 안 됨), tags(최소 1개)
// 선택: description, link
const PROJECT_DATA = [
  {
    title: "exchange-compass",
    description:
      "교환학생 귀국보고서 데이터를 바탕으로 질문에 답변하는 RAG 챗봇입니다. " +
      "흩어진 귀국보고서를 일일이 읽지 않아도 학교 생활, 수업, 생활비 등 필요한 정보를 얻을 수 있도록 만들었습니다.",
    tags: ["Python", "RAG", "LLM"],
    link: "https://github.com/ahnsoeun0406-lang/exchange-compass",
  },
  {
    title: "Portfolio Website",
    description: "GitHub Pages로 만든 개인 포트폴리오 사이트입니다. (객체지향프로그래밍 과제 1)",
    tags: ["HTML", "CSS", "GitHub Pages"],
    link: "https://ahnsoeun0406-lang.github.io/",
  },
  {
    title: "Portfolio OOP 개선",
    description:
      "포트폴리오의 프로젝트 목록을 객체지향으로 재설계하고 태그 필터와 검색 기능을 추가했습니다. (객체지향프로그래밍 과제 2)",
    tags: ["JavaScript", "OOP", "HTML"],
    link: "https://github.com/ahnsoeun0406-lang/portfolio-oop",
  },
];
