"""Interactive lessons (lessons/) and the Grades 1-3 Kids' zone."""
from test_console6 import pin

CHECK = """async()=>{const bad=[],nos=CT_LESSONS.map(l=>l.no);if(new Set(nos).size!==nos.length)bad.push('repeated no');
for(const l of CT_LESSONS){await loadScript('lessons/'+l.file);const d=CT_LESSON_DATA[l.no];if(!d||!d.steps.length){bad.push(l.file+' empty');continue}
d.steps.forEach((x,i)=>{const at=l.file+' step '+(i+1),ok={learn:()=>x.html,cards:()=>x.cards.length,mcq:()=>x.options[x.answer]!=null&&new Set(x.options).size===x.options.length,
type:()=>[].concat(x.answer)[0],sort:()=>x.items.every(t=>x.groups[t[1]]),order:()=>x.items.length>1,match:()=>new Set(x.pairs.map(p=>p[1])).size===x.pairs.length,custom:()=>typeof x.mount==='function'};
if(!ok[x.type]||!ok[x.type]())bad.push(at)})}return bad}"""

SEED = """g=>localStorage.setItem('ct_data',JSON.stringify({tpin:'123456',students:{s1:{id:'s1',name:'Asha',grade:g,pin:'1111',status:'active'}}}))"""


def login(page):
    page.go("kids", 500)
    page.fill("#kn", "Asha")
    page.click("form[data-form=kidname] button")
    for d in "1111":
        page.click(f'[data-act=pd][data-d="{d}"]')
    page.wait_for_timeout(500)


def test_every_lesson_is_well_formed(page):
    page.go("home")
    assert page.evaluate(CHECK) == []


def test_preview_assign_and_complete(page):
    page.go("home"); page.evaluate(SEED, "2")
    page.go("teacher", 600); pin(page, "123456"); page.click("[data-act=po]")
    page.click("[data-act=ttab][data-t=lessons]"); page.wait_for_timeout(300)
    page.click('[data-act=lsnPreview][data-no="1"]'); page.wait_for_selector("[data-act=lpnext]")
    page.click("[data-act=lpnext]")  # preview may skip through
    assert "Tap each card" in page.locator("#lsn").inner_text()
    page.click("[data-act=lsnClose]")
    page.click('[data-act=chasg][data-k="I:1"]')
    page.click("form[data-form=chassign] summary"); page.check('input[name=ct][value="s:s1"]'); page.click("form[data-form=chassign] button.go"); page.wait_for_timeout(300)
    assert "Even and odd" in page.locator("#app").inner_text()

    login(page)
    page.click("[data-act=lsnOpen]"); page.wait_for_selector("[data-act=lpnext]")
    nxt = lambda: page.click("[data-act=lpnext]")
    nxt()
    for i in range(3):
        page.click(f'[data-act=lpflip][data-i="{i}"]')
    nxt()
    page.click('[data-act=lpmcq][data-i="1"]'); nxt()
    for _ in range(4):
        n = int(page.locator("#lsn .wordbig").inner_text())
        page.click(f'[data-act=lpsort][data-i="{n % 2}"]')
    nxt()
    for i in range(4):
        page.click(f'[data-act=lporder][data-i="{i}"]')
    nxt()
    for i in range(3):
        page.click(f'[data-act=lpleft][data-i="{i}"]'); page.click(f'[data-act=lpright][data-i="{i}"]')
    nxt()
    page.fill("#lpin", "16"); page.click("form[data-form=lptype] button"); nxt()
    page.wait_for_timeout(300)
    assert "5 of 5" in page.locator("#lsn").inner_text()
    saved = page.evaluate("JSON.parse(localStorage.getItem('ct_data')).students.s1")
    assert saved["progress"]["il1"]["done"] and saved["stars"] == 5
    assert page.errors == []


def test_kids_zone_by_grade(page):
    page.go("world", 1200)
    assert page.locator(".kw-list").count() == 1  # guest
    for grade, allowed in [("3", True), ("4", False)]:
        page.go("home"); page.evaluate("localStorage.clear()"); page.evaluate(SEED, grade)
        page.reload(); login(page)
        assert (page.locator("[data-act=play]").count() > 0) == allowed
        assert page.locator(".navkids").is_visible() == allowed
        for route in ["world", "pune", "boss"]:
            page.go(route, 900)
            assert ("for Grades 1 to 3" in page.locator("#app").inner_text()) != allowed, route
        page.reload(); page.wait_for_timeout(900)  # a saved sign-in is still checked
        assert ("for Grades 1 to 3" in page.locator("#app").inner_text()) != allowed
    assert page.errors == []
