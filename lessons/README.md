# Interactive lessons

A lesson is a file in this folder. Teachers see it under **Chapters > Library** (Interactive), can **Preview** it and **Assign** it to a child, batch or class. Children open it from their learning page. No Apps Script change is needed.

## Add a lesson
1. Create `lessons/002-short-name.js` that calls `CTLesson(2,{steps:[...]})`.
2. Add one line to `lessons/catalog.js` with the same `no`, the file name, title, subject, grade and lang (`en`, `mr`, `hi`).
3. Run `pytest -q tests/test_interactive_lessons.py`.

Never change or reuse a `no`: assignments and scores are saved against it. This repository is public, so no student details and no copied textbook pages.

## Step types
| type | fields |
|---|---|
| `learn` | `title`, `html` |
| `cards` | `title`, `cards:[{front,back}]` |
| `mcq` | `q`, `options`, `answer` (position, from 0), `explain` |
| `type` | `q`, `answer` (text, or a list of accepted answers), `explain` |
| `sort` | `title`, `groups`, `items:[[text, group position]]` |
| `order` | `q`, `items` in the right order |
| `match` | `title`, `pairs:[[left,right]]` |
| `custom` | `title`, `mount(box, done, {done})`: draw anything in `box`, call `done(true/false)` when finished (not scored) |

A lesson is passed at 60% right the first time. The site's security rules block `onclick="..."` in HTML: use `addEventListener` inside `mount`.
