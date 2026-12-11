// ================================================================ V301 CAMPUS DIALOGUE (part A: fill-in slots + conversation themes 1)
// Background chatter for campus people: scripted back-and-forth conversations ("line|reply|line|reply", speakers alternate),
// greetings, goodbyes, reactions, solo mutterings, fight and bump lines, extra clique lines. {slot} words are filled once per
// conversation from CHAT.slots, so both people talk about the same class / place / person. All written lines, no language model.
// Lines stay short (about 46 characters) so the speech bubbles stay readable. Used by 21h4 (conversations) and 21h2 (solo lines).
const CHAT = {
    slots:
    {
        class: ['econ', 'chem', 'speech', 'art history', 'physics', 'stats', 'calc', 'bio', 'psych', 'philosophy', 'Spanish', 'comp sci', 'sociology', 'astronomy', 'accounting', 'ethics', 'poli sci', 'film studies', 'geology', 'marketing', 'music theory', 'anatomy', 'creative writing', 'economics 2', 'linguistics', 'criminology', 'nutrition', 'world religions'],
        prof: ['Professor Hale', 'Dr. Okafor', 'Professor Lind', 'Dr. Reyes', 'Professor Marsh', 'Dr. Patel', 'Professor Byrne', 'Dr. Kowan', 'Professor Diaz', 'Dr. Whitcomb', 'Professor Ng', 'Dr. Abernathy', 'Professor Voss', 'Dr. Carrow', 'Professor Fenn', 'Dr. Halvorsen', 'Professor Quinn', 'Dr. Mbeki', 'Professor Santos', 'Dr. Lowell', 'Professor Ito', 'Dr. Brandt', 'Professor Ames', 'Dr. Ferreira'],
        place: ['Langsam', 'TUC', 'the library', 'Ruby\'s', 'Hank\'s', 'the Rec', 'Nippert', 'the quad', 'Calhoun', 'the lake', 'the Starlite', 'the Rusty Anchor', 'MainStreet', 'the bookstore', 'Daniels', 'Greek Row', 'the Lucky Pawn', 'Spin City', 'the Rec Center', 'the fountain', 'the Commons', 'the bell tower', 'the bus stop', 'Nippert West', 'the dining hall', 'the computer lab'],
        food: ['pizza', 'wings', 'tacos', 'ramen', 'a burrito', 'fries', 'a burger', 'pancakes', 'pho', 'a sub', 'nachos', 'mac and cheese', 'chili', 'a bagel', 'curly fries', 'dumplings', 'a gyro', 'goetta', 'a cheesesteak', 'fried rice', 'wings and fries', 'a quesadilla', 'chili fries', 'a smash burger', 'soup dumplings', 'a breakfast burrito', 'a waffle', 'pad thai', 'a hot dog', 'mozzarella sticks'],
        house: ['ΑΣΡ', 'ΚΘΩ', 'ΛΧΑ', 'ΣΑΕ', 'ΓΩΖ', 'ΩΨΔ', 'ΚΑΝ', 'ΔΛΦ', 'ΘΖ'],
        day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'the weekend', 'tomorrow', 'tonight'],
        time: ['eight', 'nine', 'ten', 'noon', 'two', 'four', 'six', 'midnight'],
        name: ['Jake', 'Priya', 'Marcus', 'Emily', 'Tyler', 'Sofia', 'Devon', 'Hannah', 'Luis', 'Mia', 'Ethan', 'Zoe', 'Andre', 'Kayla', 'Noah', 'Grace', 'Omar', 'Lily', 'Ben', 'Ava', 'Caleb', 'Nina', 'Ryan', 'Jess', 'Mateo', 'Chloe', 'Sam', 'Tara', 'Kyle', 'Maya', 'Jordan', 'Aisha', 'Connor', 'Leah', 'Brandon', 'Ivy', 'Dante', 'Rosa', 'Eli', 'Fatima', 'Logan', 'Bianca', 'Isaac', 'Megan', 'Raj', 'Hailey', 'Trevor', 'Camila', 'Owen', 'Danielle', 'Kenji', 'Alexis', 'Wes', 'Talia', 'Gabe', 'Naomi', 'Pete', 'Serena', 'Malik', 'Brooke'],
        sport: ['the game', 'intramurals', 'pickup ball', 'the scrimmage', 'flag football', 'the tailgate', 'volleyball', 'the 5K', 'spikeball', 'soccer', 'the pickup game', 'the tournament', 'the scrimmage at Nippert', 'dodgeball'],
        rival: ['Northgate', 'Kessler State', 'Ridgeway', 'St. Ambrose', 'Westmoor', 'Bramford Tech'],
        thing: ['my laptop', 'my ID', 'my keys', 'my charger', 'my headphones', 'my wallet', 'my bike lock', 'my notes', 'my umbrella', 'my calculator', 'my jacket', 'my water bottle', 'my textbook', 'my student card', 'my sunglasses', 'my bag'],
        show: ['that new show', 'the dating show', 'that true-crime doc', 'that anime', 'the cooking show', 'the baking show', 'that space movie', 'the zombie series', 'the haunted house show', 'that baking competition', 'the heist movie', 'the courtroom drama', 'that superhero thing', 'the nature doc'],
        num: ['two', 'three', 'four', 'five', 'six'],
        drink: ['iced coffee', 'an energy drink', 'cold brew', 'a smoothie', 'hot chocolate', 'chai', 'a lemonade', 'green tea', 'a frappe', 'orange juice', 'a matcha latte', 'sweet tea']
    },
    conv:
    {}
};

CHAT.conv.study = [
    'Did you do the {class} reading?|Nope. Not even a little.|Same. Quiz is {day}.|We\'re so cooked.',
    'How was the {class} midterm?|I wrote my name right, at least.|That\'s half a point.|I\'ll take it.',
    'Who do you have for {class}?|{prof}.|Oh no.|Yeah. Pray for me.',
    'Is {prof} a hard grader?|Brutal. Like, red pen everywhere.|I heard the curve is generous.|The curve is a myth.',
    'Want to study at {place} later?|Only if there are snacks.|I\'ll bring snacks.|Then I\'m in.',
    'I pulled an all-nighter for {class}.|How\'d it go?|I fell asleep during the exam.|Iconic.',
    'Did you see the {class} grades?|Don\'t. I\'m not ready.|You did fine, trust me.|Wait, you looked?',
    'Group project meeting at {time}?|Can we do later?|Everyone said {time} works.|Everyone lied, then.',
    '{name} did zero work on our project.|Put it in the peer review.|Oh, I\'m writing a novel.|Chapter one: betrayal.',
    'I think I\'m switching majors.|To what?|No idea. Something with less math.|So, not {class}.',
    'Office hours with {prof} were weird.|Weird how?|They talked about birds for an hour.|Did you learn anything?|About birds, yes.',
    'Can I borrow your {class} notes?|Which lecture?|All of them.|That\'s a no.',
    'The {class} final is cumulative.|Since when?|Since the first day. It\'s in the syllabus.|Who reads the syllabus?',
    'How many pages is the {class} paper?|Ten.|Ten?! I have two.|You have three days.',
    'I finally get {class}.|Explain it to me.|…Okay, I sort of get it.|Classic.',
    '{prof} cancelled class!|Wait, for real?|Email just came in.|Best day of my life.',
    'Do you have a pencil?|For the exam? Now?|It\'s in five minutes.|Take two. Good luck.',
    'I studied at {place} until close.|Did it help?|I learned the vending machine code.|Valuable skill.',
    'Is attendance graded in {class}?|Ten percent.|Ugh, I have to wake up?|Every single time.',
    'The library is packed today.|Midterm season.|Every outlet is taken.|My laptop\'s at four percent.',
    'Did you register for next semester?|The site crashed.|Again?|Third time this week.',
    'My {class} lab partner ghosted me.|Rude.|They took the data with them.|That\'s a crime.',
    'What did you get on the {class} quiz?|Don\'t ask.|That bad?|It was a quiz about my feelings.',
    'Flashcards or practice tests?|Panic, mostly.|Valid strategy.|Results vary.',
    'Should I drop {class}?|What\'s your grade?|Let\'s say vibes.|Drop it.',
    'I emailed {prof} at three a.m.|Did they answer?|At three-oh-five.|They\'re built different.',
    'We have an exam {day}?|Since the start of the semester.|I thought it was next week.|It\'s been next week for a week.',
    'Is the textbook required for {class}?|The prof wrote it.|So yes.|So yes.',
    'I did the wrong homework.|The whole thing?|Chapter six instead of five.|At least you\'re ahead.',
    'Study group at {place} at {time}?|Who\'s going?|{name} and maybe {name}.|Count me in.'
];

CHAT.conv.party = [
    'You going out tonight?|Greek Row, obviously.|Which house?|Wherever the music\'s loudest.',
    'I heard {house} is throwing something.|Theme?|Something with togas, maybe.|I don\'t own a sheet.',
    'How was last night?|I don\'t remember.|That good?|That\'s what my phone says.',
    'Are you pregaming at {name}\'s?|If there\'s pizza.|There\'s always pizza.|Then yes.',
    'My feet still hurt from dancing.|You danced?|For like four hours.|Legend.',
    'Who was the DJ at {house}?|Some kid with a laptop.|He played the same song twice.|Best song though.',
    'Did you see {name} at the party?|On the table?|On the table.|Iconic behavior.',
    'I lost {thing} at {house}.|Did you go back?|They found it in the fridge.|Somehow not surprised.',
    'What are you wearing tonight?|Whatever\'s clean.|So, nothing.|Laundry day was Tuesday.',
    'The cops broke up the party at {house}.|Already?|Before eleven.|Rookie numbers.',
    'Are you coming to the mixer?|What\'s the theme?|Anything but business casual.|I only own business casual.',
    'Beer pong tournament this weekend.|Who\'s your partner?|You, if you want.|We\'re going to lose.|Absolutely.',
    'Remember the foam party?|My shoes never recovered.|Mine are still in a tree.|Long story?|Very long story.',
    'I\'m not going out tonight.|You say that every week.|This time I mean it.|See you at nine, then.',
    'The line at {house} was insane.|Did you get in?|Eventually. Then I left.|Why?|There was a line for the line.',
    'Who has the speaker?|{name} took it home.|Of course they did.|I\'ll text them.',
    'The neighbors called about the noise.|Again?|Third time.|We should invite them.',
    'Do you know anyone at {house}?|My lab partner pledged there.|Can they get us in?|Worth a shot.',
    'That party was so mid.|The music?|The music, the snacks, the vibe.|We left at ten.',
    'I have to be up at {time} tomorrow.|Then go home early.|I will.|You won\'t.',
    'Is it a costume party?|It\'s always a costume party.|I\'m going as a tired student.|Very convincing.',
    'Last night\'s afterparty was at Ruby\'s.|At three a.m.?|Pancakes at three a.m. hit different.|Agreed.',
    'Did you dance with {name}?|For one song.|And?|And they stepped on me.',
    'Are formal tickets sold out?|Since Tuesday.|Ugh. I waited too long.|Classic you.',
    'Who\'s driving tonight?|Nobody. We\'re walking.|It\'s cold.|Then walk faster.'
];

CHAT.conv.greek = [
    'Are you rushing this year?|Thinking about it.|Which houses?|{house}, maybe ΑΣΡ.',
    'Pledging is a full-time job.|What do they make you do?|I can\'t say.|That bad?|Worse.',
    'ΑΣΡ is on its last warning.|With the Dean?|One more thing and they\'re out.|Wild.',
    'The {house} guys are wearing letters again.|It\'s Tuesday.|Every day is a letter day.|Commitment.',
    'Did you get a bid?|From {house}!|No way! Congrats!|I\'m so nervous.',
    'Rush week is exhausting.|How many houses today?|Five. I\'m out of small talk.|Talk about the weather.|I did. Five times.',
    'ΚΘΩ thinks they own Greek Row.|Their dads basically do.|Still.|Still.',
    'My pledge class has to learn every name.|Of every brother?|And their hometowns.|Brutal.',
    'Why do pledges wear those hats?|Tradition.|The propellers, though?|Very important tradition.',
    'Philanthropy week is coming up.|What\'s the event?|A charity dodgeball tournament.|I\'m in.',
    'The {house} house smells like old pizza.|All of them do.|Not like this.|Fair.',
    'Are you going Greek?|Not sure it\'s for me.|Come to one event.|Fine. One.',
    'Grant runs ΑΣΡ like the army.|Roll call at six, I heard.|Every night.|No thanks.',
    'Did you see the turf fight?|Which houses?|{house} and ΚΘΩ.|Over a lawn?|Over a lawn.',
    'Our chapter GPA is under 2.5.|Is that bad?|We\'re on probation.|Oh.',
    'Big Little reveal is tonight!|Do you know who your big is?|No clue.|So exciting.',
    'Greek Week standings are up.|Where\'s your house?|Second to last.|There\'s always next year.',
    'The {house} formal was on a boat.|A real boat?|A real boat.|Show-offs.',
    'Initiation is next month.|Are you ready?|I memorized the creed.|Say it.|Absolutely not.',
    'Why is there a couch on the lawn?|It\'s been there since August.|Is someone living on it?|Sometimes.'
];

CHAT.conv.sports = [
    'The Bearcats look good this year.|The defense worries me.|We\'ll win by ten.|Bold.',
    'Are you going to {sport}?|What time?|{time}.|I\'ll be there.',
    'Did you watch the game?|We lost in overtime.|Painful.|I yelled at my TV.',
    'Homecoming is going to be insane.|Against who?|{rival}.|We\'re going to destroy them.',
    'Nippert was so loud last week.|My ears are still ringing.|Best game of the year.|So far.',
    'Going to {sport} later?|Who\'s going?|Whoever shows up.|Count me in.',
    'Our quarterback is a beast.|He\'s in my {class} class.|What\'s he like?|He sleeps the whole time.',
    'I ran the 5K this morning.|Before class?|At six a.m.|Who are you?',
    'Intramural finals are {day}.|We\'re in it?|By some miracle.|Let\'s go!',
    'I pulled a muscle at the Rec.|Doing what?|Walking to the water fountain.|Athlete.',
    'Student section was packed.|Did you get in?|Barely. Front row.|Lucky.',
    'Basketball season starts soon.|Arena tickets?|Free with ID.|Best perk ever.',
    'Is {rival} any good this year?|They lost to a high school.|No way.|Basically.',
    'The tailgate starts at {time}.|In the morning?|Tradition.|I\'ll bring donuts.',
    'Did you see that catch?|The one-hand grab?|Unreal.|I watched it ten times.',
    'I\'m training for a half marathon.|Why?|Honestly, I don\'t know anymore.|Respect.',
    'The Rec is packed at five.|Go at six a.m.|I\'d rather not.|Then wait in line.',
    'Who won the scrimmage?|Nobody kept score.|So we won.|We definitely won.',
    'Coach made them run stairs at Nippert.|All of them?|For an hour.|Oof.',
    'Flag football is so competitive.|{name} tackled someone.|It\'s flag football!|Tell that to {name}.'
];

CHAT.conv.food = [
    'I\'m starving.|Ruby\'s?|Hank\'s has cheap stuff.|Let\'s go after this.',
    'What did you eat today?|An energy drink and hope.|That\'s not food.|It\'s a lifestyle.',
    'Want to get {food}?|Where?|That place on Calhoun.|Say less.',
    'The dining hall had {food} today.|Was it good?|It was hot. That\'s all I\'ll say.|High praise.',
    'Ruby\'s pancakes are elite.|At two a.m.?|Especially at two a.m.|Facts.',
    'I tried cooking in the dorm.|How\'d it go?|The fire alarm went off.|Again?',
    'Do you want half my {food}?|Seriously?|I ordered too much.|Best friend ever.',
    'Is the food truck here today?|By the quad.|What are they selling?|{food}, I think.',
    'I\'m on a budget this week.|Ramen again?|Ramen forever.|Add an egg, at least.',
    'Hank\'s was out of chips.|All of them?|Every bag.|Dark times.',
    'I could eat {food} every day.|You basically do.|And I\'m thriving.|Debatable.',
    'Coffee run?|You read my mind.|{drink}?|Large. Very large.',
    'The line at TUC is huge.|Lunch rush.|I have class in ten.|Grab a snack, then.',
    'I meal-prepped this week.|Look at you.|It\'s five bowls of rice.|Still counts.',
    'Who ate my leftovers?|Wasn\'t me.|They had my name on them.|Sounds like a mystery.',
    'Late night {food} run?|It\'s midnight.|Exactly.|I\'ll get my shoes.',
    'Is goetta good?|It\'s a Cincinnati thing.|That\'s not an answer.|Try it and see.',
    'I ate {food} for breakfast.|Cold?|Cold.|Champion.',
    'The vending machine ate my dollar.|Shake it.|I\'m not shaking a machine.|Then it wins.',
    'Dinner at {place} later?|What time?|Like {time}?|Perfect.'
];
