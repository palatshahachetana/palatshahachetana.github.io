# Interactive lessons

A lesson is a file in this folder. Teachers see it under **Chapters > Library** (Interactive), can **Preview** it and **Assign** it to a child, batch or class. Children open it from their learning page. No Apps Script change is needed.

## Add a lesson
1. Add `CTLesson(number,{steps:[...]})` to a subject file (`maths.js` 101+, `science.js` 201+, `history.js` 301+, `hindi.js` 401+), or to a new file.
2. Add its title to that file's list in `lessons/catalog.js`, at the end (a title's position gives its number).
3. Run `pytest -q tests/test_interactive_lessons.py`.

Never change or reuse a `no`: assignments and scores are saved against it. This repository is public, so no student details and no copied textbook pages.

## Stories and games (`stories.js`)
For each lesson, `CT_EXTRA[no]` holds `story` (picture screens), `warm` (before the questions) and `more` (games after them). The player shows story, warm, the lesson's own steps, then more. `learn` steps are left out once a lesson has a story, except the lessons listed in `LP_KEEP` in `mod-lesson.js`. Give every new lesson a story.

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
| `tell` | `pic` (emoji), `text`: one story sentence |
| `count` | `pic`, `n`, `q`: tap each thing to count it |
| `pop` | `q`, `items:[[label, true if it should be popped]]` |
| `memory` | `pairs:[[a,b]]`, every value different |
| `trace` | `chars:[...]`: trace each with a finger (not scored) |
| `custom` | `title`, `mount(box, done, {done})`: draw anything in `box`, call `done(true/false)` when finished (not scored) |

A lesson is passed at 60% right the first time. The site's security rules block `onclick="..."` in HTML: use `addEventListener` inside `mount`.
