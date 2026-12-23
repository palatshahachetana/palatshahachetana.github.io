/* Science and technology, Grades 1-2 (NSW Stage 1), from the Science and history kit. */
(()=>{
const {L,C,Q,T,S,O,M}=LSN;
const add=(n,steps)=>CTLesson(200+n,{steps});
add(1,[
 L('Is it alive?','<p>Living things <b>move or grow</b>, need <b>food, water and air</b>, and can have <b>young</b>.</p><p>A dry leaf was <b>once living</b>. A stone was <b>never living</b>.</p>'),
 S('Living or not living?',['Living','Not living'],[['dog',0],['stone',1],['tree',0],['spoon',1],['bird',0],['toy car',1],['flower',0],['cloud',1]]),
 Q('Which was once living?',['A dry leaf','A stone','A glass']),
 Q('What do all living things need?',['Food and water','A phone','A toy']),
 M('Words to know',[['habitat','the place where something lives'],['shelter','a safe place to stay'],['grow','get bigger']]),
 Q('What happens to a plant left in a dark cupboard?',['It turns pale and weak','It grows stronger','Nothing changes'],'Plants need light to stay healthy.'),
 Q('Why is a seed alive but a pebble is not?',['A seed can grow into a plant','A seed is small','A pebble is grey'])]);
add(2,[
 L('Parts of a plant','<p><b>Roots</b> take in water and hold the plant. The <b>stem</b> holds it up. <b>Leaves</b> make food. <b>Flowers</b> make fruit and <b>seeds</b>.</p><p class="wordbig center">🌱 🌿 🌻</p>'),
 M('Match the part to its job',[['root','takes in water'],['stem','holds the plant up'],['leaf','makes food'],['seed','grows a new plant']]),
 Q('Which part of a seed comes out first?',['the root','the flower','the leaf']),
 Q('What does a seed need to start growing?',['water and warmth','ice','sand only']),
 Q('When a seed starts to grow, we say it...',['germinates','floats','melts']),
 O('Tap in order, from the start',['Seed','Root grows','Shoot and leaves','Flower','Fruit with seeds'])]);
add(3,[
 L('Animal groups','<p><b>Mammals</b> have fur or hair and feed milk to their young. <b>Birds</b> have feathers. <b>Reptiles</b> have dry scales. <b>Fish</b> live in water. <b>Insects</b> have six legs.</p>'),
 S('Sort the animals',['Mammal','Bird','Insect'],[['🐶 dog',0],['🦜 parrot',1],['🐜 ant',2],['🐘 elephant',0],['🦚 peacock',1],['🐝 bee',2]]),
 M('Match the group to its clue',[['mammal','feeds milk to young'],['bird','has feathers'],['reptile','dry scales'],['fish','lives in water']]),
 T('How many legs does an insect have?',6),
 Q('Which animal is a reptile?',['lizard','frog','duck']),
 Q('How does a fish move?',['It swims','It flies','It hops'])]);
add(4,[
 L('How living things change','<p>Living things start small and grow. The stages go round in a <b>life cycle</b>.</p><p class="wordbig center">🥚 → 🐛 → 🛌 → 🦋</p>'),
 O('Butterfly: tap in order',['Egg','Caterpillar','Pupa','Butterfly']),
 O('Frog: tap in order',['Eggs','Tadpole','Tadpole with legs','Froglet','Adult frog']),
 O('Chicken: tap in order',['Egg','Chick','Young hen','Adult hen']),
 Q('A young butterfly is called a...',['caterpillar','tadpole','chick'],'It is also called a larva.'),
 Q('Inside which stage does a caterpillar turn into a butterfly?',['pupa','egg','flower']),
 Q('What do all these life cycles share?',['They start small and grow','They all swim','They all have feathers'])]);
add(5,[
 L('What things are made from','<p>A <b>material</b> is what an object is made from: wood, metal, plastic, glass, fabric or paper.</p><p>A <b>property</b> says what it is like: hard or soft, bendy or stiff, rough or smooth, waterproof or not.</p>'),
 S('Sort by material',['Wood','Metal','Glass','Fabric'],[['table',0],['key',1],['window',2],['shirt',3],['pencil',0],['pan',1],['mirror',2],['towel',3]]),
 Q('Which material can you usually see through?',['glass','wood','metal']),
 Q('Which is best for a rain jacket?',['waterproof plastic','paper','cotton wool'],'It must keep water out.'),
 L('Fair tests','<p><b>Predict</b> first, then <b>test</b>. In a fair test, change <b>one thing</b> and keep the rest the same.</p>'),
 Q('In a fair test we change...',['one thing','everything','nothing']),
 Q('To test which soaks up most water, what stays the same?',['the amount of water','nothing','the material']),
 M('Words to know',[['predict','say what you think will happen'],['absorb','soak up'],['result','what happened']])]);
add(6,[
 L('Float or sink','<p>To <b>float</b> is to stay on top of water. To <b>sink</b> is to go to the bottom. <b>Shape</b> matters too: a clay boat can float, a clay ball sinks.</p>'),
 S('Predict: float or sink?',['Floats','Sinks'],[['cork',0],['coin',1],['wooden spoon',0],['key',1],['plastic lid',0],['stone',1],['dry leaf',0],['marble',1]]),
 Q('Which floats?',['an apple','a steel spoon','a marble']),
 Q('How can you make sinking clay float?',['Shape it like a boat','Roll it into a ball','Make it wet']),
 Q('Why does the clay boat float?',['Its wide shape pushes aside more water','It is a new material','It became smaller'])]);
add(7,[
 L('Forces','<p>A <b>push</b> moves something away from you. A <b>pull</b> brings it towards you. <b>Friction</b> is a rubbing that slows things down.</p>'),
 S('Push or pull?',['Push','Pull'],[['kicking a ball',0],['pulling a wagon',1],['closing a drawer',0],['pulling a rope',1],['pushing a swing',0],['dragging a chair towards you',1]]),
 Q('What slows a ball rolling on carpet?',['friction','light','a shadow']),
 Q('Where will a ball usually roll farther?',['on a smooth tile floor','on thick carpet']),
 Q('A bigger push makes a toy car...',['move faster','stop','turn blue']),
 Q('A car rolls down a ramp. When the ramp is a bit higher, the car usually...',['travels farther','travels less far','does not move']),
 O('Ramp distances: tap from shortest to longest',['30 cm','55 cm','80 cm'])]);
add(8,[
 L('Weather and seasons','<p><b>Weather</b> is what the sky and air are like today. <b>Seasons</b> are the changes across a year.</p><p class="wordbig center">☀️ ☁️ 🌬️ 🌧️</p>'),
 M('Match the sky to the word',[['☀️','sunny'],['☁️','cloudy'],['🌬️','windy'],['🌧️','rainy']]),
 Q('Which season in India brings heavy rain?',['monsoon','winter','summer']),
 S('Which season is it for?',['Summer','Rainy season'],[['umbrella',1],['cotton clothes',0],['puddles',1],['cold water and fans',0],['raincoat',1],['sun hat',0]]),
 Q('What do many ants do before the rains?',['move to higher, safer places','start swimming','grow wings and leave forever']),
 Q('Weather is about...',['today','a hundred years ago','only night time'])]);
add(9,[
 L('Light and shadows','<p>The <b>Sun</b> gives us light. A <b>shadow</b> forms when something <b>blocks light</b>. Shadows are <b>short at midday</b> and <b>long in the morning and evening</b>.</p><p>Never look straight at the Sun.</p>'),
 Q('A shadow forms when...',['something blocks the light','it is cold','it rains']),
 Q('When is your shadow shortest?',['around midday','early morning','evening']),
 S('Day or night?',['Day','Night'],[['the Sun is in our sky',0],['we see many stars',1],['shadows from sunlight',0],['street lamps are on',1]]),
 Q('At midday the Sun is...',['high in the sky','below the ground','behind the Moon']),
 Q('Why does a shadow change during the day?',['The Sun appears to move across the sky','The object grows','The ground moves'])]);
add(10,[
 L('The design steps','<p><b>Ask</b> what is needed. <b>Plan</b> it. <b>Make</b> it. <b>Test and improve</b> it. An adult helps with scissors.</p>'),
 O('Tap the design steps in order',['Ask','Plan','Make','Test and improve']),
 Q('Your foil boat sinks with 5 marbles. What next?',['Change one thing and test again','Give up','Change everything at once']),
 Q('Which shape of foil boat holds more marbles?',['wide with raised sides','a tight ball','a thin strip']),
 Q('Which is good for a paper bridge?',['folding the paper into ridges','wetting the paper','tearing holes']),
 M('Match the step',[['Ask','What do we need?'],['Plan','Draw it and list materials'],['Make','Build it safely'],['Test','Try it and see what fails']])]);
add(11,[S('Living or not living?',['Living','Not living'],[['fish',0],['chair',1],['child',0],['bicycle',1]]),M('Plant parts',[['root','takes in water'],['leaf','makes food'],['stem','holds it up']]),Q('Which do plants and animals both need?',['water','shoes','a bed']),Q('Which group has feathers?',['birds','fish','insects']),T('How many legs does an insect have?',6),Q('A dry leaf is...',['once living','never living','a metal'])]);
add(12,[O('Butterfly life cycle',['Egg','Caterpillar','Pupa','Butterfly']),Q('A tadpole becomes a...',['frog','fish','butterfly']),M('Material and property',[['glass','see-through'],['fabric','soft'],['metal','hard and shiny'],['paper','tears easily']]),S('Float or sink?',['Floats','Sinks'],[['cork',0],['coin',1],['sponge',0],['key',1],['leaf',0]]),Q('Before a test you should...',['predict','clean up','draw a flag'])]);
add(13,[S('Push or pull?',['Push','Pull'],[['pushing a trolley',0],['tugging a rope',1],['kicking a ball',0],['pulling a wagon',1]]),Q('Friction...',['slows things down','makes light','grows plants']),Q('Today there is heavy rain. The weather is...',['rainy','sunny','windy only']),Q('Shadows in the evening are...',['long','short','gone at noon']),O('Design steps',['Ask','Plan','Make','Test and improve']),O('Bean plant life cycle',['Seed','Root grows','Shoot and leaves','Flower','Fruit with seeds'])]);
})();
