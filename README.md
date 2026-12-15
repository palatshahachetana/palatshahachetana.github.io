# Chetana's Tutoring website

Live at https://palatshahachetana.github.io

## What is where
| File | What it is |
|---|---|
| `index.html` | Page shell, security rules (Content-Security-Policy), link-preview tags |
| `app.js` | The public site: pages, Kids' World, Pune Ride, starting check, practice, 3D toys |
| `mod-teacher.js` | The teacher console (loaded only when Teacher login is opened) |
| `mod-science.js` | Grade 4 Science Lab: eight visual chapters, safe activities and quizzes; loaded only when opened. |
| `mod-*.js` | Lesson modules (maths, grammar, Marathi/Hindi...), loaded only when opened |
| `styles.css` | Colours and layout (Chalk & Marigold theme, dark mode) |
| `config.js` | **Settings:** Google Sheet script URL, optional Google sign-in client ID |
| `manifest.webmanifest`, `sw.js` | Lets the site be installed on a phone like an app, and open on weak internet |
| `img/`, `og.jpg`, `three.min.js` | Images and the 3D library (served from here, no outside scripts) |
| `apps-script/Code.gs` | The private data store. Paste into the Google Sheet's Apps Script. **Not run by the website itself.** |
| `tests/` | Automatic tests. GitHub runs them on every upload (Actions tab). |

## Changing something
1. Edit the file on GitHub (pencil icon) or upload a new copy.
2. Open the **Actions** tab: a green tick means every test passed. A red cross means something broke: open it to see which test.
3. The live site updates a minute or two after the upload.

## Run the tests on a computer
```
pip install pytest playwright
python -m playwright install chromium
pytest -q tests
```

## Data and privacy
No data is kept in this repository. Student records live in Chetana's private Google Sheet.
The repository is public (GitHub Pages needs that on the free plan), so never put PINs, phone numbers or other private details in these files.

## Second teacher
Teacher console > Setup > **Add a teacher**: name, their own 6-8 digit PIN, and the batches they teach.
They see only those batches (attendance, class logs, reading levels, notes). They never see fees, parents' numbers or leads.
Turn a teacher off from the same screen. Needs the Google Sheet connection.

## Optional: Sign in with Google for the teacher area
Adds a second lock: the right Google account **and** the PIN.
1. https://console.cloud.google.com > create a project > **APIs & Services > OAuth consent screen**: External, app name "Chetana's Tutoring", her email. Publish it.
2. **Credentials > Create credentials > OAuth client ID** > Web application. Authorised JavaScript origins: `https://palatshahachetana.github.io`. Copy the Client ID.
3. In Apps Script, fill `CLIENT_ID` and `OWNER_EMAIL` inside `setGoogleSignIn`, Run it, then **Deploy > Manage deployments > Edit > New version**.
4. In `config.js`, set `GOOGLE_CLIENT_ID` to the same Client ID and upload.
Each extra teacher then also needs their Google email filled in (Setup > Edit teacher).
To turn it off: run `setGoogleSignIn` with `CLIENT_ID = ''` and clear `GOOGLE_CLIENT_ID` in `config.js`.

## Teacher console extras
- **Notes:** a notebook per child or general (parent calls, concerns, wins, test results).
- **Weekly updates:** Students > Weekly updates and monthly reports. One WhatsApp message per child: attendance, topics, homework, notes, practice, next test.
- **Roadmaps:** one per batch and subject. Paste the chapters, let it plan the weeks, add school test dates. Tick chapters in the class log; Today warns when a test is close and chapters are left.
- **Documents:** upload PDFs, photos, Word, Excel or PowerPoint (up to 5 MB) on a student's page. They go to Drive folder "Tutoring documents", one folder per child.
  The first upload asks Google for Drive permission again: approve it in Apps Script after redeploying.
- **Assign:** set a chapter or a single practice set for a batch or one child, with a due date. It appears on the child's Kids' Zone page; you see who has finished.
- **Worksheets:** pick a subject, chapters and 10–30 questions; print or save as PDF. The answer key prints on its own page.
- **Cards:** concept card builder for WhatsApp/Instagram posts (square, story or wide), five starter templates, saved on this device.
- **Homework check:** the class log shows the previous class's homework; tap each child: done, late, missing. Missing homework shows on Today and in weekly updates.
- **Test marks:** on each student's page, with a trend line; included in weekly and monthly reports.
- **Parent guide:** public page at #guide (English, Marathi, Hindi), printable.
- Opening any children's area (Kids' Zone, Kids' World, Practice...) locks the teacher console automatically.

## Lesson maker (AI)
Teacher console > **Lessons**: type any topic, pick grade, board, language and number of questions. Gemini drafts a concept page,
worked examples, questions and a concept card. Chetana edits and fixes anything flagged, then **Publish**: it appears under
Learn > Chetana's lessons, and in Assign and Worksheets. She can also write lessons by hand without the AI.
Setup (once): get a free key at https://aistudio.google.com > Get API key. In Apps Script, paste it into `setGeminiKey`, Run, then clear it and save.
Only the topic is sent to the AI. Limit: 40 lessons a day. If Google retires the model, change `MODEL` in `setGeminiKey` and run it again.

## Grade 4 Science Lab (selected students)
- The Grade 4 Science Lab is based on the `States_of_Matter` syllabus: states of matter, changes, solutions, water, water purification, floating and sinking, the water cycle, and air/atmosphere.
- To grant access: Teacher console > Students > open a student > tick **Enable access to the Grade 4 Science Lab for this student** > Save.
- Access is off by default for new students. Untick the same box to revoke access.
- Students must sign in to Kids' Zone with their PIN. The Science Lab checks the individual `scienceEnabled` permission returned by the Apps Script student-login response.
- Chapter release is assignment-based. In Teacher Console > **Science preview**, preview all eight chapters without saving progress. Use **Add Science chapters to Content Library / Assignments** (or Content Library > Sync Science Lab chapters) to import them into the generic lesson model. Then assign them from **Chapter assignments**, to an individual child or batch, with an optional due date. Children still need their individual Science Lab permission enabled. Batch assignments are filtered by that permission at student login.
- Imported Science chapters use the generic assigned-lesson quiz and reporting flow. Results are saved to the child's existing progress record and shown in Teacher Console > **Chapter assignments**. The original Science Lab remains available for its specialised interactive preview and chapter experience.
- Teacher preview still exposes all eight chapters only inside the authenticated teacher console. Preview answers are temporary and never write student progress or stars. Removing an assignment hides that chapter but does not delete a child's saved progress.
- After updating `apps-script/Code.gs`, paste it into the connected Apps Script project, save, then Deploy > Manage deployments > Edit > New version > Deploy. This backend change is required for server-synced student accounts. The website cache version is also bumped so GitHub Pages clients fetch the updated scripts.
- GitHub Pages serves static files publicly. This gate controls access through the website, but it does not make a public repository's JavaScript source confidential. Do not place private student information or confidential material in `mod-science.js`.


## Generic chapter library and assignments
The Teacher Console now has a reusable **Content library** and **Chapter assignments** workflow.
- Create chapters for any subject and grade using the lesson editor or AI lesson maker. Each chapter supports an introduction, content sections, worked examples and at least three practice questions.
- Preview a chapter from the Content library before publishing or assigning it. Preview is read-only and does not touch student progress.
- New chapters default to **Assigned children only**. A teacher must publish the chapter and assign it to a child or batch before it appears in that child's Kids Login dashboard. The teacher can explicitly choose the public learning library instead.
- Assignments support individual children and batches, optional due dates, progress status, attempts, best score and completion date.
- Student quiz results are saved in the existing student `progress` field. Removing an assignment does not erase progress.
- The homepage and top navigation include a dedicated **Kids Login** entry point. Children continue to authenticate with their existing first name and four-digit PIN.
- The existing Grade 4 Science Lab and its separate `scienceEnabled` permission and teacher-only preview remain intact. Use **Sync Science Lab chapters** to add all eight Science chapters to the generic chapter model. They then appear in the same **Chapter assignments** selector as every other published lesson. This import is additive; it does not remove or modify the original Science Lab.
- The provided `Hindi learning kit.html` has been absorbed as a generic Grade 4 Hindi lesson. In Content library, select **Import Hindi learning kit**. It includes the 26-session/13-week roadmap, vowel and consonant charts, matras, activities, home practice and a 20-question letter recognition practice set. Review/edit the imported lesson and assign it using the same Chapter assignments workflow. The original HTML is not required at runtime.

**Deployment:** Replace the GitHub Pages repository files with this package. Also replace `apps-script/Code.gs` in the connected Apps Script project, save, then Deploy > Manage deployments > Edit > New version > Deploy. The backend addition creates/uses the `lessonAssignments` sheet automatically. Keep the existing `SYNC_URL` in `config.js` unchanged.
