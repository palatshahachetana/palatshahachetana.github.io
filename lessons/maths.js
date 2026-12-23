/* Maths, Grades 1-2 (NSW Stage 1), from the Maths learning kit. */
(()=>{
const {L,C,Q,T,S,O,M,X}=LSN;
const add=(n,steps)=>CTLesson(100+n,{steps});

/* a ten frame: tap boxes until there are 10 counters */
const tenFrame=start=>(box,done)=>{let n=start;const draw=()=>{box.innerHTML=`<p>There are <b>${start}</b> counters. Tap empty boxes until the frame holds 10.</p><div class="lp-frame">${[...Array(10).keys()].map(i=>`<button data-i="${i}" aria-label="Box ${i+1}" aria-pressed="${i<n}">${i<n?'●':''}</button>`).join('')}</div><p class="wordbig center">${start} + ${n-start} = ${n}</p>${n===10?`<div class="fb ok" role="status"><b>10!</b> ${start} and ${10-start} make 10.</div>`:''}`;
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(n<10&&+b.dataset.i>=n){n++;draw();if(n===10)done(true)}})};draw()};
/* a 100 chart: colour every number you say when counting by k */
const chart=(k,upTo)=>(box,done)=>{const on=new Set(),want=upTo/k;box.innerHTML=`<p>Count by ${k}s. Tap every number you say, up to ${upTo}.</p><div class="lp-chart">${[...Array(upTo).keys()].map(i=>`<button data-n="${i+1}" aria-pressed="false">${i+1}</button>`).join('')}</div><p class="center" role="status">0 of ${want}</p>`;
  const msg=box.querySelector('[role=status]');box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n%k){msg.textContent=`${n} is not in the count. Try again.`;return}on.add(n);b.setAttribute('aria-pressed','true');msg.textContent=on.size===want?'You found them all!':`${on.size} of ${want}`;if(on.size===want)done(true)})};
/* a clock: move the hands to the asked time */
const clock=(h,m,words)=>(box,done)=>{let H=12,Mi=0,ok=false;const at=(a,r)=>`x2="${100+Math.sin(a)*r}" y2="${100-Math.cos(a)*r}"`;
  const draw=()=>{const nums=[...Array(12).keys()].map(i=>{const a=(i+1)*Math.PI/6;return `<text x="${100+Math.sin(a)*74}" y="${106-Math.cos(a)*74}" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${i+1}</text>`}).join('');
    box.innerHTML=`<p>Make the clock show <b>${words}</b>.</p><svg class="lp-clock" viewBox="0 0 200 200" role="img" aria-label="Clock showing ${H}:${String(Mi).padStart(2,'0')}"><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="4"/>${nums}<line x1="100" y1="100" ${at((H%12+Mi/60)*Math.PI/6,45)} stroke="currentColor" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" ${at(Mi*Math.PI/30,66)} stroke="#C0412C" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="currentColor"/></svg>
    <div class="row" style="justify-content:center"><button class="btn" data-k="h">Hour +1</button><button class="btn" data-k="m">Minutes +15</button></div>${ok?'<div class="fb ok" role="status"><b>Correct!</b> The clock is right.</div>':''}`;
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(ok)return;if(b.dataset.k==='h')H=H%12+1;else Mi=(Mi+15)%60;ok=H===h&&Mi===m;draw();if(ok)done(true)})};draw()};

add(1,[
 L('Tens and ones','<p>10 ones make <b>1 ten</b>. The number <b>47</b> is 4 tens and 7 ones: 40 + 7.</p><p class="wordbig center">🟦🟦🟦🟦 🔹🔹🔹🔹🔹🔹🔹</p>'),
 T('What number comes after 29?',30,'After 29 comes 30, a new ten.'),
 T('What number comes before 50?',49),
 Q('How many tens are in 63?',['6','3','63'],'63 is 6 tens and 3 ones.'),
 T('2 tens and 3 ones make which number?',23),
 M('Match the number to its tens and ones',[['14','1 ten 4 ones'],['41','4 tens 1 one'],['27','2 tens 7 ones'],['72','7 tens 2 ones']]),
 T('Year 2 challenge: 3 hundreds, 4 tens and 7 ones make?',347)]);
add(2,[
 L('More, fewer, equal','<p><b>More than</b> means a bigger amount. <b>Fewer than</b> means a smaller amount.</p><p class="wordbig center">🍎🍎🍎🍎 &gt; 🍎🍎</p>'),
 Q('Which number is greater?',['52','25'],'5 tens is more than 2 tens.'),
 T('8 is how many more than 5?',3,'Count on from 5: 6, 7, 8.'),
 O('Tap from smallest to greatest',['9','19','27','72','90']),
 X('Count by 2s',chart(2,30)),
 X('Count by 5s',chart(5,50)),
 Q('What comes next? 10, 20, 30, ...',['40','31','50'],'Counting by 10s adds one ten each time.')]);
add(3,[
 L('Parts and a whole','<p>Two <b>parts</b> join to make a <b>whole</b>. Pairs that make 10 are number bonds: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.</p>'),
 X('Fill the ten frame',tenFrame(7)),
 X('Fill it again',tenFrame(4)),
 M('Find the partner that makes 10',[['1','9'],['2','8'],['3','7'],['4','6']]),
 T('6 + ? = 10',4),
 T('? + 10 = 10',0,'Nothing more is needed.'),
 Q('Which pair makes 10?',['8 and 2','7 and 4','6 and 3'])]);
add(4,[
 L('Make ten','<p>For <b>8 + 5</b>, take 2 from the 5 to fill the ten: 8 + 2 + 3 = <b>13</b>.</p><p><b>Doubles:</b> 6 + 6 = 12. <b>Near doubles:</b> 6 + 7 is double 6 and 1 more = 13.</p>'),
 X('Make ten first',tenFrame(8)),
 T('8 + 5 = ?',13),
 T('Double 7 = ?',14),
 Q('6 + 7 is the same as...',['double 6 and 1 more','double 7 and 1 more','double 6 and 1 less']),
 T('9 cars are parked. 6 more arrive. How many cars altogether?',15,'"Altogether" means add: 9 + 6.'),
 T('7 + 3 + 5 = ?',15,'7 and 3 make 10, then 5 more.')]);
add(5,[
 L('Take away and difference','<p><b>15 − 6</b>: start at 15 and jump back 6.</p><p>A <b>fact family</b> uses three numbers: 7 + 8 = 15, 8 + 7 = 15, 15 − 7 = 8, 15 − 8 = 7.</p>'),
 T('15 − 6 = ?',9),
 T('How far is it from 9 to 12?',3),
 T('8 + ? = 15',7,'Think addition to solve 15 − 8.'),
 S('Which family does each sum belong to?',['4, 5, 9','6, 8, 14'],[['4 + 5 = 9',0],['14 − 6 = 8',1],['9 − 4 = 5',0],['8 + 6 = 14',1],['9 − 5 = 4',0],['14 − 8 = 6',1]]),
 T('9 + ? = 17',8),
 T('You have 12 grapes and eat 5. How many are left?',7)]);
add(6,[
 L('Split into tens and ones','<p><b>34 + 25</b>: 30 + 20 = 50 and 4 + 5 = 9, so <b>59</b>.</p><p><b>48 − 23</b>: 40 − 20 = 20 and 8 − 3 = 5, so <b>25</b>.</p>'),
 T('34 + 25 = ?',59),
 T('48 − 23 = ?',25),
 T('52 + 16 = ?',68),
 T('76 − 40 = ?',36),
 Q('There are 25 birds. 12 fly away. What do you do?',['Subtract: 25 − 12','Add: 25 + 12'],'Some leave, so there are fewer.'),
 T('Year 2 challenge: 38 + 27 = ?',65,'8 + 7 = 15, so there is one more ten.')]);
add(7,[
 L('Equal groups and arrays','<p>3 plates with 4 biscuits each: 4 + 4 + 4 = 12.</p><p>An <b>array</b> has rows and columns:</p><p class="wordbig center">🔵🔵🔵🔵<br>🔵🔵🔵🔵<br>🔵🔵🔵🔵</p>'),
 T('4 + 4 + 4 = ?',12),
 Q('5 bags have 2 sweets each. How many sweets?',['10','7','52']),
 Q('How many rows are in this array? 🟩🟩 / 🟩🟩 / 🟩🟩',['3','2','6']),
 T('3 rows of 4 buttons. How many buttons?',12),
 Q('3 × 4 gives the same answer as...',['4 × 3','3 + 4','4 + 4'],'Turn the array and the total stays the same.')]);
add(8,[
 L('Share equally','<p><b>Equal</b> means everyone gets the same. 12 counters shared between 3 friends gives 4 each.</p><p class="wordbig center">🙂 🔵🔵🔵🔵<br>🙂 🔵🔵🔵🔵<br>🙂 🔵🔵🔵🔵</p>'),
 T('Share 12 counters between 3 friends. How many each?',4),
 T('Put 12 counters into groups of 4. How many groups?',3),
 T('Share 10 mangoes between 2 baskets. How many in each?',5),
 Q('Which sharing is equal?',['3 and 3 and 3','4 and 3 and 2','5 and 2 and 2']),
 Q('7 biscuits are shared between 2 children. What happens?',['3 each and 1 left over','4 each','2 each and none left']),
 T('Year 2 challenge: 20 ÷ 5 = ?',4)]);
add(9,[
 L('Groups of 2, 5 and 10','<p>2s: 2, 4, 6, 8, 10. &nbsp;5s: 5, 10, 15, 20, 25. &nbsp;10s: 10, 20, 30, 40, 50.</p><p>Numbers in the 5 table end in <b>0 or 5</b>.</p>'),
 C('Say the answer, then tap to check',[['2 × 3','6'],['2 × 7','14'],['5 × 4','20'],['5 × 6','30'],['10 × 3','30'],['10 × 8','80']]),
 T('2 × 8 = ?',16),T('5 × 5 = ?',25),T('10 × 6 = ?',60),
 S('Which numbers are in the 5 times table?',['In the 5 table','Not in it'],[['15',0],['12',1],['40',0],['21',1],['35',0],['18',1]]),
 T('Half of 16 = ?',8,'Halving undoes doubling: 8 + 8 = 16.')]);
add(10,[
 L('Halves and quarters','<p>A <b>half</b> is 1 of 2 <b>equal</b> parts. A <b>quarter</b> is 1 of 4 <b>equal</b> parts.</p><p>Half of 10 is 5. A quarter of 12 is 3.</p>'),
 Q('A roti is cut into 2 parts, one big and one small. Are these halves?',['No, the parts are not equal','Yes, there are 2 parts']),
 T('Half of 10 = ?',5),T('A quarter of 8 = ?',2),
 M('Match',[['2 equal parts','halves'],['4 equal parts','quarters'],['1 complete thing','whole']]),
 Q('Which piece of the same pizza is bigger?',['One half','One quarter']),
 T('A quarter of 12 = ?',3)]);
add(11,[
 L('Coins and notes','<p><b>Australia:</b> 5c, 10c, 20c, 50c, $1, $2 coins. Notes start at $5.</p><p><b>India:</b> ₹1, ₹2, ₹5, ₹10 coins. Notes include ₹10, ₹20, ₹50, ₹100.</p>'),
 S('Which country uses it?',['Australia','India'],[['20c',0],['₹5',1],['$2',0],['₹100',1],['50c',0],['₹2',1]]),
 T('₹10 + ₹5 + ₹5 = how many rupees?',20),
 Q('Which also makes 20c?',['10c and 10c','10c and 5c','50c']),
 T('A toy costs ₹12. You pay ₹20. How much change?',8),
 T('A pencil costs $3 and a book costs $6. Total dollars?',9),
 Q('Which buys more in Australia?',['$2','50c'])]);
add(12,[
 L('Reading a clock','<p>The <b>short</b> hand shows the hour. The <b>long</b> hand shows minutes.</p><p><b>o’clock:</b> long hand on 12. <b>Half past:</b> on 6. <b>Quarter past:</b> on 3. <b>Quarter to:</b> on 9.</p>'),
 X('Show this time',clock(3,0,'3 o’clock')),
 X('Now this one',clock(7,30,'half past 7')),
 X('And this one',clock(4,15,'quarter past 4')),
 Q('The long hand points to 9. It is...',['quarter to','quarter past','half past']),
 T('How many days are in a week?',7),T('How many months are in a year?',12),
 O('Tap the days in order',['Monday','Tuesday','Wednesday','Thursday','Friday'])]);
add(13,[
 L('Length, mass and capacity','<p><b>Length:</b> centimetres (cm) and metres (m). <b>Mass:</b> grams (g) and kilograms (kg). <b>Capacity:</b> millilitres (mL) and litres (L).</p>'),
 S('What does each unit measure?',['Length','Mass','Capacity'],[['centimetre',0],['kilogram',1],['litre',2],['metre',0],['gram',1],['millilitre',2]]),
 Q('Which is heavier?',['A school bag','A feather']),
 Q('Which holds more?',['A bucket','A spoon']),
 Q('What would you measure a pencil in?',['centimetres','litres','kilograms']),
 O('Tap from shortest to longest',['eraser','pencil','cricket bat','bus'])]);
add(14,[
 L('Flat and solid shapes','<p><b>2D</b> shapes are flat. <b>3D</b> shapes are solid and you can hold them.</p>'),
 S('Is it flat or solid?',['2D (flat)','3D (solid)'],[['circle',0],['cube',1],['triangle',0],['sphere',1],['square',0],['cylinder',1]]),
 M('Match the shape to its sides',[['triangle','3 sides'],['square','4 equal sides'],['pentagon','5 sides'],['hexagon','6 sides'],['octagon','8 sides']]),
 T('How many corners does a rectangle have?',4),
 T('How many faces does a cube have?',6),
 Q('Which shape can roll and has no edges?',['sphere','cube','square pyramid']),
 M('Match the object to its shape',[['ball','sphere'],['dice','cube'],['tin can','cylinder'],['party hat','cone']])]);
add(15,[
 L('Patterns, tallies and graphs','<p>A <b>pattern</b> repeats. A <b>tally</b> counts in fives: <b>||||</b> with a line across is 5.</p><p>Favourite fruit:<br>Mango 🥭🥭🥭🥭🥭<br>Apple 🍎🍎🍎<br>Banana 🍌🍌</p>'),
 Q('What comes next? 🔴🔵🔴🔵...',['🔴','🔵','🟢']),
 Q('What comes next? 2, 4, 6, 8, ...',['10','9','12']),
 Q('In the fruit graph above, which is liked most?',['Mango','Apple','Banana']),
 T('How many more people chose mango than banana?',3),
 T('How many people voted altogether?',10)]);
add(16,[T('What comes after 69?',70),T('How many tens in 85?',8),O('Smallest to greatest',['16','36','54','61','80']),T('9 + 7 = ?',16),T('8 + 6 = ?',14),T('? + 3 = 10',7),Q('Which is greater?',['76','67']),T('Double 9 = ?',18)]);
add(17,[T('17 − 9 = ?',8),T('45 + 32 = ?',77),T('67 − 25 = ?',42),Q('Which belongs to the family 6, 7, 13?',['13 − 7 = 6','13 + 7 = 6','7 − 6 = 13']),T('3 groups of 4 = ?',12),Q('Which array shows 12?',['3 rows of 4','3 rows of 3','2 rows of 5']),T('Share 12 between 2. How many each?',6),T('12 in groups of 3. How many groups?',4)]);
add(18,[L('Welcome to the maths shop','<p>Price list: 🍎 apple ₹5 &nbsp; 🍌 banana ₹3 &nbsp; ✏️ pencil ₹10</p><p>The shop opens at 9 o’clock.</p>'),
 T('An apple and a pencil cost how many rupees?',15),T('You pay ₹10 for an apple. How much change?',5),T('2 apples and 1 banana cost?',13),X('Show the opening time',clock(9,0,'9 o’clock')),T('5 × 4 = ?',20),Q('A quarter of a chocolate with 8 squares is...',['2 squares','4 squares','8 squares']),T('46 + 23 = ?',69),T('50 − 20 = ?',30)]);
})();
