# Psyche-wiki

(중앙대 심리학과) 싸이키들이 필요한 정보와 사람을 한곳에서 찾고, 그 경험을 다음 학번에게 이어주는 학과 안내 서비스

## Developers

| <a href="https://github.com/yoonseo23"><img src="https://avatars.githubusercontent.com/u/205650752?v=4" width="100" alt="yoonseo23"></a> | <a href="https://github.com/gusdn314159-ai"><img src="https://avatars.githubusercontent.com/u/278711616?v=4" width="100" alt="gusdn314159-ai"></a> |
| :---: | :---: |
| [@yoonseo23](https://github.com/yoonseo23) | [@gusdn314159-ai](https://github.com/gusdn314159-ai) |

## Tech Stacks

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | ![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white) |
| 언어 | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Markdown](https://img.shields.io/badge/Markdown-000000?style=flat-square&logo=markdown&logoColor=white) |
| 스타일링 | ![Claude Design](https://img.shields.io/badge/Claude%20Design-D97757?style=flat-square&logo=claude&logoColor=white) |
| 패키지 매니저 | ![Bun](https://img.shields.io/badge/Bun-000000?style=flat-square&logo=bun&logoColor=white) |
| 데이터 저장 | ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) ![Notion](https://img.shields.io/badge/Notion-000000?style=flat-square&logo=notion&logoColor=white) |
| 배포 | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |
| 코드 품질 도구 | ![Astro Check](https://img.shields.io/badge/Astro%20Check-BC52EE?style=flat-square&logo=astro&logoColor=white) |
| CI | ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) |

## 🚀 Project Structure

```text
/
├── .github/workflows/
│   └── ci.yml                  # PR과 main 푸시 때 타입 검사, 빌드
├── docs/
│   ├── branch-convention.md    # 브랜치 규칙
│   ├── commit-convention.md    # 커밋 컨벤션
│   └── content-guide.md        # 안내 글 작성 가이드
├── public/                     # 파비콘처럼 주소가 고정된 파일
├── src/
│   ├── assets/                 # 여러 곳에서 함께 쓰는 이미지
│   ├── components/             # 화면 구성 요소
│   ├── content/
│   │   └── guides/             # 안내 글 (Markdown)
│   │       ├── _template.md    # 새 글을 쓸 때 복사하는 양식
│   │       ├── course-registration.md
│   │       └── course-registration/    # 글에 들어가는 이미지
│   ├── layouts/                # 페이지 공통 틀
│   ├── pages/                  # 사이트 주소가 되는 페이지
│   └── content.config.ts       # 안내 글의 분류와 필수 항목
├── AGENTS.md                   # AI 도구용 안내
├── CLAUDE.md                   # Claude Code용 안내
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
