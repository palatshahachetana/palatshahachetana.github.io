/* History, Grades 1-2 (NSW Stage 1), from the Science and history kit. */
(()=>{
const {L,C,Q,T,S,O,M}=LSN;
const add=(n,steps)=>CTLesson(300+n,{steps});
add(1,[
 L('Past and present','<p>The <b>past</b> is what has already happened. The <b>present</b> is now. A <b>family tree</b> shows who is in a family. A <b>timeline</b> puts events in order.</p>'),
 S('Past or present?',['Past','Present'],[['the day you were born',0],['reading this lesson',1],['last week',0],['today',1]]),
 Q('A family tree shows...',['who is in a family','the weather','a map']),
 O('Tap in order of your life',['I was born','I learned to walk','I started school','I am doing this lesson']),
 M('Family words',[['grandmother','your parent’s mother'],['grandfather','your parent’s father'],['cousin','your aunt or uncle’s child']]),
 Q('Who can tell you about life long ago?',['a grandparent','a baby','a toy'])]);
add(2,[
 L('Then and now','<p>Some things <b>change</b> over time, like lights and phones. Some stay the <b>same</b>, like families caring for each other.</p>'),
 S('Then or now?',['Long ago','Now'],[['oil lantern',0],['electric bulb',1],['letter by post only',0],['video call',1],['hand pump',0],['tablet',1]]),
 M('Match then to now',[['lantern','electric light'],['hand pump','tap'],['slate','tablet']]),
 Q('What has stayed the same?',['Families celebrate together','Everyone uses lanterns','Nobody has a phone']),
 Q('"Long ago" means...',['then','now','tomorrow'])]);
add(3,[
 L('Who and what we remember','<p>A <b>significant</b> person or day is important and worth remembering. We remember <b>Mahatma Gandhi</b> and <b>Dr A. P. J. Abdul Kalam</b>. We mark <b>Republic Day</b>, <b>Independence Day</b> and <b>Diwali</b>.</p>'),
 Q('A significant person is someone who is...',['important to remember','very tall','loud']),
 Q('Why do we celebrate Independence Day?',['to remember India’s freedom','to give gifts','to end school']),
 M('Match the day',[['15 August','Independence Day'],['26 January','Republic Day'],['2 October','Gandhi Jayanti']]),
 Q('Which festival is known for lamps?',['Diwali','Holi','Republic Day']),
 Q('Dr Abdul Kalam is remembered as a...',['scientist and President of India','famous cricketer','film actor'])]);
add(4,[
 L('How people travelled','<p>Long ago people walked or used a <b>bullock cart</b>. Later came <b>trains</b>, <b>cars</b> and <b>planes</b>. Indian cities now have <b>metro</b> trains too. Each <b>invention</b> made travel easier or faster.</p>'),
 O('In India, which came first? Tap from oldest to newest',['bullock cart','train','car','plane','metro']),
 Q('Which is the oldest way to travel?',['bullock cart','car','plane']),
 S('Slower or faster?',['Slower','Faster'],[['bullock cart',0],['plane',1],['walking',0],['express train',1]]),
 Q('Why were trains a big change?',['They carried many people far and fast','They could fly','They needed no track']),
 M('Where does it travel?',[['plane','in the air'],['boat','on water'],['train','on rails']])]);
add(5,[
 L('Tools of the past','<p><b>Technology</b> means tools and machines people make to solve problems. An <b>invention</b> is something made for the first time.</p>'),
 M('Old tool and new tool',[['hand pump','tap'],['pigeon or post','phone message'],['lantern','electric bulb'],['chulha','gas stove']]),
 Q('What problem did the electric bulb solve?',['seeing in the dark','carrying water','sending news']),
 Q('A pigeon carrying a letter was replaced by...',['a phone','a bicycle','a book']),
 O('Ways to send news: oldest to newest',['messenger on foot','letter by post','telephone','video call']),
 Q('To communicate means to...',['share news or ideas','cook food','travel fast'])]);
add(6,[
 L('A year','<p>A year has <b>12 months</b>. Many places in India talk of <b>summer</b>, <b>monsoon</b> and <b>winter</b>. Australia has <b>summer, autumn, winter and spring</b>.</p>'),
 T('How many months are in a year?',12),
 O('Tap the months in order',['January','February','March','April','May','June']),
 Q('In Australia, December is in...',['summer','winter','autumn'],'Australia is in the southern half of the world.'),
 Q('In Pune, December is in...',['winter','monsoon','summer']),
 S('What do we wear?',['Summer','Winter'],[['cotton shirt',0],['sweater',1],['sun hat',0],['woollen cap',1]])]);
add(7,[
 L('The oldest living cultures','<p><b>Aboriginal and Torres Strait Islander peoples</b> have some of the oldest living cultures in the world. They live in Australia today.</p><p>Many Aboriginal people use the word <b>Country</b> for the land, waters and sky they belong to and care for.</p>'),
 L('Stories, art and Elders','<p><b>Elders</b> are respected people who share knowledge. <b>Stories</b> and <b>art</b> pass on knowledge and connect people to place. There are many different peoples, each with their own languages and traditions.</p>'),
 Q('"Country" means...',['land, waters and sky people belong to and care for','only a map','a city']),
 Q('Elders are...',['respected people who share knowledge','young children','tools']),
 Q('Why do people pass on stories?',['to share knowledge and care for place','to fill time only','to sell things']),
 S('Is it respectful?',['Respectful','Not respectful'],[['listening carefully to a story',0],['making fun of a symbol',1],['asking before using someone’s art',0],['leaving rubbish on the land',1]]),
 Q('Are Aboriginal and Torres Strait Islander cultures still living today?',['Yes','No'])]);
add(8,[
 L('Timelines','<p>A <b>timeline</b> puts events in order: <b>earlier</b> first, <b>later</b> after. <b>Oldest</b> to <b>newest</b>.</p>'),
 O('Tap from long ago to now',['Long ago','Grandparents’ childhood','Parents’ childhood','Now']),
 O('Ways of lighting a room, oldest first',['fire','oil lamp','electric bulb','LED light']),
 M('Words about time',[['past','already happened'],['present','happening now'],['future','not yet happened']]),
 Q('A timeline puts events in...',['order','colour','size']),
 Q('Something your family has done for a very long time is a...',['tradition','machine','map'])]);
})();
