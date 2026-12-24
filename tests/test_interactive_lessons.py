"""Interactive lessons (lessons/) and the Grades 1-3 Kids' zone. Every lesson is played to the end."""
from test_console6 import pin

LOAD = """async()=>{await loadScript('lessons/stories.js');for(const l of CT_LESSONS)await loadScript('lessons/'+l.file)}"""
CHECK = """()=>{const bad=[],nos=CT_LESSONS.map(l=>l.no);if(new Set(nos).size!==nos.length)bad.push('repeated no');
for(const k of Object.keys(CT_LESSON_DATA))if(!nos.includes(+k))bad.push(k+' missing from catalog');
for(const l of CT_LESSONS){const d=CT_LESSON_DATA[l.no];if(!d||!d.steps.length){bad.push(l.no+' empty');continue}
const e=CT_EXTRA[l.no];if(!e||!e.story.length){bad.push(l.no+' has no story');continue}
[...e.story,...(e.warm||[]),...d.steps,...(e.more||[])].forEach((x,i)=>{const at=l.no+' step '+(i+1),uniq=a=>new Set(a).size===a.length,ok={learn:()=>x.html,cards:()=>x.cards.length&&x.cards.every(c=>c.front&&c.back),mcq:()=>x.options.length>1&&uniq(x.options),
type:()=>x.answer!=='',sort:()=>x.items.every(t=>x.groups[t[1]]),order:()=>x.items.length>1,match:()=>uniq(x.pairs.map(p=>p[0]))&&uniq(x.pairs.map(p=>p[1])),custom:()=>typeof x.mount==='function',tell:()=>x.pic&&x.text,count:()=>x.n>0,pop:()=>x.items.some(t=>t[1])&&x.items.some(t=>!t[1])&&uniq(x.items.map(t=>t[0])),
memory:()=>uniq(x.pairs.flat())&&x.pairs.every(p=>p.length===2),trace:()=>x.chars.length>0};
if(!ok[x.type]||!ok[x.type]())bad.push(at)})}return bad}"""

SEED = """g=>localStorage.setItem('ct_data',JSON.stringify({tpin:'123456',students:{s1:{id:'s1',name:'Asha',grade:g,pin:'1111',status:'active'}}}))"""

# plays each screen the way a child who knows the answers would, using only taps and a finger on the canvas
SOLVE = """async(no)=>{const wait=(ms=0)=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector('#lsn '+s),all=s=>[...document.querySelectorAll('#lsn '+s)];
const tap=(a,i)=>{const b=$(`[data-act=${a}][data-i="${i}"]`);if(!b||b.disabled)throw Error('no button '+a+' '+i);b.click()};
await wait();const steps=lpSteps();
for(let k=0;k<steps.length;k++){const x=steps[k],at=no+' screen '+(k+1);
 if(x.type==='cards')x.cards.forEach((c,i)=>tap('lpflip',i));
 if(x.type==='mcq')tap('lpmcq',x.answer);
 if(x.type==='type'){for(const d of x.answer)tap('lpkey',d);tap('lpkey','ok')}
 if(x.type==='sort')for(let n=0;n<x.items.length;n++){const t=$('.wordbig').textContent;tap('lpsort',x.items.find(i=>i[0]===t)[1])}
 if(x.type==='order')for(const v of x.items){const b=all('[data-act=lporder]').find(b=>!b.disabled&&b.textContent===v);if(!b)throw Error(at+' missing '+v);b.click()}
 if(x.type==='match')x.pairs.forEach((p,i)=>{tap('lpleft',i);tap('lpright',i)});
 if(x.type==='count')for(let i=0;i<x.n;i++)tap('lpcount',i);
 if(x.type==='pop')x.items.forEach((t,i)=>{if(t[1])tap('lppop',i)});
 if(x.type==='memory'){const deck=lpState().deck;x.pairs.forEach((p,n)=>deck.forEach((c,i)=>{if(c[0]===n)tap('lpmem',i)}))}
 if(x.type==='trace')for(let c=0;c<x.chars.length;c++){await wait(80);const cv=$('#lpcv'),r=cv.getBoundingClientRect(),ev=(t,px,py)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:1,clientX:r.left+px*r.width/300,clientY:r.top+py*r.height/300}));
  ev('pointerdown',5,5);for(let y=5;y<300;y+=14){ev('pointermove',5,y);ev('pointermove',295,y)}ev('pointerup',295,295)}
 if(x.type==='custom'){const box=$('#lpc');
  if(box.querySelector('.lp-frame'))for(let i=0;i<10;i++)box.querySelector(`.lp-frame [data-i="${i}"]`).click();
  else if(box.querySelector('.lp-chart'))box.querySelectorAll('.lp-chart button').forEach(b=>b.click());
  else for(let h=0;h<12&&!box.querySelector('.fb.ok');h++){for(let m=0;m<4&&!box.querySelector('.fb.ok');m++)box.querySelector('[data-k=m]').click();if(!box.querySelector('.fb.ok'))box.querySelector('[data-k=h]').click()}}
 await wait();const next=$('[data-act=lpnext]');if(!next||next.disabled)throw Error(at+' '+x.type+' cannot continue');next.click();await wait()}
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
        for route in ["world", "pune", "boss"]:
            page.go(route, 900)
            assert ("for Grades 1 to 3" in page.locator("#app").inner_text()) != allowed, route
        page.reload(); page.wait_for_timeout(900)  # a saved sign-in is still checked
        assert ("for Grades 1 to 3" in page.locator("#app").inner_text()) != allowed
    assert page.errors == []


def test_every_chapter_has_an_assign_button_and_wrong_answers_can_be_retried(page):
    page.go("home"); page.evaluate(SEED, "1")
    page.go("teacher", 600); pin(page, "123456"); page.click("[data-act=po]")
    page.click("[data-act=ttab][data-t=lessons]"); page.click("[data-act=chsub][data-s=create]"); page.click("[data-act=lmblank]")
    page.fill("[data-lm=title]", "My draft"); page.click('[data-act=lmsave][data-s=draft]'); page.wait_for_timeout(400)
    page.click("[data-act=chsub][data-s=library]"); page.wait_for_timeout(300)
    rows = page.locator("#chlist .chrow")
    assert rows.count() > 100
    assert page.locator("#chlist .chrow:has([data-act=chasg]), #chlist .chrow:has([data-act=chpub])").count() == rows.count()
    page.click('[data-act=lsnPreview][data-no="101"]'); page.wait_for_selector("[data-act=lpnext]")
    for _ in range(40):
        if page.locator("[data-act=lpmcq]").count():
            break
        page.click("[data-act=lpnext]")
    wrong = page.evaluate("[0,1,2].find(i=>i!==lpStep().answer)")
    page.click(f'[data-act=lpmcq][data-i="{wrong}"]')
    assert "Try again" in page.locator("#lsn").inner_text()
    page.click(f'[data-act=lpmcq][data-i="{page.evaluate("lpStep().answer")}"]')
    assert "Yes!" in page.locator("#lsn").inner_text()
    assert page.errors == []


def test_one_log_in_with_student_and_parent_doors(page):
    page.go("home")
    nav = page.locator(".top nav")
    assert nav.locator('a[href="#login"]').count() == 1
    assert nav.locator('a[href="#world"], a[href="#kids"]').count() == 0
    nav.locator('a[href="#login"]').click(); page.wait_for_timeout(300)
    assert page.locator('.who-card[href="#kids"]').count() == 1
    page.locator('.who-card[href="#parent"]').click(); page.wait_for_timeout(300)
    assert page.locator("form[data-form=pvlogin]").count() == 1
    page.go("learn")
    text = page.locator("#app").inner_text()
    assert "Little ones" in text and "Older students" in text
    assert page.locator('#app a[href="#world"]').count() == 1
    assert page.errors == []


def test_reload_in_marathi_keeps_language_buttons_working(page):
    page.go("home"); page.evaluate("localStorage.setItem('ct_lang',JSON.stringify('mr'))")
    page.go("login"); page.reload(); page.wait_for_timeout(600)
    page.click('[data-act=lang][data-l=en]'); page.wait_for_timeout(300)
    assert page.locator("#app h1").inner_text() == "Log in"
    assert page.errors == []
