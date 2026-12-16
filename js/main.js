// 시작점: 데이터로 객체를 만들고, 객체들을 서로 연결한 뒤 앱을 시작한다.
const catalog = new ProjectCatalog();
const warnings = [];

PROJECT_DATA.forEach((data) => {
  try {
    catalog.add(new Project(data));
  } catch (e) {
    // 규칙에 맞지 않는 데이터는 등록하지 않고, 나머지는 정상 표시한다
    warnings.push(e.message);
    console.warn("[등록 거부]", e.message);
  }
});

if (warnings.length > 0) {
  const box = document.getElementById("data-warning");
  box.hidden = false;
  box.textContent = "등록되지 않은 항목: " + warnings.join(" / ");
}

const app = new PortfolioApp({
  catalog,
  filter: new ProjectFilter(catalog),
  view: new ProjectView({
    listEl: document.getElementById("project-list"),
    tagBarEl: document.getElementById("tag-bar"),
    countEl: document.getElementById("project-count"),
  }),
  searchInput: document.getElementById("search"),
  resetButton: document.getElementById("reset"),
});

app.start();
