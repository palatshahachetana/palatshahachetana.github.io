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
    assert 'function learningAssignmentsView()' in teacher
    assert 'function lmPreviewView()' in teacher
    assert 'data-act="lmPreview"' in teacher
    assert 'data-form="lessonassign"' in teacher
    assert '${learningAssignmentsView()}' in teacher
    assert 'lessonAssignRefresh(){' in teacher
    assert 'lessonAssignDelete(d){' in teacher
    assert "This chapter is already assigned to that child or batch." in teacher
    assert 'data-act="lmAssign"' in teacher
    assert 'Chapters you created' in teacher
    assert 'Choose a created chapter' in teacher
    assert 'function lmAssign' not in teacher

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
    assert 'function existingChapterAssignmentsView()' in teacher
    assert 'Assign an existing subject chapter' in teacher
    assert 'MODS[k].ch' in teacher and "window.SCIENCE_DATA" in teacher
    assert 'data-form="existingchapterassign"' in teacher
    assert "tPutK('assign',{id:newId('as'),target,mod,ch:chapter,set:'',due})" in teacher
    assert "S.tPut(tpin,'scienceAssignments',o)" in teacher
    assert "v.assign = read('assign')" in gs or "assign = read('assign')" in gs
    assert "scienceAssignments" in app and "function kidAssigned()" in app
