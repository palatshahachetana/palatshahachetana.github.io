"""Teacher > Chapters: one library (created + built-in), assign to class / batch / child, edit assignments,
and the child sees the result (note, question limit, class-level assignment)."""
import json
from test_console6 import pin, setup_class

LESSON = {"id": "Ltest1", "no": 1, "title": "Simple interest", "subject": "Maths", "grade": "4", "board": "CBSE", "lang": "en",
          "topic": "SI", "status": "published", "access": "assigned", "by": "",
          "learn": {"intro": "Interest is extra money.", "sections": [{"h": "Formula", "b": "SI = PRT/100"}]}, "examples": [],
          "questions": [{"type": "mcq", "question": f"Q{i}?", "options": ["a", "b"], "answer": "a", "hint": ""} for i in range(10)], "card": None}


def open_chapters(page):
    setup_class(page)
    # seed one created lesson plus a grade on the child, then reopen the console
    page.evaluate("""l=>{const d=JSON.parse(localStorage.getItem('ct_data'));d.lessons[l.id]=l;
      Object.values(d.students).forEach(s=>s.grade='4');localStorage.setItem('ct_data',JSON.stringify(d))}""", LESSON)
    page.reload(); page.wait_for_timeout(400); pin(page, "123456"); page.click("[data-act=po]")
    page.click("[data-act=ttab][data-t=lessons]")


def test_library_lists_created_and_builtin_chapters(page):
    open_chapters(page)
    txt = page.locator("#chlist").inner_text()
    assert "Simple interest" in txt and "Addition" in txt and "States of Matter" in txt
    assert page.locator(".chnav .btn").all_inner_texts() == ["Library", "Assignments", "Create new"]
    page.select_option("[data-ch=src]", "mine")
    assert "Addition" not in page.locator("#chlist").inner_text() and "Simple interest" in page.locator("#chlist").inner_text()
    page.select_option("[data-ch=src]", "all")
    page.fill("[data-ch=q]", "fractions")
    assert page.locator("#chlist .chrow").count() >= 1 and "Simple interest" not in page.locator("#chlist").inner_text()
    assert page.errors == []


def test_assign_class_batch_child_then_edit_and_remove(page):
    open_chapters(page)
    page.fill("[data-ch=q]", "simple")
    page.check('[data-ch=sel][value="L:Ltest1"]')
    page.fill("[data-ch=q]", "states of matter")
    page.check('[data-ch=sel][value="S:1"]')
    assert "2 selected" in page.locator("#chbar").inner_text()
    page.click("#chbar [data-act=chasg]")
    page.check('input[name=ct][value="g:4"]')
    page.fill("#ca-note", "Read first")
    page.click("form[data-form=chassign] button.go")
    page.wait_for_selector(".chasg")
    data = page.evaluate("JSON.parse(localStorage.getItem('ct_data'))")
    la = list(data["lessonAssignments"].values())
    assert len(la) == 1 and la[0]["target"] == "g:4" and la[0]["targetType"] == "class" and la[0]["note"] == "Read first"
    assert len(data["scienceAssignments"]) == 1 and list(data["scienceAssignments"])[0] == "sa_g_4_c1"  # class targets are allowed for Science too
    # edit: due date, question limit, move to the batch
    page.click("[data-act=chedit]")
    page.fill("#ce-due", "2099-01-05"); page.select_option("#ce-maxq", "5")
    bval = page.evaluate("Object.keys(JSON.parse(localStorage.getItem('ct_data')).batches)[0]")
    page.select_option("#ce-target", "b:" + bval)
    page.click("form[data-form=chedit] button.navy")
    page.wait_for_selector("text=Due 5 Jan")
    la = list(page.evaluate("JSON.parse(localStorage.getItem('ct_data')).lessonAssignments").values())
    assert len(la) == 1 and la[0]["target"] == "b:" + bval and la[0]["maxQ"] == 5 and la[0]["due"] == "2099-01-05" and la[0]["targetType"] == "batch"
    # built-in practice chapter assigned to the child
    page.click("[data-act=chsub][data-s=library]")
    page.fill("[data-ch=q]", "fractions")
    page.locator("#chlist [data-act=chasg]").first.click()
    sid = page.evaluate("Object.keys(JSON.parse(localStorage.getItem('ct_data')).students)[0]")
    page.locator("details:has-text(\"Individual children\") summary").first.click()
    page.check(f'input[name=ct][value="s:{sid}"]')
    page.click("form[data-form=chassign] button.go")
    page.wait_for_selector(".chasg")
    assert len(page.evaluate("Object.values(JSON.parse(localStorage.getItem('ct_data')).assign)")) == 1
    # remove needs a second tap
    page.locator("[data-act=chdel]").first.click()
    assert "Tap again" in page.locator("[data-act=chdel]").first.inner_text()
    n_before = page.locator(".chasg").count()
    page.locator("[data-act=chdel]").first.click()
    page.wait_for_function(f"document.querySelectorAll('.chasg').length<{n_before}")
    assert page.errors == []


def test_child_sees_class_assignment_note_and_question_limit(page):
    open_chapters(page)
    page.check('[data-ch=sel][value="L:Ltest1"]'.replace('[data-ch=sel]', '[data-ch=sel]'))
    page.click("#chbar [data-act=chasg]")
    page.check('input[name=ct][value="g:4"]'); page.fill("#ca-note", "Do this first"); page.select_option("#ca-maxq", "5")
    page.click("form[data-form=chassign] button.go"); page.wait_for_selector(".chasg")
    page.click("[data-act=tlock]")
    sid = page.evaluate("Object.keys(JSON.parse(localStorage.getItem('ct_data')).students)[0]")
    page.evaluate("id=>localStorage.setItem('ct_kid',JSON.stringify({id,pin:'1111'}))", sid)
    page.goto(page.base + "#kids"); page.reload(); page.wait_for_timeout(600)
    page.wait_for_selector("text=My assigned learning")
    assert "Do this first" in page.locator("#app").inner_text()
    page.click("[data-act=openAssignedLesson]")
    page.wait_for_selector("text=From your teacher")
    assert page.locator("[data-act=submitAssignedLesson]").count() == 1
    assert page.locator("text=/^Q\\d+\\./").count() == 5
    for i in range(5):
        page.check(f'input[name=lq{i}][value="a"]')
    page.click("[data-act=submitAssignedLesson]")
    page.wait_for_selector("text=Chapter completed")
    prog = page.evaluate("Object.values(JSON.parse(localStorage.getItem('ct_data')).students)[0].progress")
    assert prog["lesson_Ltest1"]["done"] and prog["lesson_Ltest1"]["score"] == 5 and prog["lesson_Ltest1"]["total"] == 5
    assert page.errors == []
