// PortfolioApp: 사용자 요청(클릭·입력)을 받아 다른 객체에 일을 나눠 맡긴다.
// - 조건 변경은 ProjectFilter에게, 화면 그리기는 ProjectView에게 요청한다.
// - 스스로 목록을 거르거나 HTML을 만들지 않는다.
class PortfolioApp {
  #catalog;
  #filter;
  #view;
  #searchInput;
  #resetButton;

  constructor({ catalog, filter, view, searchInput, resetButton }) {
    this.#catalog = catalog;
    this.#filter = filter;
    this.#view = view;
    this.#searchInput = searchInput;
    this.#resetButton = resetButton;
  }

  start() {
    this.#searchInput.addEventListener("input", () => {
      this.#filter.setKeyword(this.#searchInput.value);
      this.#refresh();
    });
    this.#resetButton.addEventListener("click", () => {
      this.#filter.clear();
      this.#searchInput.value = "";
      this.#refresh();
    });
    this.#refresh();
  }

  // 같은 태그를 다시 누르면 선택 해제(토글)
  #handleTagClick(tag) {
    const next = this.#filter.selectedTag === tag ? null : tag;
    this.#filter.selectTag(next);
    this.#refresh();
  }

  #refresh() {
    this.#view.renderTagButtons(
      this.#catalog.getAllTags(),
      this.#filter.selectedTag,
      (tag) => this.#handleTagClick(tag)
    );
    this.#view.renderProjects(this.#filter.getResults(), this.#catalog.size);
  }
}
