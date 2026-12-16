// ProjectFilter: 검색·필터 "조건"을 책임진다.
// - 원본 목록은 갖고 있지 않고, 필요할 때 ProjectCatalog에 요청한다.
// - 존재하지 않는 태그를 선택하면 거부하고, 이전의 유효한 조건을 유지한다.
// - clear()로 조건을 해제하면 원래 전체 목록이 다시 나온다.
class ProjectFilter {
  #catalog;
  #selectedTag = null; // null = 태그 조건 없음
  #keyword = "";

  constructor(catalog) {
    if (!(catalog instanceof ProjectCatalog)) {
      throw new Error("ProjectCatalog가 필요합니다.");
    }
    this.#catalog = catalog;
  }

  get selectedTag() { return this.#selectedTag; }
  get keyword() { return this.#keyword; }

  // 성공하면 true, 거부하면 false (거부 시 기존 상태 유지)
  selectTag(tag) {
    if (tag !== null && !this.#catalog.hasTag(tag)) {
      return false;
    }
    this.#selectedTag = tag;
    return true;
  }

  setKeyword(keyword) {
    this.#keyword = String(keyword ?? "").trim();
  }

  clear() {
    this.#selectedTag = null;
    this.#keyword = "";
  }

  // 원본을 바꾸지 않고, 조건에 맞는 새 배열을 만든다
  getResults() {
    return this.#catalog
      .getAll()
      .filter((p) => this.#selectedTag === null || p.hasTag(this.#selectedTag))
      .filter((p) => p.matchesKeyword(this.#keyword));
  }
}
