/* Sample lesson: shows the step types. Remove its line in catalog.js (and this file) when you no longer want it. */
CTLesson(1,{steps:[
  {type:'learn',title:'Make pairs',html:'<p>Put things into <b>pairs</b>. If nothing is left over, the number is <b>even</b>. If one is left alone, it is <b>odd</b>.</p><p class="wordbig">🍎🍎 🍎🍎 🍎</p><p>5 apples: one is left alone, so 5 is odd.</p>'},
  {type:'cards',title:'Tap each card to check',cards:[{front:'4',back:'Even: 2 pairs'},{front:'7',back:'Odd: 3 pairs and 1 left'},{front:'10',back:'Even: 5 pairs'}]},
  {type:'mcq',q:'Which number is odd?',options:['6','9','12'],answer:1,explain:'9 makes 4 pairs with 1 left over.'},
  {type:'sort',title:'Put each number in its box',groups:['Even','Odd'],items:[['2',0],['5',1],['8',0],['11',1]]},
  {type:'order',q:'Tap the even numbers from smallest to biggest',items:['2','4','6','8']},
  {type:'match',title:'Match the number to its pairs',pairs:[['6','3 pairs'],['8','4 pairs'],['10','5 pairs']]},
  {type:'type',q:'What is the next even number after 14?',answer:'16',explain:'Even numbers jump by 2.'}
]});
