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
- **Chapters:** create, preview, publish and assign learning chapters to an individual child or batch from one screen. Assignment status and completion are shown below the chapter list.
- **Worksheets:** pick a subject, chapters and 10–30 questions; print or save as PDF. The answer key prints on its own page.
- **Cards:** concept card builder for WhatsApp/Instagram posts (square, story or wide), five starter templates, saved on this device.
- **Homework check:** the class log shows the previous class's homework; tap each child: done, late, missing. Missing homework shows on Today and in weekly updates.
- **Test marks:** on each student's page, with a trend line; included in weekly and monthly reports.
- **Parent guide:** public page at #guide (English, Marathi, Hindi), printable.
- Opening any children's area (Kids' Zone, Kids' World, Practice...) locks the teacher console automatically.

## Chapter creation, assignment and Science Lab
- Teacher console > **Chapters** is the single workflow for creating, previewing, publishing and assigning chapters. Each published chapter has an **Assign** action; choose a child or batch and optional due date. Assignment status and completion appear below.
- The AI can draft a chapter from a topic, subject, grade, board and language. Chetana reviews and edits it before publishing. Chapters are assigned-only by default. The Assign action is available for published chapters; drafts must be published first. The chapter list uses the created lesson records and does not automatically pull in every built-in practice module or roadmap.
- Generic Science chapters assigned through **Chapters** do not require a separate Science Lab permission. The standalone interactive Grade 4 Science Lab remains protected by the individual `scienceEnabled` permission. To grant access to that separate lab: Teacher console > Students > open a student > tick **Enable access to the Grade 4 Science Lab for this student** > Save. Access is off by default for new students.
- Children sign in through **Kids Login** with their first name and four-digit PIN. They can enter the PIN using the on-screen keypad, the regular keyboard or the numeric keypad.
- Student quiz results are saved in the existing student `progress` field. Removing an assignment hides the chapter but does not erase saved progress.
- After updating `apps-script/Code.gs`, paste it into the connected Apps Script project, save, then Deploy > Manage deployments > Edit > New version > Deploy. The backend update removes the extra Science permission check for generic assigned chapters; the standalone Science Lab permission remains unchanged.
- GitHub Pages serves static files publicly. Do not place private student information or confidential material in the repository.

**Deployment:** Replace the GitHub Pages repository files with this package. Also replace `apps-script/Code.gs` in the connected Apps Script project, save, then Deploy > Manage deployments > Edit > New version > Deploy. The backend addition creates/uses the `lessonAssignments` sheet automatically. Keep the existing `SYNC_URL` in `config.js` unchanged.

## Assigning existing subject chapters

Teacher Console → Chapters now includes an **Assign an existing subject chapter** section. It reads the built-in chapter banks directly from the loaded subject modules (Phonics, Maths, English grammar, Marathi/Hindi language and grammar, and other registered modules) and the Grade 4 Science Lab chapter data. It does not copy or recreate those chapters.

Assignments for standard subject modules use the existing `assign` records and the student’s existing module progress keys. Science Lab assignments use the existing `scienceAssignments` records and continue to respect each child’s `scienceEnabled` setting. Students open standard subject chapters in their original subject module; Science chapters open in Science Lab.
