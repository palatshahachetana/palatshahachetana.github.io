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
    assert "return !!assigned;" in gs
    assert "l.access!=='assigned'" in app

def test_teacher_can_create_preview_and_assign_generic_chapters():
    teacher=read('mod-teacher.js')
    assert "['lessons','Chapters']" in teacher
    assert "['learning-assignments','Chapter assignments']" not in teacher
    # one library: created chapters, built-in chapters and Science Lab chapters in one catalogue
    assert 'function chCatalog()' in teacher and 'function chLibrary()' in teacher and 'function chAssignments()' in teacher
    assert 'function lmPreviewView()' in teacher
    assert 'data-act="lmPreview"' in teacher
    assert 'data-form="chassign"' in teacher and 'data-form="chedit"' in teacher
    assert 'lessonAssignRefresh' not in teacher
    assert 'Choose at least one class, batch or child.' in teacher
    assert "That chapter is already assigned to " in teacher
    assert 'Create a chapter' in teacher
    assert 'function lmAssign' not in teacher
    # the old separate screens are gone
    for old in ('learningAssignmentsView','scienceAssignmentsView','existingChapterAssignmentsView','assignSection'):
        assert old not in teacher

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
    assert 'importHindiKit(){' in teacher
    assert 'data-act="importHindiKit"' not in teacher
    assert "id:'hindi-varnamala-grade4'" in teacher
    assert 'window.HINDI_KIT_DATA' in teacher
    assert 'const VOWELS' not in data and '"SESS"' in data
    assert 'hindi-kit-data.js' in html
    assert '26-session Hindi foundation course' in teacher


def test_kids_pin_accepts_physical_keyboard_and_numpad():
    app=read('app.js')
    assert "document.addEventListener('keydown'" in app
    assert "if(/^\\d$/.test(e.key))" in app
    assert "else if(e.key==='Backspace')" in app

def test_science_chapters_use_the_generic_assignment_path():
    app=read('app.js'); gs=read('apps-script/Code.gs'); teacher=read('mod-teacher.js')
    assert "return !!assigned;" in gs
    assert "return !!l" in app
    assert "if(student&&lesson.importedFromScience" not in teacher
    assert 'importScienceChapters(){' in teacher
    assert 'data-act="importScienceChapters"' not in teacher


def test_existing_subject_chapters_can_be_assigned_from_chapters_tab():
    teacher=read('mod-teacher.js'); app=read('app.js'); gs=read('apps-script/Code.gs')
    assert "Object.keys(MODS).forEach" in teacher and "k==='mine'" in teacher
    assert "['assign',Object.assign({},old||{},base,{id:old?old.id:newId('as')" in teacher
    assert "['scienceAssignments',Object.assign({}" in teacher
    assert "v.assign = read('assign')" in gs or "assign = read('assign')" in gs
    assert "a.target === 'g:' + String(me.grade || '')" in gs and "a.target==='g:'+String(s.grade||'')" in app
    assert "scienceAssignments" in app and "function kidAssigned()" in app
