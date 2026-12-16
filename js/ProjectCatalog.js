// ProjectCatalog: 프로젝트 원본 목록을 책임진다.
// - Project 객체만 등록할 수 있다.
// - 같은 제목의 프로젝트는 중복 등록할 수 없다.
// - 원본 목록은 밖에서 직접 바꿀 수 없다. (getAll은 복사본을 반환)
class ProjectCatalog {
  #projects = [];

  add(project) {
    if (!(project instanceof Project)) {
      throw new Error("Project 객체만 등록할 수 있습니다.");
    }
    const duplicated = this.#projects.some(
      (p) => p.title.toLowerCase() === project.title.toLowerCase()
    );
    if (duplicated) {
      throw new Error(`"${project.title}": 이미 같은 제목의 프로젝트가 있습니다.`);
    }
    this.#projects.push(project);
  }

  getAll() {
    return [...this.#projects];
  }

  get size() {
    return this.#projects.length;
  }

  // 등록된 모든 프로젝트의 태그를 중복 없이 정렬해서 반환
  getAllTags() {
    const tags = new Set();
    this.#projects.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return [...tags].sort((a, b) => a.localeCompare(b));
  }

  hasTag(tag) {
    return this.#projects.some((p) => p.hasTag(tag));
  }
}
