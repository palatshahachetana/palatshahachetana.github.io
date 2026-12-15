from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def read(name): return (ROOT / name).read_text()

def test_generic_chapter_assignment_store_and_login_scope():
    app=read('app.js'); gs=read('apps-script/Code.gs')
    assert "'lessonAssignments'" in app and "lessonAssignments:{}" in app
    assert "s.lessonAssignments=Object.values(d0.lessonAssignments||{})" in app
    assert "s.lessons=Object.values(d0.lessons||{}).filter(l=>l.status==='published'&&ids.includes(l.id))" in app
    assert "v.lessonAssignments = read('lessonAssignments')" in gs
    assert "assignedLessonIds.indexOf(l.id) >= 0" in gs
    assert "!assigned.importedFromScience || me.scienceEnabled === true" in gs
    assert "!l.importedFromScience||s.scienceEnabled===true" in app
    assert "l.access!=='assigned'" in app

def test_teacher_can_create_preview_and_assign_generic_chapters():
    teacher=read('mod-teacher.js')
    assert "['learning-assignments','Chapter assignments']" in teacher
    assert 'function learningAssignmentsView()' in teacher
    assert 'function lmPreviewView()' in teacher
    assert 'data-act="lmPreview"' in teacher
    assert 'data-form="lessonassign"' in teacher
    assert 'data-act="importScienceChapters"' in teacher

def test_student_login_button_and_assigned_lesson_route():
    html=read('index.html'); app=read('app.js')
    assert 'class="btn go nav-kids-login"' in html
    assert 'view===\'assignedlesson\'?assignedLessonPage()' in app
    assert 'submitAssignedLesson' in app

def test_assigned_only_lessons_not_publicly_listed():
    gs=read('apps-script/Code.gs')
    assert "l.status === 'published' && l.access !== 'assigned'" in gs


def test_hindi_kit_is_importable_as_a_generic_lesson():
    teacher=read('mod-teacher.js'); data=read('hindi-kit-data.js'); html=read('index.html')
    assert 'data-act="importHindiKit"' in teacher
    assert "id:'hindi-varnamala-grade4'" in teacher
    assert 'window.HINDI_KIT_DATA' in teacher
    assert 'const VOWELS' not in data and '"SESS"' in data
    assert 'hindi-kit-data.js' in html
    assert '26-session Hindi foundation course' in teacher
