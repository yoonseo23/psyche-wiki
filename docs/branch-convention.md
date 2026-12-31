# 브랜치 규칙

작업마다 `dev`에서 새 브랜치를 만들어 `dev`로 머지하고, 머지한 뒤 지운다. `main`에는 `dev`를 거쳐서만 머지한다. 사람과 AI 도구 모두에게 적용한다.

```
작업 브랜치 → dev → main
```

| 브랜치      | 역할                                   |
| ----------- | -------------------------------------- |
| `main`      | 확인을 마친 최종본                     |
| `dev`       | 다음에 `main`으로 보낼 작업을 모으는 곳 |
| 작업 브랜치 | 작업 하나를 하는 곳. 머지하면 지움     |

## 이름

```
성/타입/작업
```

- 성은 작업하는 사람의 성을 영어 소문자로 쓴다. 예: `kim`, `jung`
- 타입은 [커밋 컨벤션](commit-convention.md)의 Type을 소문자로 쓴다. 예: `feat`, `content`, `fix`
- 작업은 영어 소문자, 숫자, `-`로 짧게 쓴다.
- 커밋의 Type이 여러 개 섞이면 브랜치의 주된 목적에 맞는 타입을 고른다.

| 작업                      | 브랜치 이름                        |
| ------------------------- | ---------------------------------- |
| 문의처 찾기 페이지 추가   | `kim/feat/contact-page`            |
| 수강신청 안내 글 추가     | `kim/content/course-registration`  |
| 모바일 메뉴 오작동 수정   | `jung/fix/mobile-menu`             |

`kim`처럼 성만 쓴 브랜치는 만들지 않는다. Git에서는 `kim`이 있으면 `kim/feat/contact-page`를 만들 수 없다.

## 작업 순서

1. `dev`를 최신으로 받고 새 브랜치를 만든다.

   ```sh
   git switch dev
   git pull
   git switch -c kim/feat/contact-page
   ```

2. 작업하고 커밋한 뒤 푸시한다. 처음 푸시할 때만 `-u origin 브랜치이름`을 붙인다.

   ```sh
   git push -u origin kim/feat/contact-page
   ```

3. `dev`로 PR을 만들고, 상대방이 확인하면 머지한다. GitHub의 기본값은 `main`이므로 PR을 만들 때 base를 `dev`로 바꾼다.
4. GitHub에서 머지된 브랜치를 지우고, 내 컴퓨터에서도 지운다.

   ```sh
   git switch dev
   git pull
   git branch -d kim/feat/contact-page
   git fetch --prune
   ```

## dev를 main으로 보내기

1. `dev`에 모인 작업을 `main`으로 보내도 되는지 함께 확인한다.
2. base를 `main`, compare를 `dev`로 해서 PR을 만들고, 상대방이 확인하면 머지한다.
3. `dev`는 계속 쓰므로 머지한 뒤에도 지우지 않는다.

## 지킬 것

- `main`과 `dev`에서 직접 수정하거나 바로 푸시하지 않는다.
- 작업 브랜치를 `main`으로 바로 머지하지 않는다.
- 브랜치 하나에는 작업 하나만 담고, PR도 하나만 만든다.
- 며칠 안에 머지할 수 있는 크기로 나눈다.
- PR은 `Create a merge commit` 방식으로 머지한다. 다른 방식으로 머지하면 `git branch -d`가 거절될 수 있다.
- 머지한 작업 브랜치는 다시 쓰지 않는다. 고칠 것이 생기면 새 브랜치를 만든다.
- 상대방의 브랜치는 말없이 수정하거나 지우지 않는다.
- `git branch -d`가 거절되면 `-D`로 강제로 지우지 말고, 머지되지 않은 커밋이 있는지 먼저 확인한다.
