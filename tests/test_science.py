from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def read(name):
    return (ROOT / name).read_text(encoding="utf-8")

def test_science_module_is_registered_and_routed():
    app = read("app.js")
    assert "science:{name:'Science'" in app
    assert "'challenge','invite','science','assignedlesson'].indexOf(h)" in app
    assert "view==='science'?sciencePage()" in app
    assert 'href="#science"' in app

def test_science_access_is_checked_for_logged_in_student():
    app = read("app.js")
    assert "if(!kid.scienceEnabled)" in app
    assert "if(!kid||!kid.scienceEnabled||!sciAssignmentFor(+d.id))return" in app

def test_teacher_can_enable_access_per_student():
    teacher = read("mod-teacher.js")
    assert 'id="es-science"' in teacher
    assert "o.scienceEnabled=" in teacher
    assert "scienceEnabled:false" in teacher

def test_backend_returns_permission_only_after_student_pin_login():
    backend = read("apps-script/Code.gs")
    assert "scienceEnabled: s.scienceEnabled === true" in backend
    assert "case 'login'" in backend

def test_science_syllabus_has_eight_chapters_and_quizzes():
    module = read("mod-science.js")
    assert module.count("{id:") == 8
    assert module.count("questions:[") == 8
    for term in ("States of Matter", "Changes in Matter", "Solutions", "Water", "Cleaning Water",
                 "Floating and Sinking", "The Water Cycle", "Air and Atmosphere"):
        assert term in module

def test_science_script_is_cached_for_offline_use():
    sw = read("sw.js")
    assert "'mod-science.js'" in sw
    assert "ct-v14" in sw
    assert "hindi-kit-data.js" in sw

def test_loaded_science_module_marks_itself_loaded_for_lazy_loader():
    module = read('mod-science.js')
    assert 'MODS.science.ch = window.SCIENCE_DATA' in module


def _seed_science_student(page, enabled):
    import json
    data = {
        "students": {
            "s1": {
                "id": "s1", "name": "Mira", "grade": "4", "pin": "1234",
                "status": "active", "scienceEnabled": enabled, "progress": {},
                "stars": 0, "sessions": [], "teach": 0
            }
        },
        "scienceAssignments": {"sa_s_s1_c1": {"id":"sa_s_s1_c1", "target":"s:s1", "chapter":1, "due":""}}
    }
    page.add_init_script(
        "localStorage.setItem('ct_data', " + json.dumps(json.dumps(data)) + ");"
        "localStorage.setItem('ct_kid', " + json.dumps(json.dumps({"id": "s1", "pin": "1234"})) + ");"
    )
    page.go("science", wait=900)


def test_enabled_student_can_open_science_lab_and_complete_chapter(page):
    _seed_science_student(page, True)
    page.locator(".sci-banner").wait_for()
    assert "Science Lab" in page.locator("#app").inner_text()
    page.locator('[data-act="sciOpen"][data-id="1"]').click()
    page.locator(".sci-question").first.wait_for()
    page.locator('[data-act="sciAnswer"][data-q="0"][data-i="0"]').click()
    page.locator('[data-act="sciAnswer"][data-q="1"][data-i="1"]').click()
    page.locator('[data-act="sciAnswer"][data-q="2"][data-i="2"]').click()
    page.locator('[data-act="sciComplete"][data-id="1"]').click()
    page.wait_for_timeout(200)
    assert "Chapter completed" in page.locator("#app").inner_text()


def test_student_without_science_permission_sees_locked_message(page):
    _seed_science_student(page, False)
    page.get_by_text("This lab is locked for now").wait_for()
    assert "Ask Chetana ma’am" in page.locator("#app").inner_text()


def test_teacher_preview_is_in_authenticated_teacher_console_only():
    teacher = read("mod-teacher.js")
    app = read("app.js")
    assert "['science','Science preview']" not in teacher
    assert "sciencePage(true)" in teacher
    assert "const preview=!!teacherPreview&&!!tdata" in app
    assert "if(sciTeacherPreview)return" in app
    assert "Teacher preview only · No student progress or stars are saved." in app

def test_teacher_preview_does_not_touch_student_progress():
    app = read("app.js")
    assert "const p=preview?{}:sciProgress()" in app
    assert "if(sciTeacherPreview)return;const c=" in app


def test_science_assignments_are_separate_from_student_access_and_returned_on_login():
    app = read("app.js")
    backend = read("apps-script/Code.gs")
    assert "scienceAssignments" in app and "scienceAssignments" in backend
    assert "s.scienceEnabled" in app
    assert "v.scienceAssignments = read('scienceAssignments')" in backend
    assert "a.target === 's:' + me.id || a.target === 'b:' + me.batch" in backend

def test_science_chapters_use_the_generic_assignment_workflow():
    teacher = read("mod-teacher.js")
    assert "['learning-assignments','Chapter assignments']" not in teacher
    assert 'importScienceChapters(){' in teacher
    assert 'data-act="importScienceChapters"' not in teacher
    assert "importedFromScience:true" in teacher
    assert 'function chCatalog()' in teacher and 'function chAsgAll()' in teacher
    assert "kind:'scienceAssignments'" in teacher and "src:'science'" in teacher
    assert 'data-form="chassign"' in teacher

def test_science_quiz_completion_saves_score_and_due_date_is_shown():
    app = read("app.js")
    assert "bestScore:Math.max(old.bestScore||0,score)" in app
    assert "Due ${esc(a.due)}" in app
    assert "Save score and complete chapter" in app
