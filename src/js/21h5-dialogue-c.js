// ================================================================ V301 CAMPUS DIALOGUE (part C: reactions, greetings, solo lines, fights, cliques, helpers)
CHAT.react = ['Haha, no way.', 'For real?', 'Same.', 'Wait, what?', 'Facts.', 'LOL.', 'Bro.', 'Stop it.', 'Mm-hm.', 'No shot.', 'Literally me.', 'I knew it.', 'Wild.', 'Hold on.', 'You\'re lying.', 'That\'s crazy.', 'Okay, true.', 'Ugh, same.', 'Called it.', 'Seriously?', 'No…', 'Big if true.', 'Love that.', 'Not again.', 'Oh my gosh.', 'You\'re kidding.', 'That tracks.', 'Iconic.', 'Mood.', 'Valid.',
    'Hard agree.', 'Absolutely not.', 'I\'m dead.', 'How?!', 'Since when?', 'Tell me more.', 'And then?', 'Ooh.', 'Yikes.', 'Rough.', 'Respect.', 'Big mood.', 'Good for you!', 'Huge.', 'Uh-huh.', 'Right?!', 'Classic.', 'Love it.', 'No way, dude.', 'Gross.',
    'Same thing happened to me.', 'You did not.', 'I\'d have screamed.', 'Living the dream.', 'That\'s so you.', 'Honestly? Fair.', 'Correct.', 'I\'m stealing that.', 'You\'re so right.', 'Weird flex.', 'Okay, slay.', 'Bless.', 'Rest in peace.', 'Saved.', 'Noted.', 'Spill.', 'I\'m on your side.', 'That\'s cursed.', 'Unreal.', 'Couldn\'t be me.',
    'Every time.', 'Story of my life.', 'That\'s a lot.', 'You win.', 'Never again.', 'Hmm.', 'Let\'s go!', 'Cute.', 'Oof.', 'So true.', 'Oh, totally.', 'Wait, really?', 'Ha!', 'Get out.', 'No, you didn\'t.', 'I need details.', 'Calm down.', 'Ew, why?', 'I can\'t.', 'Unhinged.',
    '{name} would love that.', 'Sounds like {name}.', 'That\'s {class} all over.', 'Typical {house}.', 'Worse than {class}.', 'Better than {food}, at least.'
];
CHAT.laugh = ['Hahaha!', 'HA!', 'Stop, I\'m dying!', 'I can\'t breathe!', 'LMAO.', 'Hahaha, no!', 'Okay, that\'s funny.', 'Ha! Classic.', 'I\'m crying.', 'Hah! Good one.', 'Pfft!', 'Haha, stop!', 'You\'re the worst. Haha!', 'Ahahaha!', 'Wheeze.', 'That got me.', 'I\'m screaming.', 'Dead. I\'m dead.', 'Hahaha, why?!', 'Okay, okay, haha.',
    'Snort. Sorry.', 'Hehe.', 'Bwahaha!', 'My stomach hurts.', 'Too funny.', 'Not the {food}! Haha!', '{name} would lose it.', 'Ha! Tell {name}.', 'I\'m telling everyone.', 'That\'s going in the group chat.'
];
CHAT.hi = ['Hey!', 'Yo!', 'There you are!', 'Hey, what\'s up?', 'Oh hey!', 'Hi!', 'Sup?', 'Long time!', 'Look who it is!', 'Heyyy!', 'Morning!', 'Hey, stranger!', 'What\'s good?', 'Yo, what\'s up?', 'Hey, you!', 'Finally!', 'How are you?', 'Hey, hey!', 'Hiii!', 'Howdy!',
    'Oh, nice, it\'s you!', 'I was looking for you!', 'Hey, got a sec?', 'Wait up!', 'Hey! Over here!', 'Hey, how was {class}?', 'Yo, you see {name}?', 'Hey, coming from {place}?', 'Hey! You going to {sport}?', 'What\'s up, {name}?',
    'Ayyy!', 'Hello, hello!', 'Fancy seeing you here.', 'Good to see you!', 'Hey there!', 'You made it!', 'Perfect timing!', 'Hey, quick question.', 'Yo, guess what.', 'Hey! I have news.',
    'Hey, did you eat?', 'Hey! Nice shirt.', 'You look tired.', 'Hey, sleepyhead.', 'How\'s it going?', 'How\'s your day?', 'What are you up to?', 'Hey, I owe you {food}.', 'Hey! Coffee?', 'Yo! {house} tonight?'
];
CHAT.bye = ['Later!', 'See ya.', 'Text me.', 'Catch you later.', 'Bye!', 'Peace.', 'See you in {class}.', 'Gotta run!', 'Talk soon.', 'Take care.', 'Good luck {day}!', 'See you at {place}.', 'Don\'t be a stranger.', 'Later, nerd.', 'Bye-bye!', 'I\'m late. Bye!', 'Love you, bye!', 'See you tonight.', 'Gotta go, sorry!', 'Ciao!',
    'Same time tomorrow?', 'Text me later.', 'Bring {food} next time.', 'I have class. Bye!', 'Go study!', 'Don\'t forget the {class} reading.', 'Later, {name}.', 'Have fun!', 'Be safe.', 'Get some sleep!',
    'Okay, bye for real.', 'Wait, one more thing… nah, bye.', 'See you at {sport}.', 'Say hi to {name}.', 'Gotta catch the shuttle.', 'I\'ll call you.', 'Laters.', 'Toodles!', 'Adios!', 'Off I go.',
    'Wish me luck.', 'Byeee!', 'Okay, I\'m out.', 'Duty calls.', 'Coffee calls.', 'My nap calls.', 'See you Monday.', 'Save me a seat.', 'Don\'t be late!', 'Bye, have a good one.'
];

CHAT.solo = {
    phone: ['lol what', 'Who even texts anymore?', 'Ugh, group chat.', 'Why is it 2% already?', 'Seen at 2:14. Nice.', 'Delete. Delete. Delete.', 'This app is so slow.', 'Who is this number?', 'Oh no, I liked an old post.', 'Seventeen notifications.', 'Wait, the quiz is TODAY?', 'I hate autocorrect.', 'Low battery again.', 'Okay, that meme is good.', 'Why did I open this app?',
        '{name} posted again.', 'Ugh, {class} grades are up.', 'Send. No, unsend!', 'Where\'s the map app…', 'My screen time is embarrassing.', 'Doomscrolling.', 'That\'s a scam text.', '"Are you up?" No.', 'Mom sent a minion meme.', 'Who keeps calling me?', 'One more video.', 'Okay, one more.', 'The Wi-Fi hates me.', 'Typing… stopped typing…', '{house} tonight? Hmm.',
        'Ugh, an email from {prof}.', 'Who reacts with a thumbs up?', 'Why do I follow this guy?', 'Of course it\'s raining.', 'Forty unread emails.', 'Unsubscribe. Unsubscribe.', 'I need a bigger phone.', 'Who\'s {name} dating now?!', 'Is that our quad?', 'Downloading… forever.'
    ],
    call: ['Yeah, Mom, I\'m eating.', 'No, I\'m on campus.', 'Can I call you back?', 'Hello? Hello?', 'You\'re breaking up.', 'I said I\'d be there by {time}.', 'No, I didn\'t forget.', 'Okay, love you, bye.', 'Wait, which building?', 'I can\'t hear you!',
        'Yes, I\'m wearing a coat.', 'Grandma says hi?', 'Tell Dad I said hi.', 'I\'m at {place}. Where are you?', 'Is it about {class}?', 'Yeah, I got the package.', 'I\'ll be home {day}.', 'No, I\'m not cold.', 'Can you send money? Kidding. Mostly.', 'I passed! I think.',
        'Wait, slow down.', 'Who told you that?', 'Okay, okay, I\'m listening.', 'The dog did WHAT?', 'Put the dog on.', 'I\'m walking, it\'s loud.', 'Call {name}, not me.', 'Sorry, wrong number.', 'Mm-hm. Mm-hm. Yep.', 'I have to go to class.'
    ],
    coffee: ['Third coffee today.', 'Midterms, man.', 'Too hot. Ow.', 'This is mostly sugar.', 'Liquid motivation.', 'Why is this six dollars?', 'Coffee is a personality.', 'Ahh, that\'s better.', 'Cold already?', 'I need a refill.',
        'One more and I\'m flying.', 'Who wrote "Brain" on my cup?', 'Decaf? Who did this?', 'Okay, now I\'m awake.', '{drink} hits different.', 'My hands are shaking.', 'Coffee before {class}. Always.', 'Spilled some. Classic.', 'This is my fourth. Shh.', 'Oat milk forever.'
    ],
    stretch: ['Long day.', 'Oof, my back.', 'Ahh, that\'s the spot.', 'Too much sitting.', 'My legs fell asleep.', 'Need to hit the Rec.', 'Crack.', 'Stretching counts as exercise.', 'Ow, my shoulder.', 'Okay, I\'m loose.',
        'Desk posture is ruining me.', 'Yoga at {time}? Maybe.', 'My neck hurts from reading.', 'Gotta stay limber.', 'I\'m stiff as a board.'
    ],
    dance: ['This song slaps.', '♪ ♪', '♪ La la la ♪', 'Okay, okay!', 'Don\'t look at me.', 'I can\'t help it!', 'Turn it up!', 'My song!', 'Watch this move.', '♪ Hey! ♪',
        'Dance break!', 'No one\'s watching. Right?', 'Living my best life.', '♪ Doo doo doo ♪', 'I\'ve been practicing.', 'Spin!', 'This beat, though.', 'Shoulder shimmy!', 'Groove time.', 'Can\'t stop, won\'t stop.'
    ],
    look: ['Where\'d they go?', 'Which way is {place}?', 'Huh.', 'Did I lock my door?', 'Is that {name}?', 'Where am I parked?', 'Was it this building?', 'Weird.', 'Something smells good.', 'I\'m lost again.',
        'Was the meeting today?', 'Where\'s my group?', 'Hmm…', 'Oh, is that a dog?', 'Who\'s shouting?', 'I swear it was here.', 'Wrong building, again.', 'Which floor was it?', 'Did the bus leave?', 'Where is everyone?'
    ],
    wave: ['Hey!', 'Over here!', 'Yoo-hoo!', 'Hi, {name}!', 'HEY!', 'Wait up!', 'Hi hi!', 'Over here, dummy!', 'You see me?', 'Woo!'],
    tie: ['Hold on.', 'These laces hate me.', 'Double knot.', 'One sec.', 'Stupid shoelace.', 'There.'],
    pray: ['Please let the exam be easy.', '…amen.', 'Please, please, please.', 'Just a B. That\'s all.', 'Let {prof} be in a good mood.', 'Please curve it.', 'Help me pass {class}.', 'Give me strength.', 'One good grade. Please.', 'Thank you. Amen.'],
    pic: ['Smile!', 'Hold still!', 'One more!', 'Got it!', 'Wait, you blinked.', 'Say cheese!', 'Perfect.', 'Ooh, good light.', 'Move left. Little more.', 'Okay, one with the building.',
        'That one\'s blurry.', 'Do a silly one!', 'Posting this.', 'Look at the camera!', 'Everybody squeeze in!'
    ],
    selfie: ['Angles. It\'s all about angles.', 'Ooh, good light.', 'One more.', 'Hair check.', 'Hmm. Filter?', 'Okay, cute.', 'Wait, I blinked.', 'Golden hour!', 'Tongue out? No.', 'Posting it.',
        'Background\'s perfect.', 'Campus in the back. Nice.', 'Need a better angle.', 'Selfie number forty.', 'This is the one.'
    ],
    pose: ['Mood.', 'Main character energy.', 'Am I doing this right?', 'Hold it…', 'Model walk.', 'Strike a pose.', 'Serving.', 'Okay, how\'s this?', 'Fierce.', 'Candid. Totally candid.'],
    sit: ['Finally, a bench.', 'My feet hurt.', 'Ahh, sitting is nice.', 'Five-minute break.', 'People-watching time.', 'This bench is wet.', 'I could sit here all day.', 'Nice view.', 'Just resting my eyes.', 'Don\'t make me get up.'],
    walk: ['Late, late, late!', 'Which way was it?', 'Okay, almost there.', 'Gotta hurry.', 'So many stairs.', 'This hill, man.', 'Left or right?', 'Short cut!', 'Why is it so far?', 'Keep walking, keep walking.']
};
CHAT.watch = ['FIGHT!', 'Oh no…', 'Somebody stop them!', 'Yo, is that Danny?', 'WORLDSTAR!', 'Get him!', 'Whoa, whoa, whoa!', 'Break it up!', 'Is somebody calling the cops?', 'I\'m filming this.',
    'Not on the quad!', 'Oh, he\'s done.', 'Duck!', 'That had to hurt.', 'Is he okay?', 'Somebody call an RA!', 'Ohhh!', 'Did you see that?!', 'This is going in the group chat.', 'Again?!',
    'Typical Greek Row.', 'Somebody grab his arm!', 'He swung first!', 'Stay out of it.', 'Let\'s get out of here.', 'I\'m not getting involved.', 'Campus police are coming!', 'Over a parking spot?', 'Leave him alone!', 'That\'s a {house} thing.',
    'Ooh, right in the face.', 'Back up, back up!', 'Don\'t look, keep walking.', 'Is that blood?!', 'Ref! REF!', 'Fight! Fight! Fight!', 'Somebody call his mom.', 'He\'s got this.', 'He\'s getting wrecked.', 'I can\'t watch.',
    'Popcorn, anyone?', 'This is better than {show}.', 'Not again, guys.', 'Stop! Just stop!', 'He tripped. I saw it.', 'Rematch?', 'Yikes.', 'Okay, that\'s enough.', 'Somebody separate them!', 'Phones out!'
];
CHAT.bump = ['Watch it!', 'Whoa!', 'Excuse you.', 'Hey!', 'Easy!', 'Ow!', 'Rude.', 'Slow down!', 'Look where you\'re going!', 'Seriously?', 'Hey, careful!', 'Dude!', 'Watch out!', 'Yikes.', 'My coffee!',
    'Personal space!', 'You almost hit me!', 'Sorry! Wait, you\'re sorry.', 'In a hurry?', 'Track team tryouts are over.', 'Who taught you to walk?', 'Hey, slow down, Flash.', 'Okay, rude.', 'Excuse me?!', 'Mind the elbows!',
    'I was walking here!', 'Easy, tiger.', 'No running on the quad!', 'You dropped… never mind.', 'Late for class?'
];

// extra lines for each clique (merged into CL[k].say after load)
CHAT.clique = {
    legacies: ['My father knows the Dean. Personally.', 'This campus used to be a polo field.', 'Our house has its own crest.', 'I summer, I don\'t "go on vacation."', 'The library wing? We paid for it.', 'Ivy wasn\'t an option. Tragic.', 'My watch costs more than your car.', 'Valet parking should exist here.', 'I don\'t do public transit.', 'Grandfather built half of Calhoun.',
        'My allowance is a tax bracket.', 'Brunch is a sport.', 'Our family has a box at Nippert.', 'Do you know who I am?', 'I have a guy for that.', 'ΚΘΩ is a family tradition.', 'Sailing team is basically social.', 'Monogrammed everything.', 'The help is off today.', 'I\'m legacy at three houses.',
        'This blazer is vintage. Literally.', 'Is this the "fun" part of campus?', 'I\'ve never done laundry.', 'My trust fund trusts me.', 'Gala season is exhausting.', 'We vacation where we summer.', 'Dad says I can be anything. In the firm.', 'Tuition is a rounding error.', 'I don\'t carry cash. Or cards.', 'Polo practice ran late.'
    ],
    athletes: ['Leg day, every day.', 'Protein shake number four.', 'Coach says hydrate.', 'Two-a-days are killing me.', 'Ice bath tonight.', 'I can deadlift a pledge class.', 'Film session at six.', 'Did you see my stats?', 'Rest day? Never heard of it.', 'Bulking season.',
        'Game face on.', 'I eat for three.', 'Stretch, lift, eat, sleep.', 'Can\'t party, game {day}.', 'Bearcats, baby!', 'My hamstring is tight.', 'Practice is mandatory.', 'I\'m on a meal plan. A real one.', 'Recovery shake.', 'We\'re winning the conference.',
        'The trainer taped me again.', 'Who wants to spot me?', 'Speed and agility drills.', 'I\'ve got a scholarship to keep.', 'Lift, class, lift.', 'Cardio is a lie.', 'Coach yelled my name. Good sign?', 'Need more chicken.', 'Sore everywhere.', 'Gym at the Rec. Now.'
    ],
    studentgov: ['Point of order.', 'The motion carries.', 'Vote in the campus election!', 'Our budget is a mess.', 'I\'m drafting a resolution.', 'Quorum, please.', 'The senate meets {day}.', 'We need more parking.', 'Accountability. Transparency.', 'Sign my petition for better Wi-Fi.',
        'I\'m running for president.', 'Meeting minutes are posted.', 'Constituents first.', 'Fund the clubs!', 'Let\'s table that.', 'I have a clipboard. I\'m official.', 'Committee meeting at {time}.', 'Dining hall reform now.', 'Read the bylaws.', 'Every vote counts.',
        'We passed the bench resolution.', 'Respect the gavel.', 'Points of information only.', 'Roberts Rules, people!', 'Elections are rigged. By me.', 'I\'m on four committees.', 'Vending machine task force.', 'Bring snacks to the senate.', 'Amendment to the amendment.', 'Ask me about the budget.'
    ],
    activists: ['Ask me about the workers\' contract.', 'Sign our petition!', 'Fossil fuels out of campus!', 'The fountain wastes so much water.', 'Where does tuition go?', 'Rally at {time}!', 'Fair wages for TAs!', 'Greek life needs reform.', 'Read the zine!', 'March with us {day}.',
        'Meatless Mondays!', 'Recycle that, please.', 'The Dean dodged our email.', 'We\'re occupying the lawn.', 'Power to the students!', 'Bring a sign.', 'Teach-in at the quad.', 'Bike lanes now!', 'Divest!', 'Who owns this campus?',
        'Did you register to vote?', 'Support local farms.', 'Free textbooks for all!', 'Housing is a right.', 'No more tuition hikes!', 'We need a student union. A real one.', 'Chalk the walks!', 'Protest at noon.', 'Ask questions. Always.', 'Solidarity!'
    ],
    townies: ['College kids think they own this town.', 'The diner used to be cheaper.', 'My uncle paved this road.', 'Parking\'s a nightmare.', 'I liked Clifton before the coffee shops.', 'Students drive like maniacs.', 'Rent went up again.', 'Back in my day…', 'The Herald gets it right sometimes.', 'Keep it down at night!',
        'I\'ve lived here forty years.', 'Who are you rooting for?', 'The Anchor\'s the only real bar.', 'Townies built this town.', 'Watch out for the hill when it snows.', 'Bus is late again.', 'Gas prices, man.', 'My kid goes here. Scholarship.', 'Get off my lawn.', 'The lake was nicer before.',
        'Ruby\'s pancakes, best in town.', 'Calhoun used to be quiet.', 'I work two jobs, kid.', 'Students and their scooters.', 'The arcade\'s been here forever.', 'Hughes used to be a school.', 'Football traffic is the worst.', 'Saturday? Don\'t even drive.', 'I miss the old bowling alley.', 'You lost? Campus is that way.'
    ],
    sororities: ['Philanthropy gala in two weeks!', 'Recruitment is so intense.', 'Our house mom bakes the best cookies.', 'Formal\'s at the lake house.', 'Matching outfits, obviously.', 'Chapter meeting at {time}.', 'Sisterhood retreat {day}!', 'I need a date for formal.', 'Bid day was magical.', 'Craft night!',
        'We won Greek Week!', 'Our GPA is the highest on the Row.', 'Mixer with {house}?', 'Dress code is brutal.', 'Paddle crafting is an art.', 'Big Little week!', 'Pink is a lifestyle.', 'Brunch after chapter?', 'Service hours due {day}.', 'Our letters are vintage.',
        'Philanthropy 5K, sign up!', 'Group photo, everyone!', 'Who has the glitter?', 'Sisters before misters.', 'We\'re hosting a bake sale.', 'Chapter dues, ugh.', 'House tour at four!', 'Our composite is iconic.', 'Formal shoes are a nightmare.', 'Love you, sisters!'
    ],
    brothers: ['Who\'s got the keg key?', 'Intramurals at four.', 'Don\'t sit on that couch.', 'Chapter at seven, be there.', 'Grant\'s on the warpath.', 'Pledges, clean the porch.', 'Brotherhood forever.', 'Our composite\'s from 1952.', 'ΑΣΡ runs this Row.', 'The basement\'s off limits.',
        'Big Ed\'s kid is a pledge, huh?', 'Who ate my wings?', 'Roll call at six!', 'Party Saturday, spread the word.', 'The Dean\'s watching us.', 'Lantern Walk is coming.', 'We need more chairs.', 'Who broke the TV?', 'Pledge, fetch the cooler.', 'Throne room is sacred.',
        'ΚΘΩ is going down.', 'Rent\'s due to the house.', 'Formal date ideas?', 'Somebody fix the stairs.', 'Grill out tonight.', 'Who\'s DJing?', 'Turf war with {house}?', 'Brothers stick together.', 'Initiation is no joke.', 'Respect the letters.'
    ]
};

// ---------------------------------------------------------------- helpers
// fill {slot} words; B keeps one choice per slot for a whole conversation
function dlgFill(t, B)
{
    if (!t || t.indexOf('{') < 0) return t;
    B = B ||
    {};
    const seen = {};
    return t.replace(/\{(\w+)\}/g, (m, k) =>
    {
        const L = CHAT.slots[k];
        if (!L) return m;
        seen[k] = (seen[k] || 0) + 1;
        if (seen[k] > 1)
        {
            let v, i = 0;
            do {
                v = pick(L)
            } while (v === B[k] && i++ < 8);
            return v
        }
        if (B[k] == null) B[k] = pick(L);
        return B[k]
    })
} /* a second {name} in the same line is a different person */
function dlgLine(L, B)
{
    return dlgFill(pick(L), B)
}
// a conversation script for where/when it happens
function dlgConv(n)
{
    const C = CHAT.conv,
        night = NIGHT > .55,
        hr = (S && S.gt != null) ? S.gt : 12,
        z = n && n.zone || '',
        W = {
            study: 3,
            party: night ? 3 : 1,
            greek: z.startsWith('greek') ? 3 : 1,
            sports: z === 'ath' ? 4 : 1.2,
            food: z === 'down' ? 3 : 1.5,
            gossip: 2,
            dating: 1.5,
            money: 1,
            dorm: 1.2,
            weather: .8,
            town: z === 'down' || z === 'heights' ? 3 : .6,
            tech: 1.2,
            family: .8,
            jobs: .8,
            campus: 1.5,
            night: night ? 3 : 0,
            morning: hr < 11 ? 3 : 0,
            plans: 1.2,
            music: .8,
            sleep: 1,
            pets: .7,
            breaks: .6,
            odd: 1
        };
    if (night) W.study = 1.5;
    let s = 0;
    for (const k in W)
        if (C[k] && C[k].length) s += W[k];
    let r = rnd() * s;
    for (const k in W)
    {
        if (!C[k] || !C[k].length) continue;
        r -= W[k];
        if (r <= 0)
        {
            const B = {};
            return pick(C[k]).split('|').map(l => dlgFill(l, B))
        }
    }
    return pick(C.study).split('|')
}
// distinct lines the dialogue can produce (each slot combination counts once)
function dlgCount()
{
    const S_ = CHAT.slots,
        f = t =>
        {
            const ks = [...new Set((t.match(/\{(\w+)\}/g) || []).map(x => x.slice(1, -1)))];
            return ks.reduce((p, k) => p * (S_[k] ? S_[k].length : 1), 1)
        };
    let hand = 0,
        all = 0;
    const add = t =>
    {
        hand++;
        all += f(t)
    };
    for (const k in CHAT.conv)
        for (const c of CHAT.conv[k])
            for (const l of c.split('|')) add(l);
    for (const L of [CHAT.react, CHAT.laugh, CHAT.hi, CHAT.bye, CHAT.watch, CHAT.bump]) L.forEach(add);
    for (const k in CHAT.solo) CHAT.solo[k].forEach(add);
    for (const k in CHAT.clique) CHAT.clique[k].forEach(add);
    let convs = 0;
    for (const k in CHAT.conv) convs += CHAT.conv[k].length;
    return {
        handWritten: hand,
        distinct: all,
        conversations: convs
    }
}
// merge the extra clique lines once (fill-ins are drawn fresh each time they're said)
(function dlgMerge()
{
    try
    {
        for (const k in CHAT.clique)
            if (CL[k]) CL[k].say = (CL[k].say || []).concat(CHAT.clique[k])
    }
    catch (e)
    {
        console.warn('dlgMerge', e)
    }
})(); /* {slots} in these are filled when said (bubble) */
