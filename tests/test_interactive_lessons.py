"""Interactive lessons (lessons/) and the Grades 1-3 Kids' zone. Every lesson is played to the end."""
from test_console6 import pin

LOAD = """async()=>{for(const l of CT_LESSONS)await loadScript('lessons/'+l.file)}"""
CHECK = """()=>{const bad=[],nos=CT_LESSONS.map(l=>l.no);if(new Set(nos).size!==nos.length)bad.push('repeated no');
for(const k of Object.keys(CT_LESSON_DATA))if(!nos.includes(+k))bad.push(k+' missing from catalog');
for(const l of CT_LESSONS){const d=CT_LESSON_DATA[l.no];if(!d||!d.steps.length){bad.push(l.no+' empty');continue}
d.steps.forEach((x,i)=>{const at=l.no+' step '+(i+1),uniq=a=>new Set(a).size===a.length,ok={learn:()=>x.html,cards:()=>x.cards.length&&x.cards.every(c=>c.front&&c.back),mcq:()=>x.options.length>1&&uniq(x.options),
type:()=>x.answer!=='',sort:()=>x.items.every(t=>x.groups[t[1]]),order:()=>x.items.length>1,match:()=>uniq(x.pairs.map(p=>p[0]))&&uniq(x.pairs.map(p=>p[1])),custom:()=>typeof x.mount==='function'};
if(!ok[x.type]||!ok[x.type]())bad.push(at)})}return bad}"""

SEED = """g=>localStorage.setItem('ct_data',JSON.stringify({tpin:'123456',students:{s1:{id:'s1',name:'Asha',grade:g,pin:'1111',status:'active'}}}))"""

# plays the step on screen the way a child who knows the answers would, using only the buttons
SOLVE = """async(no)=>{const wait=()=>new Promise(r=>setTimeout(r,0)),steps=CT_LESSON_DATA[no].steps,$=s=>document.querySelector('#lsn '+s),all=s=>[...document.querySelectorAll('#lsn '+s)];
const tap=(a,i)=>{const b=$(`[data-act=${a}][data-i="${i}"]`);if(!b||b.disabled)throw Error('no button '+a+' '+i);b.click()};
for(let k=0;k<steps.length;k++){const x=steps[k],at=no+' step '+(k+1);
 if(x.type==='cards')x.cards.forEach((c,i)=>tap('lpflip',i));
 if(x.type==='mcq')tap('lpmcq',x.answer);
 if(x.type==='type'){$('#lpin').value=x.answer;$('form[data-form=lptype] button').click()}
 if(x.type==='sort')for(let n=0;n<x.items.length;n++){const t=$('.wordbig').textContent;tap('lpsort',x.items.find(i=>i[0]===t)[1])}
 if(x.type==='order')for(const v of x.items){const b=all('[data-act=lporder]').find(b=>!b.disabled&&b.textContent===v);if(!b)throw Error(at+' missing '+v);b.click()}
 if(x.type==='match')x.pairs.forEach((p,i)=>{tap('lpleft',i);tap('lpright',i)});
 if(x.type==='custom'){const box=$('#lpc');
  if(box.querySelector('.lp-frame'))for(let i=0;i<10;i++)box.querySelector(`.lp-frame [data-i="${i}"]`).click();
  else if(box.querySelector('.lp-chart'))box.querySelectorAll('.lp-chart button').forEach(b=>b.click());
  else for(let h=0;h<12&&!box.querySelector('.fb.ok');h++){for(let m=0;m<4&&!box.querySelector('.fb.ok');m++)box.querySelector('[data-k=m]').click();if(!box.querySelector('.fb.ok'))box.querySelector('[data-k=h]').click()}}
 await wait();const next=$('[data-act=lpnext]');if(!next||next.disabled)throw Error(at+' cannot continue');next.click();await wait()}
return $('.stat')?$('.stat').textContent:'done'}"""


def login(page):
    page.go("kids", 500)
    page.fill("#kn", "Asha")
    page.click("form[data-form=kidname] button")
    for d in "1111":
        page.click(f'[data-act=pd][data-d="{d}"]')
    page.wait_for_timeout(500)


def test_every_lesson_is_well_formed(page):
    page.go("home")
    page.evaluate(LOAD)
    assert page.evaluate(CHECK) == []


def test_every_lesson_can_be_finished_with_full_marks(page):
    page.go("home"); page.evaluate(SEED, "1")
    page.go("teacher", 600); pin(page, "123456"); page.click("[data-act=po]")
    page.click("[data-act=ttab][data-t=lessons]"); page.wait_for_timeout(300)
    for no in page.evaluate("CT_LESSONS.map(l=>l.no)"):
        page.click(f'[data-act=lsnPreview][data-no="{no}"]')
        page.wait_for_selector("[data-act=lpnext]")
        result = page.evaluate(SOLVE, no)
        if result != "done":
            right, total = result.split(" of ")
            assert right == total, (no, result)
        page.click("[data-act=lsnClose]")
    assert page.errors == []


def test_preview_assign_and_complete(page):
    page.go("home"); page.evaluate(SEED, "2")
    page.go("teacher", 600); pin(page, "123456"); page.click("[data-act=po]")
    page.click("[data-act=ttab][data-t=lessons]"); page.wait_for_timeout(300)
    page.click('[data-act=chasg][data-k="I:101"]')
    page.click("form[data-form=chassign] summary"); page.check('input[name=ct][value="s:s1"]')
    page.click("form[data-form=chassign] button.go"); page.wait_for_timeout(300)
    assert "Counting, tens and ones" in page.locator("#app").inner_text()

    login(page)
    page.click("[data-act=lsnOpen]"); page.wait_for_selector("[data-act=lpnext]")
    page.evaluate(SOLVE, 101); page.wait_for_timeout(300)
    saved = page.evaluate("JSON.parse(localStorage.getItem('ct_data')).students.s1")
    assert saved["progress"]["il101"]["done"] and saved["stars"] == 5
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
