// Project: 프로젝트 한 개의 정보와 규칙을 책임진다.
// - 제목은 비어 있을 수 없다.
// - 태그는 최소 1개 있어야 한다. (공백 제거, 중복 제거)
// - 만들어진 뒤에는 외부에서 정보를 바꿀 수 없다. (private 필드 + 복사본 반환)
class Project {
  #title;
  #description;
  #tags;
  #link;

  constructor({ title, description = "", tags = [], link = "" }) {
    const cleanTitle = String(title ?? "").trim();
    if (cleanTitle === "") {
      throw new Error("프로젝트 제목은 비어 있을 수 없습니다.");
    }
    if (!Array.isArray(tags)) {
      throw new Error(`"${cleanTitle}": 태그는 배열이어야 합니다.`);
    }
    const cleanTags = [...new Set(tags.map((t) => String(t).trim()).filter((t) => t !== ""))];
    if (cleanTags.length === 0) {
      throw new Error(`"${cleanTitle}": 태그가 최소 1개 필요합니다.`);
    }

    this.#title = cleanTitle;
    this.#description = String(description).trim();
    this.#tags = cleanTags;
    this.#link = String(link).trim();
  }

  get title() { return this.#title; }
  get description() { return this.#description; }
  get link() { return this.#link; }
  // 내부 배열을 그대로 주지 않고 복사본을 준다 → 밖에서 수정해도 원본은 안전
  get tags() { return [...this.#tags]; }

  hasTag(tag) {
    return this.#tags.includes(tag);
  }

  // 제목·설명·태그 중 하나라도 검색어를 포함하면 true (대소문자 무시)
  matchesKeyword(keyword) {
    const k = String(keyword ?? "").trim().toLowerCase();
    if (k === "") return true;
    return (
      this.#title.toLowerCase().includes(k) ||
      this.#description.toLowerCase().includes(k) ||
      this.#tags.some((t) => t.toLowerCase().includes(k))
    );
  }
}
