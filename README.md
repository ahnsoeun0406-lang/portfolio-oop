# Portfolio OOP 개선 – 프로젝트 목록 관리 + 태그 필터·검색

객체지향프로그래밍 과제 2. 과제 1에서 만든 포트폴리오의 **Projects 섹션**을 JavaScript 객체로 다시 설계했습니다.

- 실행 페이지: https://ahnsoeun0406-lang.github.io/portfolio-oop/
- 확인 테스트 페이지: https://ahnsoeun0406-lang.github.io/portfolio-oop/tests.html
- 개선 전 코드: [`before/index.html`](before/index.html) (과제 1 포트폴리오 원본)

## 1. 실행 방법
- **온라인**: 위 실행 페이지 주소로 접속합니다.
- **로컬**: 저장소를 내려받은 뒤 `index.html`을 브라우저로 엽니다. 설치할 것은 없습니다.
- **테스트**: `tests.html`을 열면 확인 사례 12개가 자동으로 실행되고 결과 표가 나타납니다.
- **새 프로젝트 추가**: `js/projects-data.js`의 배열에 객체 하나만 추가하면 됩니다. 다른 파일은 고치지 않아도 됩니다.
  ```js
  { title: "새 프로젝트", description: "설명", tags: ["Java"], link: "https://..." }
  ```

## 2. 무엇을, 왜 개선했는가
| | 이전 방식 (`before/index.html`) | 변경한 방식 |
|---|---|---|
| 프로젝트 정보 | HTML 안에 `<li>`로 직접 작성 | `projects-data.js`의 데이터 → `Project` 객체 |
| 새 프로젝트 추가 | HTML 구조(태그, 링크, 스타일)를 복사해 수정 | 데이터 객체 하나 추가 |
| 규칙 검사 | 없음 (제목이 비어도 그대로 보임) | 제목 필수, 태그 1개 이상, 제목 중복 금지 |
| 탐색 기능 | 없음 | 태그 필터 + 키워드 검색 + 조건 초기화 |

프로젝트가 늘어날수록 HTML을 복사해 고치는 방식은 실수(태그 누락, 형식 불일치)가 생기기 쉽고, 원하는 프로젝트를 찾기도 어렵습니다. 그래서 **정보와 규칙은 객체가 관리하고, 화면은 그 객체를 보고 그리도록** 바꿨습니다.

## 3. 주요 객체와 협력
| 객체 | 책임 (관리하는 정보 / 수행하는 동작) |
|---|---|
| `Project` | 프로젝트 1개의 제목·설명·태그·링크. 생성 시 규칙 검사, `hasTag()`, `matchesKeyword()` |
| `ProjectCatalog` | 원본 프로젝트 목록. 등록(`add`) 시 중복 검사, 전체 태그 목록 제공 |
| `ProjectFilter` | 현재 검색 조건(선택 태그, 검색어). 조건 변경·해제, 조건에 맞는 결과 계산 |
| `ProjectView` | 화면 표시만 담당. 태그 버튼과 카드 그리기, 결과 없음 안내 |
| `PortfolioApp` | 사용자 입력(클릭·타이핑)을 받아 Filter와 View에 일을 나눠 맡김 |

**"태그 버튼 클릭" 한 번의 흐름**
```
사용자 ─클릭→ PortfolioApp
               ├─ filter.selectTag("Python")   → Filter: catalog.hasTag("Python")로 유효한 태그인지 확인 후 상태 변경
               ├─ filter.getResults()          → Filter: catalog.getAll()로 원본 복사본을 받아 project.hasTag()/matchesKeyword()로 거름
               └─ view.renderProjects(결과)     → View: 카드 그리기 (0개면 안내 문구)
```
Filter는 원본 목록을 직접 갖지 않고 Catalog에 **요청**하고, 각 프로젝트가 조건에 맞는지는 **Project 스스로 판단**합니다.

## 4. 적용한 객체지향 개념
- **캡슐화**: 모든 객체의 상태를 private 필드(`#title`, `#projects` 등)로 숨겼습니다. 바깥에서는 메서드로만 상태를 바꿀 수 있어 규칙을 우회할 수 없습니다.
- **방어적 복사**: `getAll()`과 `tags`는 내부 배열이 아니라 복사본을 반환합니다. 받은 배열을 바꿔도 원본은 그대로입니다. (테스트 10)
- **책임 분리**: 정보·규칙(Project), 목록(Catalog), 조건(Filter), 표시(View), 입력 처리(App)를 나눴습니다. 예를 들어 카드 모양을 바꿀 때는 `ProjectView`만 고치면 됩니다.
- **상속·인터페이스는 사용하지 않음**: 프로젝트 종류가 한 가지이고 화면 표시 방식도 하나라 상속으로 나눌 이유가 없었습니다. 객체 간 협력(구성, composition)으로 충분하다고 판단했습니다.

## 5. 중요한 설계 결정
**결정 1. 규칙 검사를 `Project` 생성자에 둔다**
잘못된 프로젝트는 아예 객체로 만들어지지 않게 했습니다. 그러면 Catalog, Filter, View는 "이 프로젝트는 제목과 태그가 있다"고 믿고 동작할 수 있습니다. 데이터 파일에 잘못된 항목이 있으면 `main.js`가 그 항목만 등록하지 않고 화면에 안내를 띄우며, 나머지 프로젝트는 정상으로 표시됩니다.

**결정 2. 필터 결과는 원본을 바꾸지 않고 새로 계산한다**
`ProjectFilter`는 결과 목록을 저장하지 않고, 조건(태그, 검색어)만 저장합니다. 결과가 필요할 때마다 Catalog의 원본으로 새로 계산하므로, 조건을 해제하면 항상 원래 목록이 그대로 나옵니다. 또 없는 태그를 선택하면 `false`를 반환하고 이전 조건을 유지합니다.

## 6. 확인 사례
자동 테스트(`tests.html`) 12개, 모두 통과. 주요 사례:

| 분류 | 입력·요청 조건 | 예상 결과 | 실제 결과 |
|---|---|---|---|
| 정상 | 태그 "Python" 선택 | exchange-compass만 표시 | exchange-compass ✅ |
| 정상 | 태그 "HTML" + 검색어 "oop" | Portfolio OOP 개선만 표시 | Portfolio OOP 개선 ✅ |
| 예외 | 제목이 공백인 프로젝트 생성 | 생성 거부, 목록 3개 유지 | 거부, 3개 ✅ |
| 예외 | 같은 제목 프로젝트 재등록 | 등록 거부 | 거부 ✅ |
| 예외 + 상태 유지 | "Python" 선택 후 없는 태그 "Rust" 선택 | 거부, "Python" 유지 | false, "Python" 유지 ✅ |
| 경계 | 검색어 "zzz" | 0개 + 안내 문구 | 0개, 안내 문구 표시 ✅ |
| 상태 유지 | 조건 적용 후 초기화 | 전체 3개 다시 표시 | 3개 ✅ |
| 상태 유지 | `getAll()` 결과 배열을 비움 | Catalog는 3개 그대로 | 3개 ✅ |
| 확장 | 새 프로젝트(태그 "Java") 추가 | Java 태그 생기고 필터 동작 | ✅ |

**수동 확인 절차** (실행 페이지에서)
1. `#Python` 버튼 클릭 → 카드 1개, "1 / 3개 표시 중"
2. 같은 버튼 다시 클릭 → 선택 해제, 3개 모두 표시
3. 검색창에 `zzz` 입력 → "조건에 맞는 프로젝트가 없습니다" 표시
4. "조건 초기화" 클릭 → 검색창이 비고 3개 모두 표시

**확인 화면** (GitHub Pages에서 직접 실행해 캡처)

| 테스트 결과 (12/12 통과) | 1. `#Python` 선택 → 1 / 3개 |
|---|---|
| ![](screenshots/tests-result.png) | ![](screenshots/filter-python.png) |
| **3. 검색어 `zzz` → 결과 없음 안내** | **4. 조건 초기화 → 3 / 3개** |
| ![](screenshots/search-empty.png) | ![](screenshots/reset.png) |

개선 전 화면 (`before/index.html`): 프로젝트가 HTML에 직접 작성되어 있고 검색·필터가 없음

![](screenshots/before.png)

**유지된 동작 (리팩터링 전후 비교)**: 이름·About Me·Contact 내용과 프로젝트 카드의 정보(제목, 태그, 설명, 링크)는 이전과 같습니다. Skills에는 이번에 사용한 JavaScript를 추가하고 C를 뺐으며, Projects에 이번 과제(Portfolio OOP 개선)를 추가했습니다.

## 7. 다른 방법과 비교 (이점·비용·한계)
- **이점**: 새 프로젝트는 데이터 한 줄로 추가되고, 규칙 위반은 자동으로 걸러집니다. 표시 방식 변경과 검색 로직 변경이 서로 영향을 주지 않습니다.
- **비용**: 단순한 HTML보다 파일과 코드가 많아졌습니다. 프로젝트가 2~3개뿐일 때는 HTML 직접 작성이 더 빠릅니다.
- **한계**: 데이터가 JS 파일 안에 있어, 데이터를 고치려면 코드 파일을 수정해야 합니다. JavaScript가 꺼진 브라우저에서는 프로젝트 목록이 보이지 않습니다. 태그는 한 번에 하나만 선택할 수 있습니다.

## 8. 참고
- 수업의 Task 예제(객체가 자신의 상태와 변경 규칙을 관리)를 참고했습니다.
- MDN Web Docs – [Private class features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties)
- 코드 작성과 문서 초안에 AI(Claude)를 활용했으며, 설계와 동작은 직접 확인했습니다.
