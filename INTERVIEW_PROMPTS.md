# Flawed Todos — Interview Prompts

This repo intentionally contains a functional but flawed todo app designed for coding interviews.

## What’s intentionally “wrong”
- **Derived state stored**: `visibleTodos` and `stats` are stored state derived from `todos`.
- **Bad effect dependencies**: `useTodos` persists using `JSON.stringify(todos)` in the dependency array.
- **Performance warts**:
  - Filtering/sorting/searching are recomputed eagerly and stored.
  - Extra per-render computation in `TodoList` and per-item `useMemo` in `TodoItem`.
  - Unstable keys: `TodoList` uses `index` as `key`, causing odd UI behavior when order changes.
- **UX smells**: `TodoComposer` periodically steals focus via an interval.
- **Data modeling smells**: IDs are weak, types are loose, storage format has no schema/versioning.

## Suggested interview tasks (pick 1–3)
### State and architecture
- Remove `visibleTodos` and `stats` from state; compute them from `todos` with pure selectors (`useMemo` or plain functions).
- Establish clear ownership: move state down or up; reduce prop drilling; introduce a reducer.
- Replace ad-hoc setters with `useReducer` and action types.

### Performance
- Fix rerenders by stabilizing callbacks and removing unnecessary work in render.
- Replace index keys with stable `todo.id`.
- Remove expensive string operations from filtering/searching.
- Identify and remove redundant hydration / persistence paths.

### Correctness / UX
- Fix edit behavior (save on Enter, cancel on Escape, avoid “Save?” ambiguity).
- Stop the composer from stealing focus.
- Add validation (no empty/whitespace todos, trimming rules, max length).
- Add error handling around localStorage and corrupt data recovery.

### Bonus improvements
- Add basic tests for the todo reducer/selectors (if you refactor into pure logic).
- Add “optimistic” UI and proper async handling (mock API) without races.

## Where to look
- `app/components/*`: prop drilling + render-time warts.
- `app/hooks/useTodos.ts`: main intentionally messy hook.

