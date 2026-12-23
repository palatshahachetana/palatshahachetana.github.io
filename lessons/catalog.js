/* Interactive lessons built in code. The lessons live in the files named here.
   A lesson's number is permanent: assignments and children's scores are saved against it. Never change or reuse one.
   How to add one: see lessons/README.md */
window.CT_LESSONS=[];
[
 ['maths.js','Maths',100,['Counting, tens and ones','Compare and skip count','Number bonds to 10','Adding within 20','Taking away and fact families','Two-digit adding and taking away','Equal groups and arrays','Sharing equally','2, 5 and 10 times tables','Halves and quarters','Money','Telling the time','Measuring','2D and 3D shapes','Patterns and graphs','Checkpoint 1: numbers and adding','Checkpoint 2: taking away and groups','Checkpoint 3: maths shop']],
 ['science.js','Science',200,['Living and non-living','Plants','Animals','Life cycles','Materials and fair tests','Float or sink','Push, pull and ramps','Weather and seasons','Day, night and shadows','Design, build and test','Checkpoint 1: living things','Checkpoint 2: life cycles and materials','Checkpoint 3: science showcase']],
 ['history.js','History',300,['My family: past and present','Daily life then and now','Special people and days','Transport then and now','Tools then and now','Calendar and seasons','Aboriginal and Torres Strait Islander cultures','Putting history in order']],
 ['hindi.js','Hindi',400,['Vowels अ आ इ ई','Vowels उ ऊ ए ऐ','Vowels ओ औ अं अः','Colours and vowel review','Letters क ख ग घ ङ','Letters च छ ज झ ञ','Letters ट ठ ड ढ ण','Letters त थ द ध न','Letters प फ ब भ म','Letters य र ल व','Letters श ष स ह','Family words','Matra ा','Matras ि ी','Matras ु ू','Matras े ै','Matras ो ौ','Dots ं ँ ः','Reading real words','Numbers and days','Simple sentences','About me','Reading a passage','Checkpoint 1: vowels and first letters','Checkpoint 2: alphabet and first matras','Checkpoint 3: reading']]
].forEach(([file,subject,base,titles])=>titles.forEach((title,i)=>CT_LESSONS.push({no:base+i+1,file,title,subject,grade:'1–2',lang:'en'})));
