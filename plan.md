# Codex Plan

## Overview
- Project: Nuxt 3 + TypeScript TodoList
- Goal: 로컬에서 동작하는 간단한 TodoList 앱 구현
- Constraints: LocalStorage 사용, 테스트 없음, 배포 없음

## Decisions
- Stack: Nuxt 3 (Vue), TypeScript
- Storage: LocalStorage
- Testing: 없음
- Deploy: 없음

## Tasks
1. `npx nuxi init todolist`로 프로젝트 생성 후 `npm install`
2. 기본 폴더 구조 정리: `pages/`, `components/`, `composables/`, `types/`
3. 타입 정의 추가: `types/todo.ts`
4. LocalStorage 로직 추가: `composables/useTodos.ts`
5. UI 구성: `pages/index.vue`에서 입력/리스트/필터 구성
6. 컴포넌트 분리: `components/TodoForm.vue`, `components/TodoList.vue`, `components/TodoItem.vue`
7. 기본 스타일 적용 (CSS 또는 Tailwind 선택)

## Notes
- LocalStorage 로드는 `onMounted`에서 수행
- 변경 시 `watch`로 저장

## How To Resume
- 새 Codex 세션에서 이 파일을 읽고 `Tasks` 순서대로 진행
