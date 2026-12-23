/* Hindi from the first letter, Grades 1-2, from the Hindi learning kit. */
(()=>{
const {L,C,Q,S,O,M}=LSN;
const add=(n,steps)=>CTLesson(400+n,{steps});
const HI='hi-IN';
const intro=(title,html)=>L(title,`<div class="dev">${html}</div>`);
/* letters: [letter, sound, word, meaning, picture] */
const V={'अ':['a','अनार','pomegranate',''],'आ':['aa','आम','mango','🥭'],'इ':['i','इमली','tamarind',''],'ई':['ee','ईख','sugarcane',''],'उ':['u','उल्लू','owl','🦉'],'ऊ':['oo','ऊन','wool','🧶'],'ए':['e','एक','one','1️⃣'],'ऐ':['ai','ऐनक','spectacles','👓'],'ओ':['o','ओस','dew',''],'औ':['au','औरत','woman',''],'अं':['am','अंगूर','grapes','🍇']};
const K={'क':['ka','कमल','lotus','🪷'],'ख':['kha','खरगोश','rabbit','🐰'],'ग':['ga','गमला','flower pot','🪴'],'घ':['gha','घर','house','🏠'],'च':['cha','चम्मच','spoon','🥄'],'छ':['chha','छतरी','umbrella','☂️'],'ज':['ja','जहाज़','ship','🚢'],'झ':['jha','झंडा','flag','🚩'],'ट':['ṭa','टमाटर','tomato','🍅'],'ठ':['ṭha','ठेला','push cart','🛒'],'ड':['ḍa','डमरू','small drum','🥁'],'ढ':['ḍha','ढक्कन','lid',''],'त':['ta','तरबूज़','watermelon','🍉'],'थ':['tha','थैला','bag','👜'],'द':['da','दरवाज़ा','door','🚪'],'ध':['dha','धनुष','bow','🏹'],'न':['na','नल','tap','🚰'],'प':['pa','पतंग','kite','🪁'],'फ':['pha','फल','fruit','🍎'],'ब':['ba','बतख','duck','🦆'],'भ':['bha','भालू','bear','🐻'],'म':['ma','मछली','fish','🐟'],'य':['ya','याक','yak','🐂'],'र':['ra','रोटी','flatbread','🫓'],'ल':['la','लड्डू','sweet ball','🟠'],'व':['va','वन','forest','🌳'],'श':['sha','शेर','lion','🦁'],'स':['sa','सेब','apple','🍏'],'ह':['ha','हाथी','elephant','🐘']};
const ALL=Object.assign({},V,K);
const pic=l=>`${ALL[l][3]?ALL[l][3]+' ':''}${ALL[l][2]}`;
const startsWith=(l,others)=>Q(`Which letter does ${ALL[l][1]} (${ALL[l][2]}) start with?`,[l,...others]);
const wordFor=(l,others)=>Q(`Which word starts with ${l}?`,[ALL[l][1],...others.map(o=>ALL[o][1])]);
function letters(ls,title,tip,extra){
  return [intro(title,tip),
    C('Meet the letters',ls.map(l=>[l,`${ALL[l][0]} · ${ALL[l][1]} ${ALL[l][3]}`,`${l}, ${ALL[l][1]}`]),HI),
    M('Match the letter to its picture word',ls.map(l=>[l,ALL[l][1]])),
    M('What does the word mean?',ls.map(l=>[ALL[l][1],pic(l)])),
    startsWith(ls[0],[ls[1],ls[2]]),startsWith(ls[ls.length-1],[ls[0],ls[1]]),wordFor(ls[1],[ls[0],ls[2]]),wordFor(ls[2],[ls[3]||ls[0],ls[1]]),...(extra||[])]}

add(1,letters(['अ','आ','इ','ई'],'नमस्ते! Your first sounds','<p>Say <b>नमस्ते</b> (hello) and <b>धन्यवाद</b> (thank you).</p><p>Hindi letters hang from a top line called <b>शिरोरेखा</b>.</p>',[O('Tap the vowels in order',['अ','आ','इ','ई'])]));
add(2,letters(['उ','ऊ','ए','ऐ'],'Four more vowels','<p>उ is short. ऊ is long.</p>',[O('Tap in order',['उ','ऊ','ए','ऐ'])]));
add(3,[intro('The last vowels','<p><b>ओ औ</b> then <b>अं अः</b>. अं and अः are sounds said at the end.</p><p>ऋ (as in ऋषि) is one you will read later.</p>'),
  C('Meet the sounds',[['ओ','o · ओस (dew)','ओ, ओस'],['औ','au · औरत (woman)','औ, औरत'],['अं','am · अंगूर (grapes) 🍇','अं, अंगूर'],['अः','ah · said at the end of a word','अः']],HI),
  M('Match',[['ओ','ओस'],['औ','औरत'],['अं','अंगूर']]),startsWith('ओ',['औ','अ']),startsWith('औ',['ओ','आ']),
  O('Vowels in order (first part)',['अ','आ','इ','ई','उ','ऊ']),O('Vowels in order (second part)',['ए','ऐ','ओ','औ','अं','अः'])]);
add(4,[intro('Colours','<p>🔴 लाल &nbsp; 🔵 नीला &nbsp; 🟡 पीला &nbsp; 🟢 हरा &nbsp; ⚫ काला &nbsp; ⚪ सफ़ेद</p>'),
  C('Hear each colour',[['लाल','🔴 red'],['नीला','🔵 blue'],['पीला','🟡 yellow'],['हरा','🟢 green'],['काला','⚫ black'],['सफ़ेद','⚪ white']],HI),
  M('Match the colour',[['लाल','🔴'],['नीला','🔵'],['पीला','🟡'],['हरा','🟢'],['काला','⚫'],['सफ़ेद','⚪']]),
  Q('केला (banana) is usually...',['पीला','नीला','काला']),startsWith('आ',['अ','ए']),startsWith('उ',['ऊ','ओ']),wordFor('इ',['अ','ए'])]);
add(5,letters(['क','ख','ग','घ'],'The क family','<p><b>क ख ग घ ङ</b>. Hold your hand near your mouth: <b>ख</b> has a puff of air, क does not. ङ is a sound only.</p>',[O('Tap the family in order',['क','ख','ग','घ','ङ'])]));
add(6,letters(['च','छ','ज','झ'],'The च family','<p><b>च छ ज झ ञ</b>. ञ is a sound only.</p>',[O('Tap the family in order',['च','छ','ज','झ','ञ'])]));
add(7,letters(['ट','ठ','ड','ढ'],'The ट family','<p><b>ट ठ ड ढ ण</b>. Curl your tongue back for these sounds.</p>',[O('Tap the family in order',['ट','ठ','ड','ढ','ण'])]));
add(8,letters(['त','थ','द','ध','न'],'The त family','<p><b>त थ द ध न</b>. Your tongue touches your teeth.</p>',[S('Tongue curled back, or on the teeth?',['Curled back','On the teeth'],[['ट',0],['त',1],['ड',0],['द',1],['ठ',0],['थ',1]]),O('Tap the family in order',['त','थ','द','ध','न'])]));
add(9,letters(['प','फ','ब','भ','म'],'The प family','<p><b>प फ ब भ म</b>. These are made with your lips. A tissue moves for फ and भ.</p>',[O('Tap the family in order',['प','फ','ब','भ','म'])]));
add(10,letters(['य','र','ल','व'],'य र ल व','<p>Look closely: <b>ब</b> has a line across its middle. <b>व</b> does not.</p>',[S('ब or व?',['ब','व'],[['बतख',0],['वन',1],['बस',0],['वह',1]])]));
add(11,letters(['श','स','ह'],'श ष स ह','<p><b>श ष स ह</b>. ष is rare (षट्कोण, hexagon). <b>क्ष त्र ज्ञ</b> are joined letters.</p>',[M('Name the joined letters',[['क्ष','ksha'],['त्र','tra'],['ज्ञ','gya']]),O('Tap in order',['श','ष','स','ह'])]));
add(12,[intro('My family','<p>माँ 👩 &nbsp; पापा 👨 &nbsp; दादा 👴 &nbsp; दादी 👵 &nbsp; भाई 👦 &nbsp; बहन 👧</p>'),
  C('Hear the family words',[['माँ','mother'],['पापा','father'],['दादा','father’s father'],['दादी','father’s mother'],['भाई','brother'],['बहन','sister']],HI),
  M('Match',[['माँ','mother'],['पापा','father'],['दादी','father’s mother'],['भाई','brother'],['बहन','sister']]),
  Q('Which word starts with ब?',['बहन','भाई','माँ']),Q('Which word starts with प?',['पापा','दादा','भाई']),
  S('Vowel or consonant?',['स्वर (vowel)','व्यंजन (consonant)'],[['अ',0],['क',1],['ई',0],['म',1],['ओ',0],['प',1]])]);

/* matras: build words from parts */
const build=(word,parts,meaning)=>O(`Build the word for "${meaning}"`,parts,word);
function matra(n,title,tip,words,extra){add(n,[intro(title,tip),
  C('Read, then tap to hear',words.map(([w,m])=>[w,m,w]),HI),
  M('Match the word to its meaning',words.map(([w,m])=>[w,m])),
  ...words.slice(0,3).map(([w,m,p])=>build(w,p,m)),...extra])}
matra(13,'The आ matra ा','<p>क + ा = <b>का</b>. Also खा, गा, मा.</p>',[['काम','work',['का','म']],['नाम','name',['ना','म']],['ताला','lock',['ता','ला']],['माला','garland',['मा','ला']]],
  [Q('क + ा makes...',['का','कि','कु']),Q('Which word says "kaam"?',['काम','कम','कमा'])]);
matra(14,'The इ and ई matras ि ी','<p><b>ि</b> is written before the letter but said after it: कि. <b>ी</b> is long: की.</p>',[['दिन','day',['दि','न']],['किला','fort',['कि','ला']],['चीनी','sugar',['ची','नी']],['पीला','yellow',['पी','ला']]],
  [S('Short ि or long ी?',['ि (short)','ी (long)'],[['दिन',0],['चीनी',1],['किला',0],['पीला',1]])]);
matra(15,'The उ and ऊ matras ु ू','<p><b>ु</b> is a quick sound. <b>ू</b> is held longer.</p>',[['गुड़','jaggery',['गु','ड़']],['फूल','flower',['फू','ल']],['दूध','milk',['दू','ध']],['सूरज','sun',['सू','र','ज']],['सुबह','morning',['सु','ब','ह']]],
  [S('Short ु or long ू?',['ु (short)','ू (long)'],[['गुड़',0],['फूल',1],['सुबह',0],['दूध',1]])]);
matra(16,'The ए and ऐ matras े ै','<p><b>े</b> says "ay". <b>ै</b> says "ai".</p>',[['केला','banana',['के','ला']],['बेल','creeper',['बे','ल']],['बैल','bull',['बै','ल']],['मैना','myna bird',['मै','ना']]],
  [Q('Which one is the bull?',['बैल','बेल']),S('े or ै?',['े','ै'],[['केला',0],['बैल',1],['बेल',0],['मैना',1]])]);
matra(17,'The ओ and औ matras ो ौ','<p>Make a round mouth for <b>ो</b> and a wider one for <b>ौ</b>.</p>',[['मोर','peacock',['मो','र']],['ढोल','drum',['ढो','ल']],['कौआ','crow',['कौ','आ']],['चोर','thief',['चो','र']],['नौका','boat',['नौ','का']]],
  [S('ो or ौ?',['ो','ौ'],[['मोर',0],['कौआ',1],['ढोल',0],['नौका',1]])]);
matra(18,'Dots and visarga ं ँ ः','<p><b>ं</b> hums through the nose. <b>ँ</b> is softer. <b>ः</b> adds a breath.</p>',[['पतंग','kite',['प','तं','ग']],['हंस','swan',['हं','स']],['आँख','eye',['आँ','ख']],['माँ','mother',['म','ाँ']],['छः','six',['छ','ः']]],
  [Q('Which has the moon-dot ँ?',['आँख','हंस','पतंग'])]);
add(19,[intro('Word ladder','<p><b>नल → जल → फल</b>. Change one letter and you get a new word. The last अ sound is silent: कमल is "kamal".</p>'),
  C('Read, then tap to hear',[['नल','tap'],['जल','water'],['फल','fruit'],['कमल','lotus'],['महल','palace']],HI),
  M('Match',[['नल','🚰'],['जल','💧'],['फल','🍎'],['कमल','🪷'],['महल','🏰']]),
  build('कमल',['क','म','ल'],'lotus'),build('महल',['म','ह','ल'],'palace'),
  Q('Change the first letter of नल to ज. You get...',['जल','फल','नज']),Q('How do you say कमल?',['kamal','kamala','kamaal'])]);
const nums=['एक','दो','तीन','चार','पाँच','छह','सात','आठ','नौ','दस'];
add(20,[intro('Numbers and days','<p>एक दो तीन चार पाँच छह सात आठ नौ दस</p><p>सोमवार मंगलवार बुधवार गुरुवार शुक्रवार शनिवार रविवार</p>'),
  C('Hear the numbers',nums.map((w,i)=>[w,String(i+1)]),HI),
  O('Count from one to five',nums.slice(0,5)),O('Count from six to ten',nums.slice(5)),
  M('Match the number',[['तीन','3'],['सात','7'],['नौ','9'],['पाँच','5']]),
  O('Days from Monday to Sunday',['सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार','रविवार']),
  Q('Which day is रविवार?',['Sunday','Monday','Friday'])]);
add(21,[intro('Sentences','<p>यह आम है। 🥭<br>वह मोर है। 🦚<br>यह मेरा घर है। 🏠</p><p>A Hindi sentence ends with <b>।</b></p>'),
  C('Hear each sentence',[['यह आम है।','This is a mango.'],['वह मोर है।','That is a peacock.'],['यह मेरा घर है।','This is my house.']],HI),
  O('Make the sentence: This is a mango.',['यह','आम','है','।']),O('Make the sentence: That is a peacock.',['वह','मोर','है','।']),O('Make the sentence: This is my house.',['यह','मेरा','घर','है','।']),
  Q('What ends a Hindi sentence?',['।','?','ा'])]);
add(22,[intro('About me','<p>मेरा नाम ___ है।<br>मैं ___ साल का / की हूँ।<br>मुझे ___ पसंद है।</p><p>Say the three lines aloud with your own words. A boy says <b>का</b>, a girl says <b>की</b>.</p>'),
  C('Hear the sentence starts',[['मेरा नाम','my name'],['साल','years'],['मुझे … पसंद है','I like …','मुझे पसंद है']],HI),
  O('Make the sentence: I like mangoes.',['मुझे','आम','पसंद','है','।']),
  Q('Which line tells your age?',['मैं सात साल का हूँ।','मेरा नाम रवि है।','मुझे आम पसंद है।']),
  Q('A girl says...',['मैं सात साल की हूँ।','मैं सात साल का हूँ।']),
  M('Match',[['मेरा नाम','my name'],['पसंद','like'],['साल','years']])]);
add(23,[intro('My first passage','<p>मेरा नाम रिया है। मेरा एक घर है। घर में माँ और पापा हैं। मुझे आम पसंद है। मैं हिंदी पढ़ती हूँ।</p><p>Read it once with help, then on your own.</p>'),
  C('Hear it line by line',[['मेरा नाम रिया है।','My name is Riya.'],['मेरा एक घर है।','I have a house.'],['घर में माँ और पापा हैं।','Mum and Dad are at home.'],['मुझे आम पसंद है।','I like mangoes.'],['मैं हिंदी पढ़ती हूँ।','I study Hindi.']],HI),
  Q('What is the child’s name?',['रिया','आम','पापा']),Q('Who is in the house?',['माँ और पापा','दादा और दादी','भाई और बहन']),Q('What does Riya like?',['आम','केला','दूध']),
  O('Make the sentence: I have a house.',['मेरा','एक','घर','है','।'])]);
add(24,[S('Vowel or consonant?',['स्वर','व्यंजन'],[['आ',0],['ख',1],['ऊ',0],['झ',1],['ऐ',0],['ड',1]]),O('Vowels in order',['अ','आ','इ','ई','उ','ऊ']),startsWith('क',['ख','ग']),startsWith('घ',['ग','ध']),startsWith('ज',['च','झ']),startsWith('ट',['ठ','त']),startsWith('ई',['इ','ए']),wordFor('छ',['च','ख'])]);
add(25,[O('क family',['क','ख','ग','घ','ङ']),O('प family',['प','फ','ब','भ','म']),startsWith('ब',['व','भ']),startsWith('ध',['घ','द']),Q('Which says "ki" with a short sound?',['कि','की','का']),M('Match',[['काम','work'],['दिन','day'],['पीला','yellow'],['माला','garland']]),build('किला',['कि','ला'],'fort'),build('चीनी',['ची','नी'],'sugar')]);
add(26,[intro('Read this','<p>यह मेरा घर है। घर में एक मोर है। मोर नीला और हरा है। मुझे मोर पसंद है।</p>'),Q('What is in the house?',['मोर','शेर','हाथी']),Q('What colours is the peacock?',['नीला और हरा','लाल और पीला','काला और सफ़ेद']),build('फूल',['फू','ल'],'flower'),build('कौआ',['कौ','आ'],'crow'),O('Make the sentence: This is a flower.',['यह','फूल','है','।']),M('Match',[['दूध','milk'],['केला','banana'],['पतंग','kite'],['आँख','eye']])]);
})();
