# Chetana's Tutoring website

Live at https://palatshahachetana.github.io

## What is where
| File | What it is |
|---|---|
| `index.html` | Page shell, security rules (Content-Security-Policy), link-preview tags |
| `app.js` | The public site: pages, Kids' World, Pune Ride, starting check, practice, 3D toys |
| `mod-teacher.js` | The teacher console (loaded only when Teacher login is opened) |
| `mod-science.js` | Grade 4 Science Lab: eight visual chapters, safe activities and quizzes; loaded only when opened. |
| `lessons/` | Interactive lessons built in code: see `lessons/README.md`. `mod-lesson.js` plays them |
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
- **Chapters:** one tab with three sections. **Library** lists every chapter in one place (the ones you created, the built-in subject chapters and the Grade 4 Science Lab chapters); tick any number and tap Assign. **Assignments** shows who has what and lets you edit it. **Create new** drafts a chapter with the AI or lets you write one.
- **Worksheets:** pick a subject, chapters and 10–30 questions; print or save as PDF. The answer key prints on its own page.
- **Cards:** concept card builder for WhatsApp/Instagram posts (square, story or wide), five starter templates, saved on this device.
- **Homework check:** the class log shows the previous class's homework; tap each child: done, late, missing. Missing homework shows on Today and in weekly updates.
- **Test marks:** on each student's page, with a trend line; included in weekly and monthly reports.
- **Parent guide:** public page at #guide (English, Marathi, Hindi), printable.
- Opening any children's area (Kids' Zone, Kids' World, Practice...) locks the teacher console automatically.

## Kids' zone: Grades 1-3 and guests
Kids' World, its games, Pune Ride and the quick missions are for guests and children in Grades 1 to 3 (read from the student's **Grade** field; blank or KG does not count).
Older children still use Kids Login for assigned work, progress and the learning library.

## Chapters: library, assigning, editing
- Teacher console > **Chapters > Library**: search or filter by subject, class and source (created by you / built-in). Tick chapters and tap **Assign selected**, or tap **Assign** on one row.
- An assignment goes to a **class** (every child in a grade, including children who join later), a **batch**, or **individual children**, in any mix. Add an optional due date and a note the child sees. For a chapter you created you can also limit how many practice questions each child gets.
- Chapters > **Assignments** lists every assignment grouped by chapter with completion counts and each child's status. **Edit** changes the due date, note, question limit, built-in practice set, or who it is assigned to. **Remove** keeps saved progress.
- Drafts must be published before they can be assigned. Class-level assignments are for the owner; a second teacher assigns to their own batches and children only.
- Built-in chapters keep using their original practice and progress tracking. Science Lab chapters still respect each child's `scienceEnabled` switch (Students > open a child); children with it off are skipped when assigning.
- Children sign in through **Kids Login** (first name + four-digit PIN). Created chapters open from "My assigned learning"; the score is saved in the student's `progress` field.
- Class assignments use the child's **grade** field exactly (for example `4`), so keep it filled in on each student.

**Deployment:** replace the GitHub Pages files with this package, then paste `apps-script/Code.gs` into the connected Apps Script project, save, and Deploy > Manage deployments > Edit > New version > Deploy. The backend update adds class targets (`g:<grade>`), the `note` and `maxQ` fields, and validation for practice assignments. Keep the existing `SYNC_URL` in `config.js`.
- GitHub Pages serves static files publicly. Do not place private student information or confidential material in the repository.
