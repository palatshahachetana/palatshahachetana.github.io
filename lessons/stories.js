/* Picture stories and games added to each lesson, written for 5 to 8 year olds.
   X(number, story, warm-up games, ending games). A story screen is 'picture|one short sentence or two'. */
(()=>{
window.CT_EXTRA={};
const X=(no,story,warm,more)=>{CT_EXTRA[no]={story:story.map(t=>{const [pic,text]=t.split('|');return{type:'tell',pic,text}}),warm,more}};
const count=(n,pic,q)=>({type:'count',n,pic,q:q||'How many can you see?'});
const pop=(q,yes,no)=>({type:'pop',q,items:[...yes.split(' ').map(v=>[v,1]),...no.split(' ').map(v=>[v,0])]});
const mem=(...p)=>({type:'memory',pairs:p.map(t=>t.split('='))});
const trace=(...c)=>({type:'trace',chars:c});

/* ---------- Maths ---------- */
X(101,['🐿️|Meet Chintu the squirrel. He loves to count nuts.','🌰|One nut, two nuts, three nuts. We count one at a time.','🧺|When Chintu has ten nuts, he puts them in one basket. That is one ten.','🧺🌰🌰🌰|One basket and three nuts is thirteen.'],[count(7,'🌰','Count the nuts.'),count(13,'🌰','Count more nuts.')],[trace('1','2','3'),pop('Pop all the numbers that have 2 tens.','21 25 29','12 32 52')]);
X(102,['🐘🐭|An elephant is big. A mouse is small. Numbers can be big or small too.','🍎🍎🍎🍎🍎|Five apples are more than two apples.','🐸|A frog jumps two steps at a time. Two, four, six, eight!'],[count(9,'🐸','Count the frogs.')],[pop('Pop all the numbers bigger than 20.','25 41 90','7 12 19'),pop('Pop the numbers you say when you count by 2.','2 4 8 10','3 7 9')]);
X(103,['✋✋|You have two hands. Together they have ten fingers.','🤚|Fold 3 fingers down. 7 are up. 7 and 3 make 10.','🤝|Numbers that make 10 are best friends.'],[count(10,'☝️','Count your ten fingers.')],[mem('1=9','2=8','3=7','4=6'),trace('10')]);
X(104,['🚗|Nine cars are in the parking.','🚗🚙|Six more cars come. Now there are more!','🪄|Magic trick: fill up 10 first. Then add the rest.'],[count(8,'🚗','Count the cars.')],[pop('Pop all the sums that make 10.','6+4 7+3 5+5','4+4 9+2 3+6'),mem('2+2=4','3+3=6','4+4=8','5+5=10')]);
X(105,['🎈🎈🎈🎈🎈|Riya has five balloons.','💥|Pop! Two balloons burst. Three are left.','➖|Taking away means there are fewer.'],[count(5,'🎈','Count the balloons.')],[pop('Pop all the sums that make 5.','9−4 7−2 10−5','8−4 6−3 9−2'),mem('5−1=4','6−4=2','9−2=7','8−5=3')]);
X(106,['📦📦|Big numbers are easy in boxes. Each box holds ten.','🔟|Add the tens first.','🔹|Then add the ones. Put them together.'],[count(6,'📦','Count the boxes of ten.')],[pop('Pop all the sums that make 50.','30+20 40+10 25+25','20+20 30+30 45+15'),mem('10+20=30','20+20=40','30+30=60','40+10=50')]);
X(107,['🍽️🍽️🍽️|Three plates are on the table.','🍪🍪|Put 2 cookies on each plate. These are equal groups.','🥚🥚🥚|Eggs in a tray sit in rows. Rows make an array.'],[count(6,'🍪','Count the cookies.')],[mem('2+2+2=6','3+3+3+3=12','4+4=8','5+5+5=15'),pop('Pop the groups that make 12.','3×4 2×6 4×3','2×4 3×3 5×2')]);
X(108,['🍫|Meena has a chocolate with 8 pieces.','👧👦|She shares it with her brother. Each gets the same.','🟰|The same for everyone. That is fair!'],[count(8,'🍫','Count the pieces.')],[pop('Pop the shares that are fair.','2,2,2 5,5 4,4,4','1,3,2 6,2 5,1,3'),mem('6 shared by 2=3','8 shared by 2=4','10 shared by 2=5','12 shared by 2=6')]);
X(109,['👟👟|Shoes come in pairs. Count them by 2.','✋|Each hand has 5 fingers. Count hands by 5.','🔟|Count by 10 to go very fast. Ten, twenty, thirty!'],[count(5,'✋','Count the hands.')],[pop('Pop the numbers in the 10 times table.','10 30 50 70','15 25 42'),mem('2×4=8','5×3=15','10×4=40','2×6=12')]);
X(110,['🫓|Here is one round roti.','✂️|Cut it into 2 same pieces. Each piece is a half.','🍕|Cut a pizza into 4 same pieces. Each piece is a quarter.'],[count(4,'🍕','Count the pieces of pizza.')],[mem('half of 4=2','half of 6=3','half of 8=4','quarter of 4=1'),pop('Which can be cut into two equal halves?','2 4 6 10','3 5 7')]);
X(111,['🪙|Coins are round money.','💵|Notes are paper money.','🛒|At a shop we pay. If we pay more, we get change back.'],[count(10,'🪙','Count the one rupee coins.')],[pop('Pop all the ways to make 10 rupees.','5+5 8+2 9+1','5+2 4+4 3+5'),mem('5+5=10 rupees','10+10=20 rupees','2+2=4 rupees','20+5=25 rupees')]);
X(112,['🕐|A clock tells us the time.','🤏|The short hand shows the hour.','📏|The long hand shows the minutes. At 12, it is o’clock.'],[count(12,'🕐','Count all the hours on a clock.')],[mem('🕐=1 o’clock','🕒=3 o’clock','🕕=6 o’clock','🕘=9 o’clock')]);
X(113,['📏|A ruler tells us how long something is.','⚖️|A scale tells us how heavy something is.','🥛|A cup tells us how much water it can hold.'],[count(6,'📎','How many clips long is the pencil? Count them.')],[pop('Pop the heavy things.','🐘 🚌 🪨','🪶 🍃 🎈')]);
X(114,['⚽|A ball is round like a sphere.','🎲|A dice is a cube. It has flat square faces.','🔺|A triangle has 3 sides.'],[count(3,'📐','Count the corners of a triangle.')],[pop('Pop the things that can roll.','⚽ 🏀 🔵','🎲 📦 📕'),mem('⚽=sphere','🎲=cube','🔺=triangle','🟥=square')]);
X(115,['🔴🔵🔴🔵|Red, blue, red, blue. This is a pattern. It repeats.','🥭🍎|We can ask friends which fruit they like.','📊|A picture graph shows the answers.'],[count(5,'🥭','Count the mango votes.')],[pop('Pop all the red things.','🍎 🍓 🌹','🍌 🥦 🫐')]);
X(116,['🏆|Star check! Show what you know.'],[count(14,'⭐','Count the stars.')],[mem('3+7=10','6+6=12','9+9=18','8+7=15')]);
X(117,['🦸|You are a number hero. Let us play again.'],[count(12,'🔵','Count the dots.')],[pop('Pop all the sums that make 8.','10−2 4+4 9−1','5+2 10−3 6+1')]);
X(118,['🏪|Today you run a shop!','💰|You will sell fruit and give change.'],[count(10,'🪙','Count your coins.')],[pop('Pop the things that cost less than 10 rupees.','🍎 🍌','✏️'),mem('5+3=8','10−5=5','5+5=10','10−3=7')]);

/* ---------- Science ---------- */
X(201,['🐶|A puppy eats, drinks and grows. It is alive.','🪨|A stone does not eat or grow. It is not alive.','🌱|A plant is alive too. It grows slowly.','🏠|Living things need food, water, air and a safe home.'],[pop('Pop all the living things.','🐶 🌳 🐟 🦋','🪨 🚗 🥄 🪑')],[mem('🐟=water','🐦=nest','🐶=kennel','🐝=hive')]);
X(202,['🌰|A tiny seed sleeps in the soil.','💧|It drinks water. It wakes up!','🌱|First a root goes down. Then a shoot comes up.','🌻|Leaves make food. A flower makes new seeds.'],[count(5,'🌱','Count the baby plants.')],[pop('Pop what a plant needs.','💧 ☀️ 🌬️','🍫 📱 🧸')]);
X(203,['🐄|A cow is a mammal. Her calf drinks milk.','🦜|A parrot is a bird. It has feathers.','🐟|A fish lives in water.','🐜|An ant is an insect. Count its six legs!'],[count(6,'🦵','Count the legs of an ant.')],[pop('Pop all the birds.','🦜 🦚 🦆','🐄 🐟 🐜'),mem('🐄=milk','🦜=feathers','🐟=swim','🐝=buzz')]);
X(204,['🥚|A butterfly starts as a tiny egg on a leaf.','🐛|A caterpillar comes out. It eats and eats.','🛌|It wraps itself up and rests. This is a pupa.','🦋|Out comes a butterfly!'],[],[mem('🥚=egg','🐛=caterpillar','🦋=butterfly','🐸=frog'),pop('Pop the animals that come from eggs.','🐔 🐸 🦋','🐶 🐄 🐱')]);
X(205,['🪑|A chair can be made of wood.','🥄|A spoon can be made of metal.','🪟|A window is glass. You can see through it.','🧥|A raincoat keeps water out. It is waterproof.'],[pop('Pop all the soft things.','🧸 🧣 🛏️','🪨 🔑 🥄')],[mem('🪵=wood','🔑=metal','🪟=glass','👕=cloth')]);
X(206,['🛁|Fill a tub with water.','🍃|A leaf stays on top. It floats.','🪙|A coin goes down. It sinks.','⛵|A boat shape can hold up heavy things.'],[pop('Pop all the things that float.','🍃 🍎 ⛵','🪙 🔑 🪨')],[count(5,'🔵','Put marbles in the boat. Count them.')]);
X(207,['🛒|Push the trolley. It moves away.','🪢|Pull the rope. It comes to you.','🛝|On a slide you go down fast.','🧶|A rough carpet slows a ball. That is friction.'],[pop('Pop all the things you can push.','🛒 ⚽ 🚪','☁️ 🌈 ⭐')],[mem('🛒=push','🪢=pull','⚽=kick','🛝=slide')]);
X(208,['☀️|Some days are sunny and hot.','🌧️|In the monsoon it rains a lot.','🧣|In winter it is cool. We wear warm clothes.','🌳|Plants and animals change with the seasons.'],[count(7,'💧','Count the raindrops.')],[pop('Pop what you use in the rain.','☂️ 🧥 🥾','🕶️ 🍦 🪭')]);
X(209,['🌞|In the day, the Sun gives us light.','🧍|Stand in the sun. Your body blocks light. That makes a shadow.','🌙|At night, it is dark. We see the Moon and stars.','🙈|Never look straight at the Sun.'],[pop('Pop what we see at night.','🌙 ⭐ 🦉','🌈 🌞 🐓')],[count(9,'⭐','Count the night stars.')]);
X(210,['🤔|First we ask: what do we need?','✏️|Then we draw a plan.','🔨|Next we make it.','🔁|We test it. If it fails, we fix it and try again. That is how builders learn!'],[],[mem('🤔=ask','✏️=plan','🔨=make','🧪=test')]);
X(211,['🔬|Science star check! You know a lot.'],[pop('Pop all the living things.','🐱 🌵 🐠','🧱 ⏰ 🧦')],[count(6,'🐜','Count the ants.')]);
X(212,['🦋|Let us remember life cycles and materials.'],[mem('🐛=butterfly','🥚=chick','🌰=plant','🫧=tadpole')],[pop('Pop the things made of metal.','🔑 🥄 🪙','🧸 🍃 📄')]);
X(213,['🎪|It is your science show. Show what you know!'],[pop('Pop the things that float.','🍃 ⛵ 🍎','🔑 🪙 🪨')],[count(10,'🏅','Count your medals.')]);

/* ---------- History ---------- */
X(301,['👶|Long ago, you were a tiny baby.','🧒|Now you are big. You can read and play.','👵👴|Your grandparents were children too!','🌳|A family tree shows who is in your family.'],[pop('Pop the people in a family.','👩 👨 👵 👶','🚌 🌵 🪑')],[mem('👶=baby','🧒=child','🧑=grown up','👵=grandma')]);
X(302,['🏮|Long ago, people used lamps with oil.','💡|Now we switch on a bulb.','✉️|Long ago, people sent letters. It took many days.','📱|Now we can call and see each other.'],[pop('Pop the things from long ago.','🏮 📜 🪔','📱 💻 📺')],[mem('🏮=💡','✉️=📱','🪣=🚰','🔥=🍳')]);
X(303,['👓|Gandhi ji helped India become free. He chose peace.','🚀|Dr Kalam was a scientist. He loved to teach children.','🇮🇳|On 15 August we remember India’s freedom.','🪔|At Diwali we light lamps.'],[count(3,'🇮🇳','Count the flags.')],[mem('🪔=Diwali','🇮🇳=freedom','🚀=scientist','🎂=birthday')]);
X(304,['🚶|Long ago, people walked a lot.','🐂|A bullock cart was slow.','🚂|Then came trains. Chuk chuk!','✈️|Now planes fly high in the sky.'],[pop('Pop the things that fly.','✈️ 🚁 🎈','🚂 🚗 🐂')],[mem('✈️=sky','⛵=water','🚂=rails','🚗=road')]);
X(305,['🕊️|Long ago, some messages went with pigeons.','☎️|Then came the telephone.','📱|Today we have smartphones.','💡|An invention is a new thing someone makes to help.'],[],[pop('Pop the machines we use today.','📱 💻 🧺','🪶 📜 🏮'),mem('🕊️=message','💡=light','🚰=water','🔥=cooking')]);
X(306,['📅|A year has twelve months.','🎆|January is the first month. December is the last.','🌞|In summer it is hot.','🌧️|In the monsoon it rains in Pune.'],[count(12,'📅','Count the twelve months.')],[mem('🌞=summer','🌧️=rain','🧣=winter','🎂=birthday')]);
X(307,['🌏|Australia is a big country far away.','👨‍👩‍👧‍👦|Aboriginal and Torres Strait Islander peoples have lived there for a very, very long time.','🏞️|They care for the land and water. They call it Country.','🗣️|Elders share stories so that children learn.'],[],[pop('Pop the ways to show respect.','👂 🙏 🤝','🗑️ 😝 📢')]);
X(308,['👶➡️🧒|First you were a baby. Then you grew.','📏|A timeline is a line that shows what came first.','⬅️|Old things go at the start.','➡️|New things go at the end.'],[],[mem('👶=first','🧒=next','🧑=later','👵=last')]);

/* ---------- Hindi ---------- */
const letter=(no,first,letters,words)=>X(no,first,[trace(...letters)],[mem(...words),pop('Pop these letters: '+letters.join(' '),letters.join(' '),'क म ट स ह न'.split(' ').filter(c=>!letters.includes(c)).slice(0,3).join(' '))]);
letter(401,['🙏|नमस्ते! Today you will learn your first Hindi letters.','🍎|अ is for अनार. अ, अ, अनार.','🥭|आ is for आम. आ, आ, आम.','👂|इ is short. ई is long. इमली, ईख.'],['अ','आ','इ','ई'],['अ=अनार','आ=🥭','इ=इमली','ई=ईख']);
letter(402,['🦉|उ is for उल्लू, the owl.','🧶|ऊ is for ऊन, the wool.','1️⃣|ए is for एक. It means one.','👓|ऐ is for ऐनक. It means spectacles.'],['उ','ऊ','ए','ऐ'],['उ=🦉','ऊ=🧶','ए=एक','ऐ=👓']);
letter(403,['💧|ओ is for ओस, the dew on grass.','👩|औ is for औरत, a woman.','🍇|अं is for अंगूर, grapes.','🌬️|अः has a soft breath at the end.'],['ओ','औ','अं','अः'],['ओ=ओस','औ=औरत','अं=🍇','अः=ah']);
X(404,['🌈|Look around. Everything has a colour!','🍅|A tomato is लाल. That means red.','🌿|A leaf is हरा. That means green.','☁️|Milk and clouds are सफ़ेद. That means white.'],[pop('Pop the red things.','🍎 🍅 🌹','🍌 🥦 🌊')],[mem('लाल=🔴','नीला=🔵','पीला=🟡','हरा=🟢'),trace('अ','आ','इ','ई')]);
letter(405,['🪷|क is for कमल, the lotus.','🐰|ख is for खरगोश, the rabbit. Say it with a puff of air.','🪴|ग is for गमला, the flower pot.','🏠|घ is for घर, the house.'],['क','ख','ग','घ'],['क=🪷','ख=🐰','ग=🪴','घ=🏠']);
letter(406,['🥄|च is for चम्मच, the spoon.','☂️|छ is for छतरी, the umbrella.','🚢|ज is for जहाज़, the ship.','🚩|झ is for झंडा, the flag.'],['च','छ','ज','झ'],['च=🥄','छ=☂️','ज=🚢','झ=🚩']);
letter(407,['🍅|ट is for टमाटर, the tomato.','🛒|ठ is for ठेला, the push cart.','🥁|ड is for डमरू, the little drum.','🫙|ढ is for ढक्कन, the lid.'],['ट','ठ','ड','ढ'],['ट=🍅','ठ=🛒','ड=🥁','ढ=ढक्कन']);
letter(408,['🍉|त is for तरबूज़, the watermelon.','👜|थ is for थैला, the bag.','🚪|द is for दरवाज़ा, the door.','🚰|ध is for धनुष, the bow. न is for नल, the tap.'],['त','थ','द','ध','न'],['त=🍉','थ=👜','द=🚪','न=🚰']);
letter(409,['🪁|प is for पतंग, the kite.','🍎|फ is for फल, the fruit. ब is for बतख, the duck.','🐻|भ is for भालू, the bear.','🐟|म is for मछली, the fish.'],['प','फ','ब','भ','म'],['प=🪁','ब=🦆','भ=🐻','म=🐟']);
letter(410,['🐂|य is for याक, the yak.','🫓|र is for रोटी.','🟠|ल is for लड्डू, a sweet ball.','🌳|व is for वन, the forest.'],['य','र','ल','व'],['य=🐂','र=🫓','ल=लड्डू','व=🌳']);
letter(411,['🦁|श is for शेर, the lion.','🍏|स is for सेब, the apple.','🐘|ह is for हाथी, the elephant.','🛑|ष is rare. It is in षट्कोण, a shape with six sides.'],['श','ष','स','ह'],['श=🦁','ष=षट्कोण','स=🍏','ह=🐘']);
X(412,['👨‍👩‍👧‍👦|This is a family. In Hindi we say परिवार.','👩👨|माँ is mother. पापा is father.','👴👵|दादा and दादी are father’s parents.','👦👧|भाई is brother. बहन is sister.'],[pop('Pop the people in a family.','👩 👨 👵','🚗 🪁 🌳')],[mem('माँ=👩','पापा=👨','दादा=👴','दादी=👵'),trace('म','प','द','ब')]);
const matra=(no,first,syll,words)=>X(no,first,[trace(...syll)],[mem(...words)]);
matra(413,['🧍|This small stick ा is the आ matra.','🤝|Join क and ा. It says का.','🌹|Now you can read माला, a garland.'],['का','मा','ना','ला'],['काम=work','नाम=name','ताला=🔒','माला=📿']);
matra(414,['↩️|ि comes before the letter. We say it after. कि.','↪️|ी comes after. It is long. की.','🍚|चीनी is sugar.'],['कि','की','दि','पी'],['दिन=🌞','किला=🏰','चीनी=🍚','पीला=🟡']);
matra(415,['⬇️|ु and ू sit under the letter.','⚡|कु is short and quick.','🌸|कू is long. फूल is a flower.'],['कु','कू','फू','दू'],['गुड़=jaggery','फूल=🌸','दूध=🥛','सूरज=🌞']);
matra(416,['⬆️|े and ै sit on top of the letter.','🍌|के says kay. केला is a banana.','🐂|बै says bai. बैल is a bull.'],['के','कै','बे','मै'],['केला=🍌','बेल=🌿','बैल=🐂','मैना=🐦']);
matra(417,['⭕|ो makes your mouth round. को.','😮|ौ opens it wider. कौ.','🦚|मोर is a peacock.'],['को','कौ','मो','चो'],['मोर=🦚','ढोल=🥁','कौआ=🐦‍⬛','नौका=⛵']);
matra(418,['⚫|A dot on top hums through your nose. पतंग.','🌙|A moon with a dot is soft. आँख means eye.','✌️|Two dots ः add a breath. छः means six.'],['कं','काँ','कः'],['पतंग=🪁','हंस=🦢','आँख=👁️','माँ=👩']);
X(419,['🪜|Change one letter and you get a new word!','🚰|नल is a tap.','💧|जल is water.','🍎|फल is a fruit.'],[trace('न','ज','फ','ल')],[mem('नल=🚰','जल=💧','फल=🍎','कमल=🪷')]);
X(420,['🔢|Let us count in Hindi.','☝️✌️|एक, दो, तीन.','🖐️|चार, पाँच.','📅|A week has seven days.'],[count(5,'🖐️','Count the hands.'),count(10,'⭐','Count the stars.')],[mem('एक=1','दो=2','तीन=3','चार=4')]);
X(421,['💬|Words join to make a sentence.','🥭|यह आम है। It means: this is a mango.','🛑|। is the full stop. It ends the sentence.'],[trace('।','आ','म')],[mem('आम=🥭','मोर=🦚','घर=🏠','फूल=🌸')]);
X(422,['🙋|Now talk about yourself!','📛|मेरा नाम means my name.','🎂|मैं सात साल का हूँ means I am seven. A girl says की.','💛|मुझे आम पसंद है means I like mangoes.'],[],[mem('आम=🥭','केला=🍌','सेब=🍎','दूध=🥛')]);
X(423,['📖|You can read a whole story now!','👧|This is Riya. She will tell you about her home.'],[],[mem('माँ=👩','पापा=👨','घर=🏠','आम=🥭')]);
X(424,['🏆|Star check! Letters you know.'],[trace('अ','क','म','घ')],[mem('क=🪷','घ=🏠','ज=🚢','म=🐟')]);
X(425,['🎯|Let us check letters and matras.'],[trace('का','कि','की')],[mem('काम=work','दिन=🌞','पीला=🟡','माला=📿')]);
X(426,['🎉|Big reading day! You can do it.'],[],[mem('मोर=🦚','फूल=🌸','घर=🏠','दूध=🥛')]);
})();
