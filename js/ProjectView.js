// ProjectView: 화면에 "표시하는 일"만 책임진다.
// - 데이터를 판단하거나 바꾸지 않는다. 받은 목록을 그대로 그린다.
// - 결과가 없으면 안내 문구를 보여 준다.
class ProjectView {
  #listEl;
  #tagBarEl;
  #countEl;

  constructor({ listEl, tagBarEl, countEl }) {
    this.#listEl = listEl;
    this.#tagBarEl = tagBarEl;
    this.#countEl = countEl;
  }

  renderTagButtons(tags, selectedTag, onSelect) {
    this.#tagBarEl.replaceChildren();
    tags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tag-btn" + (tag === selectedTag ? " active" : "");
      btn.textContent = "#" + tag;
      btn.addEventListener("click", () => onSelect(tag));
      this.#tagBarEl.appendChild(btn);
    });
  }

  renderProjects(projects, totalCount) {
    this.#listEl.replaceChildren();
    this.#countEl.textContent = `${projects.length} / ${totalCount}개 표시 중`;

    if (projects.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "조건에 맞는 프로젝트가 없습니다. 검색어나 태그를 바꿔 보세요.";
      this.#listEl.appendChild(empty);
      return;
    }

    projects.forEach((p) => this.#listEl.appendChild(this.#createCard(p)));
  }

  #createCard(project) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = project.title;
    card.appendChild(title);

    const tags = document.createElement("div");
    project.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    });
    card.appendChild(tags);

    const desc = document.createElement("p");
    desc.textContent = project.description;
    card.appendChild(desc);

    if (project.link) {
      const a = document.createElement("a");
      a.href = project.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "자세히 보기 →";
      card.appendChild(a);
    }
    return card;
  }
}
