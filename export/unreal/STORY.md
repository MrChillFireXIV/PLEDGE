# PLEDGE: story script

Generated from the game (V559) by tools/ue-export. Chapter → quest → step, with every written line in play order. Speaker IDs match DT_Characters.

## Chapter 1: Rush Week

### Pledge Class Meeting (c1gather, main, from grant)

1. Go: Grant wants a word with the new pledge. Go see him in the throne room.

2. Card: Pledge Class Meeting
   > **Grant Ashby · Chapter president**: The throne room goes quiet. Grant stands, and the propeller on your head hums when you turn. "Good. Pledge class, living room, now. I have something to tell all of you, and I'm only saying it once."  
   > _Danny: "Yes, sir."_

3. Scene `pqIntro`
   - grant: One more thing, {R_.n}. Every pledge in this house carries a quota. The job is not a costume. It is a debt.
   - grant: Three ways to pay it. One: do the job. {D.tv}, {D.t} times. Different people. I will know. /  When a brother asks, you deliver. I will know. /  Press T. I will know.
   - grant: Two: five special cases around campus. Places where a {R_.n} is expected to show up. They are marked. Go to each one.
   - grant: Three: three trials that only a {R_.n} can run. Also marked. Pass all three.
   - grant: The patch under your job shows the number. Nobody walks into Hell Week under one hundred percent. Nobody.
   - Danny: (A quota. Of course there is a quota.)

### Make Your Decision (c1decide, main, from grant)

1. Go: Go to the throne room and give Grant your answer.

2. Card: Make Your Decision
   > **Grant Ashby · Chapter president**: Grant leans forward on the throne. "Kowalski. You fought for this house. You fixed my lights. And the Dean had you in her office today." He lets that hang. "So. Are you in, or are you out?"  
   > _Danny: "I'm in." / "My dad would kill me if I said no. …I'm in."_

3. fx

4. Card: The Propeller Hat
   > **Grant Ashby · Chapter president**: "One more thing." Grant reaches under the throne and tosses you a maroon beanie with a plastic propeller on top. "That's your propeller hat. Every pledge wears the propeller hat. Every day. Until the Lantern Walk. Take it off and I will hear about it."  
   > _Danny: Put it on_
   - TITLE: PLEDGE CLASS UNLOCKED

### Meet the Dean (c1dean, main, from dean)

1. Scene `c1DeanCine`
   - bros[1]: Old house. Bad wiring.
   - bros[0]: …Yes, ma'am.

2. Go: Go to the Dean's office in Van Wormer Hall.

3. Scene

4. Card: Classes
   > **Dean Margaret Halvorsen · Dean of Students**: "Sit. You're a scholarship student, Mr. Kowalski. That means this university is paying for you to be here, and it expects something back." "Classes meet every weekday: nine in the morning and one in the afternoon. Curfew is eleven." She turns a form around and slides it across the desk. "Which brings me to this. You never declared a major, Mr. Kowalski. Your major decides which three colleges will have you. Choose carefully. I don't process changes."  
   > _Danny: "Understood."_
   - TITLE: CLASSES UNLOCKED

5. Scene `mjPick`

6. fx

7. Card: A Question
   > **Dean Margaret Halvorsen · Dean of Students**: "Now." She folds her hands. "You were in that house last night. You went down into that basement, didn't you? Don't look so surprised. Somebody always tells me." "Have you seen anything I should know about?"  
   > _Danny: Tell her about the haze room in the basement / "It's a good house. I didn't see anything." / "I just got here. Ask me in a month."_

### Investigate the Blackout (c1blackout, main, from grant)

1. Scene `c1PartyIntro`
   - TITLE: THE RUSH PARTY
   - grant: MINGLE.

2. Scene `c1BlackoutCine`

3. Card: Blackout
   > **Grant Ashby · Chapter president**: Grant finds you in the dark with his phone flashlight in your face. "Kowalski. The fuse box is in the basement. Door at the west end of the hall. Padlock's off; some of the brothers are already down there. The fuse room has a keypad. I change the code every semester and I never remember it, so don't ask me. Get the lights back on before these people walk across the street and tell Kappa Theta we can't throw a party." He lowers his voice. "And whatever you see down there, you didn't see it."  
   > _Danny: "On it."_

4. Go: Go down to the basement. The door is at the west end of the hallway.

5. Objective: Find the fuse room door with the keypad (north-west corner of the basement).

6. Go: Pull the main fuse lever.

7. Go: Sneak back up the stairs. Two brothers are checking the basement (C to sneak).

8. Card: Lights On
   > **Grant Ashby · Chapter president**: Grant is waiting at the top of the basement stairs. Behind him, the house is thumping again. "Lights are on, and the whole Row came back inside like nothing happened. Not bad, rushee." His eyes go to the basement door. "You went past the haze room to get there." It isn't a question. "Whatever you saw down there, you didn't see. Understood?"  
   > _Danny: "I didn't see anything." / "I saw plenty."_

9. Scene `c1NightEnd`
   - ?: The party rages until three in the morning. You fall asleep on the living-room couch with a party hat stuck to your face. At nine, someone starts pounding on the front door like they own the place. _(Danny: Get up)_

### Attend the Rush Party (c1party, main, from grant)

1. Scene `c1PartyOn`
   - ?: He's breathing, but he won't wake up when you shake him. His lips are pale and his hand is cold. This is way above a rushee's pay grade. Find Grant. Now. _(Danny: Find Grant)_

2. Objective: ○ Meet 3 brothers, +20 each (0/3) ○ Find Dylan's phone ○ Get help for the passed-out guy ○ Beat a pledge at beer pong

### Survive the Rivalry (c1rival, main)

1. Scene `c1RivalCine`

2. Objective: Fight off Kappa Theta Omega. Knocked out: 0 of 8. Don't go down.

3. Scene `c1RivalEndCine`
   - K[0]: Alright, ALRIGHT. We're going.
   - K[2]: My nose… I think he broke my nose…
   - K[0]: Enjoy your little party, ΑΣΡ. We'll be back. Count on it. _(Danny: "We'll be here.")_
   - al: Yeah, keep walking! And tell your moms we said hi!

4. Card: Survive the Rivalry
   > **Tank Hale · ΑΣΡ Brother**: Tank Hale comes down off the porch steps and looks at you like he's seeing you for the first time. "Rushee! Where'd a scrawny kid like you learn to hit like that? Kappa Theta's gonna remember your face now. That's good AND bad."  
   > _Danny: "My dad taught me. Big Ed Kowalski."_

5. fx
   - TITLE: CLIQUES UNLOCKED

6. Card: Frat Turf
   > **Tank Hale · ΑΣΡ Brother**: Tank leans on the porch rail and nods out at the road. "Kappa Theta was never the only house with a chip on its shoulder, rushee. Every chapter on campus holds a piece of ground. We call it turf. A house's brothers stand on theirs, and nobody else's brothers set foot on it. Everyone who isn't in a house just cheers for whoever's ground they're standing on."  
   > _Danny: "Turf. Got it."_

7. fx

8. Objective: Look over your campus map. Press M to open it, and M again to close it.
   - TITLE: FRAT TURF UNLOCKED

### First Task (cater, main, from grant)

1. Go: Go back to Grant in the throne room.

2. fx
   - TITLE: MAP UNLOCKED · PRESS M

3. Card: First Task
   > **Grant Ashby · Chapter president**: Grant pulls a folded campus map out of his back pocket and slaps it against your chest, then a crumpled twenty. "Take this. It's a map, and you're going to use it, because I'm not sending a search party after you. Now listen. Rush party is TONIGHT and this house has nothing. No chips, no Genesee, no decorations. Here's twenty bucks. That's every dollar the chapter can spare, so make it stretch. Bring it all back to the front yard, and don't embarrass me." Your campus map is now unlocked. Press M any time to open it. (Tab opens your planner.)  
   > _Danny: Shop at Hank's Market downtown and make the money stretch / "Borrow" supplies from the Tangeman Center loading dock after 9 PM / Ask the sisters of Delta Lambda Phi for help_

4. Go: Bring the party supplies back to the ΑΣΡ front yard

### Meet the Brothers (c1meet, main, from marcus)

1. Go: Find Grant Ashby, the chapter president. He's inside the ΑΣΡ house, in the throne room.

2. Card: Meet the Brothers
   > **Grant Ashby · Chapter president**: Grant Ashby doesn't get up from the throne. "Kowalski. Big Ed's kid. Word is your old man drove a mower into a fountain. Legends don't pay dues, Kowalski, and they don't get you letters. It's rush week. You're nobody here until I say you're somebody." "Go talk to my pledges. Find out what this house is. Then we'll see if you're worth a bid."  
   > _Danny: "Yes, sir." / "I'm not my dad."_

3. Objective: Talk to the pledges about the fraternity (0/3). Look for the propeller hats.

4. Card: Meet the Brothers
   > ****: Three pledges, three different stories. Grant wants to see you again in the throne room.

### Arrive on Campus (c1arrive, main, from marcus)

1. Scene `c1IntroCine`
   - Big_Ed_Kowalski: MAKE ME PROUD!
   - TITLE: FIND THE HOUSE

2. Go: Ask around campus how to get to Alpha Sigma Rho on Greek Row. No map: press E to ask people for directions.

3. Card: Alpha Sigma Rho
   > **Marcus Bell · ΑΣΡ Pledge**: A guy in a maroon pledge shirt and a propeller beanie looks up from the porch steps. "You lost? You've got the look. Duffel bag, no map, slightly sunburned. I'm Marcus. Pledge. Weather Pledge, technically. Don't ask."  
   > _Danny: "Danny Kowalski. My dad says he was the best brother this house ever had."_

4. Card: Alpha Sigma Rho
   > **Marcus Bell · ΑΣΡ Pledge**: "Kowalski? Wait. BIG ED? The guy who drove a riding mower into the Dean's fountain? There's a picture of that in the house." He grins. "Okay. Grant's gonna want to meet you. He's inside, in the throne room."  
   > _Danny: "…A throne. Okay."_

### Side: Get Out the Vote (flyers, side, from priya)

1. Card: Get Out the Vote
   > **Priya Nair · Student Gov Treasurer**: "The dining hall vote is Thursday and nobody knows. Can you post flyers at the Herald, the Rec Center and Ruby's Diner? I have four committee meetings today."

2. Go: Post a flyer at the Harrowgate Herald (1 of 3)

3. Go: Post a flyer at the Campus Rec Center (2 of 3)

4. Go: Post a flyer at Ruby's Diner (3 of 3)

5. Go: Report back to Priya on the quad

6. Card: Get Out the Vote
   > **Priya Nair · Student Gov Treasurer**: "All three? You might be the most useful person on this campus. Here are my econ notes. They're color-coded."

### Side: The Tip Jar (tipjar, side, from marisol)

1. Card: The Tip Jar
   > **Marisol Vega · Waitress at Ruby's**: "Some rich kid in a sailing jacket grabbed my tip jar off the counter and ran. Two weeks of tips. He's out behind the Rusty Anchor bragging about it right now."

2. fight

3. Go: Return the tip jar to Marisol outside Ruby's

4. Card: The Tip Jar
   > **Marisol Vega · Waitress at Ruby's**: "Every last dollar. You're all right, college boy. Take a burger, and don't let Lou tell you otherwise."

### Side: Lost Keys (keys, side, from gus)

1. Card: Lost Keys
   > **Gus Pappas · Groundskeeper**: "Thirty-one years I've kept this campus, and today I lose the master key ring. I was fixing the west stadium bleachers this morning. Find 'em and I'll make it worth your while."

2. Go: Search under the west stands at Nippert Stadium for Gus's keys

3. Card: Lost Keys
   > ****: Under the bleachers: a ring of forty-one keys, two gum wrappers, and a tarnished Alpha Sigma Rho pin. Someone scratched a date on the back: 10/31/19.

4. Go: Bring the keys back to Gus on the quad

5. Card: Lost Keys
   > **Gus Pappas · Groundskeeper**: "You're a lifesaver, kid. Here's twenty. And this one's a spare for the TUC basement. If anybody asks, you didn't get it from me."

## Chapter 2: The Alumni Gala

### King of the Hill (c2koth, main)

1. Scene `c2KothIntro`
   - grant: GENTLEMEN! The main event! King of the Hill!
   - grant: Every pledge who wants his letters steps into that cage. Three rounds. Last pledge standing takes the hill, and our generous alumni take their winnings.
   - grant: Kowalski. You're first in. Don't embarrass me in front of Mr. Pell. _(Danny: "Wait, what—")_

2. Objective: Become the last pledge standing.

3. Scene `c2KothWin`
   - TITLE: LAST PLEDGE STANDING
   - pell: Big Ed's boy. Well, well. {b} thousand on you at five to one. I just made a great deal of money on you, son. / Big Ed's boy. Well, well. {b} thousand on the right horse, and the right horse was you. Five to one, son. / Big Ed's boy. Well, well. Twenty-five thousand on whoever was still standing, and that's you. Five to one, son.
   - pell: Consider Alpha Sigma Rho… funded. Half of it goes to the house, as promised. And consider yourself noticed. _(Danny: "…Thank you, sir?")_

4. Scene `c2End`
   - ?: You wake up on the couch with your tux in a heap on the floor and one shoe missing. Your hands ache. Your phone has forty texts from numbers you don't know, all saying some version of "Congrats, champ." The propeller hat is still on your head. Somebody taped a hundred-dollar bill to it. _(Danny: Peel it off)_

### The After Party (c2after, main, from grant)

1. Scene

2. Go: Follow the alumni and brothers down into the basement.

3. Scene `c2AfterIntro`
   - TITLE: FIGHT NIGHT
   - g: Supplies to the alumni. Do your pledge job. Don't get in the way of a fight, and don't get… cornered. _(Danny: "Cornered?")_
   - g: Get to work, Kowalski.

4. Objective: ○ Deliver champagne, towels and ice to the alumni (0/6) ○ Fetch what the alumni need from your pouch (0/3)

### The Donation Pitch (c2pitch, main, from grant)

1. Scene

2. Card: Impress the Donor
   > **Grant Ashby · Chapter president**: Grant waves you over to the throne room, where Augustus Pell is inspecting the throne like he's thinking of buying it back. "Mr. Pell, this is Kowalski. One of our most promising pledges." Under his breath: "Say something impressive."

3. Scene
   - Augustus Pell · Class of '71: "Well, pledge? Impress me."

4. Scene `c2PitchRun`

5. fx

6. Scene

7. Objective: Find out why the alumni keep sizing up the pledges (0/3 clues). Ask alumni, and listen near the basement door.

8. Scene `c2Reveal`
   - pell: You've been asking questions, Kowalski. Good. Curious men make the best investments.
   - pell: Let me be straight with you. A house is just bricks. We don't write checks for bricks. _(Danny: "Then what are the checks for?")_
   - brandt: For you, kid. The new class. Every year we come back, we have a nice dinner, and then we find out what the new boys are made of.
   - pell: Downstairs. Where it counts. The pledge who's still standing at the end of the night? That's where the real money goes. Half to the house, half to whoever backed him. _(Danny: "…You're betting on us.")_
   - brandt: Betting, investing. Tomato, tomahto.

### Working the Room (c2room, main, from grant)

1. Scene `c2GalaIntro`
   - TITLE: THE ALUMNI GALA
   - ostrander: Augustus! I hear the new boat is parked in my slip.
   - pell: Your slip, Gil? I bought that marina in 1988.
   - ostrander: …Ha! HA! Good one. Good one.
   - grant: Smile. Pour. Listen.
   - grant: And if anybody asks, the BROTHERS did all of this.
   - Danny: (Smile. Pour. Listen. Got it.)

2. Objective: ○ Introduce yourself to three wealthy alumni (0/3) ○ Learn who's likely to donate: ask what they do (0/4) ○ Keep the champagne flowing (0/6) ✓ Never admit the pledges did all the work

### Pledge Labor (c2prep, main, from grant)

1. Card: Pledge Labor
   > **Grant Ashby · Chapter president**: "You heard the speech. Here's the actual work." "One: nobody serves my alumni in a hoodie. Get a tux. Your own money. Two: make my house look like a ballroom. Three: champagne from Hank's, catering from Ruby's. Both go on the house account, so don't make me regret it. Four…" He looks around the living room. "…hide everything the alumni shouldn't see."  
   > _Danny: "On it."_

2. Objective: ○ Buy a formal tux at the Lucky Pawn counter ($75 · you have $5)     ○ Champagne at Hank's (house account)     ○ Catering at Ruby's (house account) ○ Decorate the ballroom (0/6) ○ Gala supplies to the kitchen (0/2) ○ Hide the house's questionable condition (0/4)

3. Go: Tell Grant the house is ready. He's on his throne in the throne room

4. Card: Pledge Labor
   > **Grant Ashby · Chapter president**: Grant walks the house slowly. He straightens one tablecloth, nods at the champagne tower, and almost smiles. "It'll do. Gala starts at eight. Be in that tux and be invisible."  
   > _Danny: "Yes, sir."_

### Side: Say Cheese (yearbook, side, from tess)

1. Card: Say Cheese
   > **Tess Okafor · Yearbook Editor**: "Hey. You. You've got a face that says 'has free time.' I'm Tess, I run the yearbook, and my entire photo staff just quit to start a podcast." She pushes a beat-up film camera into your hands. "Every landmark on campus needs a shot before the book goes to print. I'll pay. Start with the fountain on Campus Green, it's the easy one."  
   > _Danny: "Fine. One photo."_

2. Go: Take a yearbook photo of Campus Green fountain (press E there)

3. Card: Say Cheese
   > ****: You line up the shot, count to three, and the shutter clicks. Somewhere behind you a tour guide is explaining the fountain's history to nobody.  
   > _Danny: Take it back to Tess_

4. Go: Show Tess the photo outside the TUC

5. Card: Say Cheese
   > **Tess Okafor · Yearbook Editor**: "Okay, that's actually good. Don't let it go to your head." She flips open a notebook full of landmark names. "There are 58 shots I still need. Find them, press E, and I'll pay a bonus every ten. Your Planner has a Yearbook page now so you can keep track."  
   > _Danny: "Deal."_

### Big Brother (bb2, side)

1. error

### Big Brother (bb1, side)

1. error

## Chapter 3: The Cocaine Ring

### Framing (c3frame, main, from grant)

1. fx

2. Card: Framing
   > **Grant Ashby · Chapter president**: He has the Herald open on his lap. KTO SHUT DOWN IN COCAINE RAID. He looks happier than you have ever seen him. "One down. Three houses still know everything we know. ΩΨΔ, ΚΑΝ, ΓΩΖ." He slides three small packages across the arm of the throne. "Under the dining table, in each house. Then one anonymous phone call, and Alpha Sigma Rho is the only house left that knows anything."  
   > _Danny: Take the packages / "These are our partners."_

3. Scene `c3FrameBags`
   - grant: Three. One per house.

4. Objective: Plant a stash in each ring house without being seen (0/3) · bags on you: 3 ○ ΩΨΔ house, under the dining table ○ ΚΑΝ house, under the dining table ○ ΓΩΖ house, under the dining table

5. Scene `c3FrameCine`
   - Caller: Harrowgate police? There are people being held hostage. On Greek Row.
   - Caller: Omega Psi Delta. Kappa Alpha Nu. Gamma Omega Zeta. They've got people locked up over cocaine money. Guns, everything. Please hurry.
   - Caller: The cocaine? Under the dining tables. All three houses.
   - Caller: No. No names.
   - lead: POLICE! SEARCH WARRANT!
   - Detective_Alana_Ruiz: No hostages. Not in any of the three houses. Just this, under the dining table, exactly where the caller said.
   - Reporter: Detective! Is this connected to the Kappa Theta Omega raid?
   - Detective_Alana_Ruiz: No comment.

6. Go: Go home. ΑΣΡ is throwing a party tonight

7. Scene `c3CokeParty`
   - pour: MAKE IT RAIN, BOYS!
   - n: SNOW ANGELS!
   - t: WOOOOOOO!
   - g: LAST! HOUSE! STANDING!

8. Card: Framing
   > **Grant Ashby · Chapter president**: Grant climbs onto the coffee table, white to the eyebrows, and raises a glass. "To the last house standing!" Fourteen brothers and a pledge class roar back. You raise your glass too. It's water. Nobody notices.  
   > _Danny: "To the last house standing."_

### Cocaine Empire (c3empire, main)

1. fx

2. Scene `c3WindowCine`
   - pups[0]: Is that... a DJ? | Oh my god. Look at the DJ.
   - pups[2]: Is that powder on the piano?
   - pups[1]: It is on every surface in there.

3. Card: Cocaine Empire
   > ****: The six of you stand on the ΚΘΩ lawn. Through the windows you can see the party: navy blazers, a DJ, and on every flat surface, white powder. One of your pledges finds a bag on the porch, does something to it with a car key, and passes it around. You don't take any. Everybody else does.  
   > _Danny: Kick the door in_

4. Objective: Storm ΚΘΩ: throw coke in their faces (0/10)

5. Scene `c3CopsCine`
   - pls[1]: SIRENS! GO GO GO!
   - pls[3]: The back door! THE BACK DOOR!
   - cops[0]: HARROWGATE PD! HANDS! LET ME SEE HANDS!
   - bros[0]: *ACHOO* It's flour. This is a baking party.
   - cops[2]: Nobody move. Everybody stays on the floor.
   - bros[4]: My father is going to hear about this.
   - NARRATION: Danny
   - cops[1]: Somebody get Detective Ruiz in here.

6. Card: Cocaine Empire
   > ****: Sirens. Somebody on the Row called it in. Then the front door opens and there is a lot of shouting about hands. Ten ΚΘΩ brothers are sitting on their own floor with white faces, sneezing. The pledges are gone out the back. You are somehow standing behind a pillar.  
   > _Danny: Stay behind the pillar_

7. Card: Cocaine Empire
   > **Detective Alana Ruiz · Harrowgate PD**: She walks the room slowly, the way Grant walked the ballroom. She stops at Preston Vanderhall, who is sobbing into a throw pillow with his face dusted white. "Kappa Theta Omega. Possession with intent, on your own floor, in front of a detective." She almost smiles. "This chapter is closed."  
   > _Danny: Slip out the back_

### Accusations (c3accuse, main, from grant)

1. Card: Accusations
   > **Grant Ashby · Chapter president**: The front door shuts on the cruiser's lights. Grant doesn't sit down. "My treasurer gets taken off the street on Thursday. On Friday there is a detective on my lawn. That is not two problems. That is one problem." He looks at Wes. "Who was under the hoods?"  
   > _Danny: Continue_

2. Card: Accusations
   > **Wes Morrow · ΑΣΡ Treasurer**: "I never saw a face. I told Danny. One of them did the talking, the rest just stood there." He swallows. "But it gets worse. I checked the safe the second I got upstairs."  
   > _Danny: Continue_

3. Card: Accusations
   > **Owen Park · Big Brother**: Owen has a torn ledger page balled in his fist. "Four thousand dollars. That's what's missing from the ring fund. Wes counted it twice. And nobody broke that lock." He looks around the room. "Somebody used a key."  
   > _Danny: Continue_

4. Card: Accusations
   > **Brett Calloway · Brother**: "Funny how YOU got a new truck last week, Tank."  
   > _Danny: Continue_

5. Card: Accusations
   > **Tank Hale · Big Brother**: "It was a gift, Brett. Back off. You want to talk about money? Funny how Reese pulled up in a brand-new Range Rover on Monday."  
   > _Danny: Continue_

6. Card: Accusations
   > **Reese Whitford · Brother**: "Don't look at me, Tank. My dad paid for the Range Rover. My dad paid for this FLOOR. If anyone's stealing, it's the pledge." Everyone looks at you.  
   > _Danny: "I gave Grant what I owed him. Ask him." / "Wow. Okay."_

7. Card: Accusations
   > ****: Somebody throws the first punch. Nobody remembers who. Then the whole living room is swinging.  
   > _Danny: Break it up_

8. Objective: Break up the brawl: put down the four brothers swinging at you

9. Card: Accusations
   > **Wes Morrow · ΑΣΡ Treasurer**: Wes is standing in the doorway with a laptop. "Can everybody stop hitting each other? The safe upstairs has a camera. Nobody ever checks the camera."  
   > _Danny: "Show me."_

10. Go: Check the safe and the security camera in the upstairs bedroom

11. Scene `c3CctvCine`

12. Card: Accusations
   > ****: On the laptop, timestamped 3:12 AM Thursday: two guys in navy blazers walk into the bedroom with a key, open the safe, and fill a gym bag. One of them looks straight into the camera and gives it the finger. The ring on his finger has three Greek letters on it. ΚΘΩ.  
   > _Danny: "Kappa Theta Omega."_

13. Card: Accusations
   > **Wes Morrow · ΑΣΡ Treasurer**: Wes has gone white. He leans in until his nose is almost on the screen. "That ring. Pause it. That RING." He points with a hand that still has tape glue on the wrist. "The one under the hood who did all the talking. He kept tapping it on the arm of my chair. All night. Tap, tap, tap." "It was them. The money and me. The same guys."  
   > _Danny: "Preston."_

14. Card: Accusations
   > **Grant Ashby · Chapter president**: "Kappa Theta Omega. They robbed my safe, they taped my treasurer to a lawn chair, and the same week there's a detective on my lawn asking about hats." He cracks his knuckles. "They wanted the books so they could hand us to the police and keep the Row for themselves. Fine. Now I know whose house to burn down." "I told you this morning: fourteen brothers on their lawn is a war. So the brothers will be nowhere near that house. The pledges will." "Get the pledge class together. Five of them. Tonight you storm ΚΘΩ."  
   > _Danny: "Five pledges. Tonight."_

15. Objective: Recruit pledges for the hit on ΚΘΩ (0/5): find them around the house and campus

16. Go: Grab ten bags from Grant's stash: the footlocker beside the throne

### Disappearance (c3missing, main, from grant)

1. fx

2. Card: Disappearance
   > **Grant Ashby · Chapter president**: "Wes didn't come home Thursday. Phone's off, bed's untouched. That guy has never missed a night in his life." "Start where he hides: the library, the fountain, the Union. And Danny? Wes doesn't go anywhere without the books. If you find them first, they come straight to me."  
   > _Danny: "On it."_

3. Objective: Find what happened to Wes (0/3) ○ A clue somewhere on campus ○ A clue somewhere on campus ○ A clue somewhere on campus

4. Go: Take the note to Grant. He's inside the ΑΣΡ house, in the throne room.

5. Card: Disappearance
   > **Grant Ashby · Chapter president**: He reads the note twice. Then he turns it over, like the back might have a signature on it. "No name. No letters. 'Bring the books.'" He folds it into his pocket. "Somebody on this campus knows exactly what my treasurer carries around."  
   > _Danny: "So who has him?"_

6. Card: Disappearance
   > **Reese Whitford · Brother**: "Who cares who? There are fourteen of us. We walk over to that loading dock right now and we take him back." Half the room is already standing up.  
   > _Danny: Continue_

7. Card: Disappearance
   > **Grant Ashby · Chapter president**: "Sit. Down." "Whoever did this wears letters too. I send this whole house across campus in daylight and by tonight it's a war between fraternities, with every brother on the Row picking a side and the police taking pictures from the curb. That is exactly what somebody wants." "So nobody goes. Nobody but two." He points. "Danny. They asked for you alone, so they get you. And Tank, because 'alone' is a suggestion."  
   > _Danny: "Just the two of us." / "Two against how many?"_

8. Card: Disappearance
   > **Tank Hale · Big Brother**: "Loading dock behind Tangeman. I know it." He grabs his keys off the hook and heads for the door. "Stay behind me until it starts. Then stay next to me."  
   > _Danny: "Let's go get Wes."_

9. Scene `c3WesBackCine`
   - w: MMPH! MMMPH!
   - g1: Nobody touches him until he tells us where the books are.
   - g2: He keeps saying 'mmph.' I think that means no.
   - w: MMMPH!!

10. fight

11. Go: Untie Wes from the lawn chair
   - w: They wanted the BOOKS, Danny.

12. Scene `c3WesTalk`

13. Go: Walk Wes home to the ΑΣΡ house

14. Card: Disappearance
   > **Detective Alana Ruiz · Harrowgate PD**: A police cruiser is parked on the ΑΣΡ lawn, lights turning slowly. A detective in a grey coat is standing very close to Grant. "A bag of cocaine was found at a Gamma Omega Zeta party this week, Mr. Ashby. The kid who had it says he got it downtown, and the man who sold it to him got it from 'a guy in a propeller hat'. You have a lot of those over here."  
   > _Danny: Continue_

15. Card: Disappearance
   > **Grant Ashby · Chapter president**: "Detective, our pledges wear those hats so the whole campus can see them doing community service. It's a tradition. It builds character." He smiles. She doesn't.  
   > _Danny: Continue_

16. Card: Disappearance
   > **Detective Alana Ruiz · Harrowgate PD**: "I shut down a chapter in Ohio last spring for less than this." She hands Grant a card. "Call me when you remember something." The cruiser leaves. Grant waits until it turns the corner, then looks at Wes, then at you. "Inside. Now."  
   > _Danny: Go inside_

### The Executive Secret (c3secret, main, from grant)

1. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: "Come here, Danny. Closer. What I'm about to say doesn't leave this house. The floors, the arcade, the theatre screen. You really think one gala paid for all of that? The gala paid for the walls. Something else paid for everything inside them. There's a ring on this campus, and Alpha Sigma Rho sits at the middle of it. Cocaine. Five houses, one supply, and I am the one who holds it together."  
   > _Danny: "…Cocaine?" / "You're joking."_

2. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: "Don't look at me like that. Half this campus is already buying it. The only question was ever who sells it, and whether they do it clean. We do. No freelancers, no stupid kids with a scale and a mouth. The product moves through five chapters. The money comes back through me. Everybody takes a cut, and nobody has to get their own hands dirty. Mostly nobody."  
   > _Danny: "And I'm in this how?" / "I should walk away."_

3. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: "You're in it because the house needs a new pair of hands, and yours are clean. Nobody has looked at you twice yet. That's worth more than money right now. The people who make the ring work are on their way up. Time you met the board."  
   > _Danny: "Alright. I'm ready." / "Who are they?"_

4. Scene `c3BoardCine`

5. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: Four men in good coats have filed in and stand in a loose half-circle around the throne. Nobody is sitting. Nobody is touching the silver tray at Grant's feet, where five bricks wrapped in plastic catch the light. Everybody is looking at it anyway. Grant does not get up. "Danny. Step up where they can see you. Gentlemen, this is the pledge I told you about."  
   > _Danny: "Gentlemen." / "You told them about me?"_

6. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: "Five houses. Every man in this room could ruin me with one phone call, and every one of them needs me more than they'd admit. Be polite. Let them talk first. Don't shake a hand that isn't offered."  
   > _Danny: "Got it."_

7. Card: The Executive Secret
   > **Preston Vanderhall · ΚΘΩ President**: Preston Vanderhall turns a crystal glass in his fingers, one he clearly brought from home. He does not offer you one. "Preston Vanderhall. Kappa Theta Omega, fourth generation. My grandfather's name is on the building you walked past to get here. We don't sell anything, Danny. We make introductions. A trustee takes your call. A bank forgets to ask a question. Old money never carries. It just knows exactly who does."  
   > _Danny: "Nice to meet you, sir." / "Your guys jumped me on our lawn."_

8. Card: The Executive Secret
   > **Milton Cho · ΩΨΔ President**: Milton Cho is writing in a leather planner and does not look up until he has finished the sentence. When he does, his smile is perfectly polite and completely empty. "Milton Cho. Omega Psi Delta, student government. Every event permit, every noise complaint, every room reservation on this campus crosses my desk. Paperwork only exists if somebody files it. I know which Dean is free on Thursdays, and which one isn't."  
   > _Danny: "Thursdays. Noted."_

9. Card: The Executive Secret
   > **Brock Ramirez · ΚΑΝ President**: Brock Ramirez crushes your hand, then pats it afterwards like he's sorry he broke something. He is grinning the whole time. "Brock! Kappa Alpha Nu! Bro. Every lacrosse guy, every linebacker, every Friday night in the county. Biggest crowd on campus, and nobody on my side is gonna ask where it came from. I just need it to show up. Cold. On time. Cool?"  
   > _Danny: "Ow. Yeah. Cool."_

10. Card: The Executive Secret
   > **Dorian Vance · ΓΩΖ President**: Dorian Vance leans in the doorway, a key ring spinning on one finger. He has been watching your hands since you walked in. "Dorian Vance. Gamma Omega Zeta. I bring the wheels nobody pulls over, and a family lawyer who has never lost a case that mattered. If a bag has to move at three in the morning, it moves. If a cop gets curious, he gets a phone call. Try not to be the reason I need either."  
   > _Danny: "I'll be careful."_

11. Card: The Executive Secret
   > **Grant Ashby · Chapter president**: "And Alpha Sigma Rho brings the house. Five chapters, one supply, nobody steps on anybody's turf. The gala paid for the walls. This pays for everything else." He holds out a paper bag. "Five eight-balls. Downtown, by the shops, there are people who will pay cash and never ask a question. I want eighty back. Whatever you get over that is yours. Don't get creative." "Everybody starts at the bottom, Danny. Even me, once. Prove you can move it quietly, and you never stand on a sidewalk again."  
   > _Danny: Take the bag / "This is insane." (take it anyway)_

12. Objective: Sell the five 8 balls to the people sleeping rough downtown (0/5)

13. Go: Bring the money back to Grant at the house

14. Card: The Executive Secret

### New Lavish House (c3house, main, from grant)

1. Card: New Lavish House
   > **Grant Ashby · Chapter president**: "The alumni were generous. Very generous. So we're building a third floor: a game room, a theatre, and a basketball court, because I have always wanted to dunk on Tank indoors." "The brothers already built the stairs. You're building everything else."  
   > _Danny: "Where do I start?"_

2. Objective: ○ Hang drywall on the new walls ○ Lay the new floors (carpet, and hardwood for the court) ○ Wire up the lights at the breaker panel ○ Mount the theatre screen and speakers ○ Set up the basketball hoops

3. Card: New Lavish House
   > **Tank Hale · Big Brother**: "Walls up, floors down, lights on. Not bad for a pledge." "Truck's on the front lawn. Couches, the theatre seats, the arcade, two paintings that cost more than your car. Up three flights. One at a time. Scratch anything and you're paying for it."  
   > _Danny: "Up three flights. Got it."_

4. Objective: ○ Leather sectional → game room ○ Theatre recliners → theatre ○ Arcade cabinets → game room ○ Painting: "The Founders, 1952" → game room wall ○ Painting: Pell's yacht, The Lantern → theatre wall Grab the next load from the moving truck on the front lawn

## Chapter 4: Homecoming

### The Unexpected Starter (c4game, main)

1. Go: Visit the team's practice facility at the Armory Fieldhouse

2. Scene `c4CoachMeet`
   - Coach_Hal_Brennan: So you're the pledge. Kowalski. You know how many snaps you've taken in a college game? I looked it up. Zero.
   - Coach_Hal_Brennan: Trey Lawson is at University Hospital and he is going to be fine. No thanks to whoever owns that bedroom. The doctors say a kid who knew CPR kept him alive till the ambulance got there.
   - Coach_Hal_Brennan: My backup has mono. My third string is a kicker. And these two clowns say you throw a forty-yard spiral in sneakers.
   - Marcus_Booker: He does, Coach.
   - Deion_Carter: On a rope.
   - Coach_Hal_Brennan: Then you're my quarterback until somebody better walks through that door. Field. Ten minutes. You learn three plays or you go home.

3. Scene `c4PracticeCine`
   - TITLE: PRACTICE · NIPPERT STADIUM
   - Coach_Hal_Brennan: {P_.n}. {P_.tip}
   - Coach_Hal_Brennan: Again! | Eyes up! AGAIN! | You held it like a pizza box. Again. | Throw it BEFORE he's open.
   - Coach_Hal_Brennan: That's it. That's the play. | Better. Ugly, but better. | Okay. Okay!
   - Coach_Hal_Brennan: It's ugly. It'll have to do. Kickoff's at three. Eat something with vegetables in it.

4. Scene `c4Pregame`
   - TITLE: HOMECOMING · HAWKS vs WOLVES
   - g: THAT'S OUR PLEDGE! NUMBER SEVEN! ALPHA SIGMA RHO!

5. Scene `c4Drive1`
   - C4FB.o.rb: Your huddle, QB. Call it.
   - TITLE: TURNOVER / 
   - TITLE: PAST MIDFIELD
   - TITLE: FIELD GOAL · HAWKS 3

6. Scene `c4Montage`
   - g: Come on, Danny. Come on, come on, come on…

7. Scene `c4FinalCine`
   - NARRATION: Coach Hal Brennan
   - TITLE: SCRAMBLE!
   - TITLE: THROW IT!
   - TITLE: FLAG

8. Scene `c4AfterParty`
   - TITLE: SATURDAY NIGHT
   - C4.af.tk: SEVEN! SEVEN! SEVEN!
   - C4.af.ow: They put the Cup on the mantel, Danny. Right where the Old Guard used to be. You did that.
   - grant: Danny! The man of the hour. What are you doing back here? Go. Enjoy it. You earned it.
   - grant: And Danny? Whatever you heard back here, you didn't.

### Quarterback Crack (c4qb, main)

1. fx

2. Scene `c4CprCine`
   - NARRATION: Danny
   - NARRATION: Danny
   - t: *gasp*
   - Tessa_Moore: Is he… is he okay? He was fine. He came up here with somebody and then he was on the floor and he was SHAKING.
   - Tessa_Moore: Marcus and Deion are downstairs on the dance floor. He came with them. Get him to them!

3. Go: Carry Trey downstairs to Marcus and Deion

4. Scene `c4Ambulance`
   - m: TREY! No no no no. Trey, wake up, man. WAKE UP.
   - NARRATION: Deion Carter
   - d: 911? Yeah…
   - grant: What happened? What is— Tank. Upstairs bedroom. Lock it. Right now. Nobody goes in there.
   - tank: On it.
   - p1: Pulse is weak but steady. Let's go, let's go.
   - Deion_Carter: They said he's gonna make it. Because of you, Kowalski.
   - Marcus_Booker: He's gonna be fine. …Man. The game's tomorrow. Trey's the whole offense, and our backup's got mono.
   - Deion_Carter: …You threw that ball forty yards today. On a rope. In sneakers.
   - Marcus_Booker: No. No way. He's a pledge, D.
   - Deion_Carter: You got a better idea?

### Homecoming Party (c4party, main, from grant)

1. Objective: Go home to the ΑΣΡ house. The party starts at ten

2. fx
   - grant: Danny! Throne room!

3. Card: Homecoming Party
   > **Grant Ashby · Chapter president**: The house is shaking. Two hundred people, three football players, every sorority on the Row, and the Homecoming Cup on the coffee table wearing somebody's party hat. "One rule tonight: nothing happens in this house that ends up in the Herald. Now go make me look good."  
   > _Danny: "Making you look good."_

4. Objective: Help Grant run the party ○ Tap the fresh keg in the kitchen ○ Throw the ΔΤΩ crashers out the back door ○ Fix the music at the DJ table

5. Objective: Find someone to spend the party with ○ Camila Reyes ○ Nora Whitfield ○ Jess Tran

6. Card: Homecoming Party
   > **Grant Ashby · Chapter president**: Grant grabs your arm. "Where's Brett? Brett was supposed to be on the door an HOUR ago. There are Delta Tau Omega guys in my kitchen. Find him."  
   > _Danny: "Finding Brett."_

7. Objective: Find Brett. Start with the coat pile by the front door

8. fx

9. Card: Homecoming Party
   > **Tessa Moore · Party guest**: A girl comes down the stairs so fast she nearly falls. Her face is grey. "There's a guy upstairs on the floor. He's SHAKING. He's not— somebody HELP!"  
   > _Danny: Run upstairs_

10. Go: Investigate the disturbance in the upstairs bedroom

11. Scene `c4Discover`

### The All-Stars (c4stars, main)

1. Scene `c4GamesScene`

2. Objective: Meet the three star players (0/3) ○ Trey Lawson ○ Marcus Booker ○ Deion Carter

3. Card: The All-Stars
   > **Grant Ashby · Chapter president**: Grant has a clipboard in one hand and his phone in the other, and he is losing. "Delta Tau Omega took the rope. The cones are in the end zone. Gamma Gamma Eta walked off with the egg crate. Help me put this back together before the judges notice."  
   > _Danny: "On it."_

4. Objective: Keep the Games organized ○ Get the tug-of-war rope back from Delta Tau Omega ○ Reset the relay cones at the far line ○ Take the egg crate back from Gamma Gamma Eta

5. Card: The All-Stars
   > **Grant Ashby · Chapter president**: "Better. Now the athletes. If Trey Lawson leaves this field bored, he tells the whole team, and the whole team skips our party. Keep them happy, Danny. Whatever they want."  
   > _Danny: "Whatever they want."_

6. Objective: Make sure the stars have a good time ○ Get Trey a blue Gatorade from the cooler ○ Bring Marcus a plate of wings from the grill table ○ Fix the music at the speaker for Deion

7. Card: The All-Stars
   > **Trey Lawson · Quarterback · #12**: "Alright, pledge. You've been running around for us all day. Let's see if you can do anything besides fetch." He points at the field. "Pick your poison."  
   > _Danny: "Race Deion. The forty." / "Tug-of-war. Me against Marcus." / "Egg toss. You throw."_

8. Scene `c4Spiral`
   - t: Alright. Last thing. Deion's going deep. Throw it to him. If you can reach him, I'll stop calling you pledge. For one day.
   - d: Let's see it!
   - d: That didn't even reach me, man. / Way over my head! I'm fast, not a giraffe.
   - t: Pizza boy throws like he's delivering a pizza. Again. / Into the stands? Really? Again.
   - d: YO! Forty yards! On a rope!
   - m: …Yo.
   - t: Lucky. Pizza boy got lucky. …Do it again and I'll be worried.

9. Scene `c4CupCine`
   - gm.em: That's the Games! And your Homecoming Cup champions… Alpha Sigma Rho and {so.name}!
   - t: Okay, ΑΣΡ. You're having a party tonight?
   - grant: The biggest party of the year. Every sorority on the Row is coming.
   - C4.st[1]: Coach said no parties the night before a game.
   - t: Coach says a lot of things. We'll be there. Ten o'clock.

### Greek Games (c4games, main, from grant)

1. Go: Go to Nippert Stadium for the Homecoming Kickoff at 6 PM

2. Scene `c4Kickoff`
   - TITLE: HOMECOMING KICKOFF
   - em: HARROWGATE! Welcome to HOMECOMING WEEK!
   - em: Four brand-new chapters on Greek Row this year! Make some noise for Delta Tau Omega, Beta Lambda Epsilon, Sigma Delta Rho and Gamma Gamma Eta!
   - em: And your Greek Games pairings! Every house, every sorority… and that includes Alpha Sigma Rho with {so.name}!
   - gr: THAT'S US! THAT'S US!
   - pr: Try to keep up, boys.
   - em: The Games start tomorrow at two, right here! The relay! Tug-of-war! The partner challenge! And the winners take home… the HOMECOMING CUP!
   - gr: See that Cup? It goes on our mantel, right where the Old Guard's portrait used to hang. Tomorrow you run, you pull, and you do not drop anything.

3. Objective: The Greek Games start tomorrow at 2:00 PM at Nippert. Rest up (sleep, or Z to meditate).

4. Scene `c4GamesScene`

5. Objective: Line up in lane 2 at the start of the relay

6. Scene `c4Tug`
   - TITLE: READY…
   - TITLE: PULL!
   - TITLE: THEY WIN

7. Scene `c4Egg`
   - thrower: Oops, it slipped! | Oops! It slipped. My bad! | Okay, that one's on me. It slipped!

### Welcome to Homecoming (c4welcome, main, from grant)

1. Scene
   - grant: There he is. The pairings just came in.
   - Danny: For Homecoming? What do we do with them?
   - grant: Everything. We do the Greek Games with them, we throw the party with them, and on Saturday we sit with them at Nippert.
   - Danny: So who did we get?
   - NARRATION: He flicks an index card at you. It says {so.L} in purple marker.
   - grant: {so.name}. Go introduce yourself to their president before anybody else from this house does.
   - Danny: And say what?
   - grant: Whatever makes her like us. Be the most charming pledge she has ever met.

2. Card: Welcome to Homecoming
   > **Grant Ashby · Chapter president**: "Can you do that?"  
   > _Danny: "I can be charming." / "Define charming."_

3. Objective: Meet the ΦΣΡ president outside the Phi Sigma Rho house: Marin Eldridge

4. Card: Welcome to Homecoming
   > **Marin Eldridge · ΦΣΡ President**: "Marin Eldridge. You must be Alpha Sigma Rho's pledge." She looks at the hat for a long time. "We drew your house out of a hat. Half my girls wanted Delta Tau Omega." "Here's how this works. My sisters show up, my sisters win the Games, and your party is the best party of the year. If one of my girls has a bad night, I end your house."  
   > _Danny: "Your house is beautiful. Did you pick the shutters?" / "We're going to win that Cup." / "Delta Tau Omega has been open for a week."_

5. Objective: Charm four of the sisters on the lawn (0/4) ○ Madison Cole ○ Brooke Hayden ○ Sienna Park ○ Jordan Ellis ○ Avery Quinn ○ Taylor Nguyen ○ Lena Ortiz

6. Card: Welcome to Homecoming
   > **Marin Eldridge · ΦΣΡ President**: "They like you. Mostly Jordan likes the hat." She hands you a folded sheet of paper. "Our schedule. Your schedule. Tell Grant to make them the same schedule."  
   > _Danny: "I'll tell him."_

7. Go: Bring the sorority's schedule to Grant

8. Card: Welcome to Homecoming
   > **Grant Ashby · Chapter president**: He holds their schedule next to his. They do not match. He pins both to the corkboard beside the throne, next to a magazine photo of the Homecoming Cup. "Kickoff, Games, party, game. Help me put it in order before I double-book us with somebody."  
   > _Danny: Look at the corkboard_

9. Scene

10. Card: Welcome to Homecoming
   > **Grant Ashby · Chapter president**: "Kickoff at Nippert, six o'clock. Every house on the Row, the band, the cheerleaders. They read the pairings out loud." "Don't be late. And Danny? Wear the hat."  
   > _Danny: "I always wear the hat."_

## Chapter 5: The Hughes War

### The Fall of Hughes (c5fall, main)

1. fx

2. Card: The Fall of Hughes
   > **Grant Ashby · Chapter president**: "Nolan, Jace and Silas. They went to Hughes to talk. Whoever is running this let them in and didn't let them out." "Find them. And Danny, find out who we're fighting."  
   > _Danny: "I'll find them."_

3. Objective: Find the missing fraternity representatives ○ Find Nolan Pike ○ Find Jace Moreno ○ Find Silas Okoro
   - CHECKLIST: Find the missing fraternity representatives
   - g: Back off, Greek!

4. Objective: Discover who is organizing the uprising ○ Pick up the radio an inmate dropped on the lawn ○ Look at the map taped to the police cruiser
   - CHECKLIST: Discover who is organizing the uprising

5. Scene `c5Reveal`
   - Preston_Vanderhall: ALPHA SIGMA RHO!
   - Preston_Vanderhall: GRANT ASHBY! I know you can hear me! Tell them whose cocaine was under Kappa Theta Omega's dining table!
   - Preston_Vanderhall: You took my house. You put me in HERE. Now I'm taking the whole Row back!

6. Go: Get to the Alliance's forward camp by the evacuation buses

7. Objective: Help Grant reunite the Greek Alliance ○ Talk Derek Vance down ○ Talk Beau Lancaster down ○ Talk Hunter Shaw down
   - CHECKLIST: Help Grant reunite the Greek Alliance

8. Card: The Fall of Hughes
   > **Grant Ashby · Chapter president**: Grant looks at the presidents, then at the buses, then at the smoke over Hughes. "Everybody out first. Preston can have the roof. ΦΔΘ is still in their house across from Hughes, four guys. Danny, bring them to the buses."  
   > _Danny: "Four guys. On it."_

9. Objective: Get the remaining ΦΔΘ brothers to the buses (0/4)
   - n: Right behind you. | GO GO GO. | Is the bus real?

10. Scene `c5Collapse`
   - TITLE: DAWN
   - Preston_Vanderhall: ASHBY! TELL THEM! TELL THEM WHO PUT IT UNDER OUR TABLE!
   - Preston_Vanderhall: Ask him, Danny! Ask your president what he did!
   - grant: He's sick, Danny. That place made him sick. Don't listen to him.
   - d: Grant. What was he talking about? What table?
   - grant: Nothing. He's talking about nothing.
   - TITLE: THE HUGHES WAR IS OVER

### Streets of Chaos (c5streets, main, from grant)

1. fx

2. Card: Streets of Chaos
   > **Grant Ashby · Chapter president**: "The Alliance set up a gathering point on the Sigma Alpha Mu lawn. Every house sends whoever can walk. We find the people who are still stuck down there and we bring them up." "Stay close to me tonight."  
   > _Danny: "Close. Got it."_

3. Go: Reach the Greek Alliance meeting point on the ΣΑΜ lawn

4. Scene `c5RallyCine`
   - d: Three of ours never made it out of the south end. Two ΒΘΠ guys and a girl from ΚΔ, last seen near the car pile on Greek Row.
   - g: Danny. You're fast and you know those streets from the pizza runs. Find them, send them here. Then the people on Calhoun. Go.

5. Objective: Locate the stranded members ○ Find Ethan Kroll ○ Find Lucas Ferrante ○ Find Priya Raman
   - CHECKLIST: Locate the stranded members

6. Objective: Help the civilians escape the neighborhood ○ Get Mrs. Alvarez out ○ Get Mr. Delgado out ○ Get A kid on a bike out ○ Get Night-shift nurse out
   - CHECKLIST: Help the civilians escape the neighborhood

7. Scene `c5SplitCine`
   - grant: Good. That's the last of them. Back to ΣΑΜ—
   - rush[0]: FRAT BOYS! RIGHT THERE!
   - grant: DANNY! Go around! Meet me at ΦΔΘ! GO!

8. Objective: Reunite with Grant at the ΦΔΘ house

9. Card: Streets of Chaos
   > **Grant Ashby · Chapter president**: Grant has a cut over his eye and somebody's hockey stick in his hand. "I told you to stay close." He almost laughs. "You did good. Back to the Alliance. This is about to get a lot worse."  
   > _Danny: "Worse how?"_

10. fx
   - TITLE: FRAT VS. HUGHES

11. Go: Reunite with the Greek Alliance at the ΣΑΜ lawn

12. Scene `c5ArmorCine`
   - TITLE: FRAT VS. HUGHES
   - d: They're not wandering anymore. They're coming up the Row in groups. Our scouts saw them pointing at houses. Yours was first.
   - g: Then we get everybody out of ΑΣΡ before they get there. Danny, with me. The rest of you hold the street.

13. Objective: Help evacuate the Alpha Sigma Rho house ○ Get Owen out of the basement door ○ Take the chapter charter off the wall ○ Take the Homecoming Cup off the mantel ○ Wake Brett up. Again. ○ Load everything into the van out front
   - CHECKLIST: Help evacuate the Alpha Sigma Rho house

14. Objective: Survive the confrontation with Hughes on the ΑΣΡ lawn

15. Scene `c5RifleCine`
   - tank: Molotovs. Beer bottles and gas from the ΣΔΡ mower. It was their idea. Don't tell Grant it was their idea.

16. Objective: Take up the rifle: hold F (or left-click) to fire, Q to throw a molotov

17. Go: Reach the final rally point at Nippert Stadium

18. Scene `c5NippertCine`
   - TITLE: NIPPERT STADIUM · FINAL RALLY POINT
   - grant: Everybody's here?
   - d: Not everybody. Nolan, Jace and Silas went to Hughes an hour ago to try and talk to whoever is running this. They're not answering.
   - grant: Then we go get them. Danny.

### Brothers Lost (c5lost, main, from grant)

1. fx

2. Card: Brothers Lost
   > **Grant Ashby · Chapter president**: Grant hasn't slept. There are three phones on the throne in front of him. "Sigma Delta Rho, Lambda Chi Alpha, Gamma Gamma Eta. They're closest to the south end. Go door to door with me. Find out who's home and who isn't."  
   > _Danny: "Let's go."_

3. Objective: Visit the neighboring fraternity houses ○ Check on ΣΔΡ (Kappa Alpha Nu) ○ Check on ΛΧΑ (Lambda Chi Alpha) ○ Check on ΓΓΗ (Gamma Omega Zeta)
   - CHECKLIST: Visit the neighboring fraternity houses

4. Card: Brothers Lost
   > **Your phone**: Danny's phone is buzzing nonstop. Four group chats: ΔΤΩ, ΣΔΡ, ΛΧΑ, ΓΓΗ. Grant wants a list of everyone nobody has heard from.  
   > _Danny: Go through the check-ins_

5. Scene

6. Go: Deliver Grant's message to the surviving members of Delta Tau Omega

7. Card: Brothers Lost
   > **Derek Vance · ΔΤΩ President**: Derek is sitting on the steps of the house that used to be Kappa Theta Omega's. He hasn't changed clothes since yesterday. "Kyle and Austin. And Sigma Delta Rho's Tyler. We found out an hour ago." He doesn't look up. "What does Alpha Sigma Rho want?"  
   > _Danny: "Grant says whatever you need. Food, beds, people. It's yours." / "I'm sorry, Derek. I'm so sorry."_

8. Scene `c5Vigil`
   - TITLE: THE VIGIL
   - dv: Kyle Bennett was a junior. He wanted to be a nurse. He went to the corner store for chips.
   - dv: Austin Reyes went back for him. That's who Austin was. He always went back.
   - dv: Tyler Ng wasn't ours. He was Sigma Delta Rho. But he delivered our food every Friday, and he knew all our names.
   - TITLE: A MOMENT OF SILENCE
   - grant: Delta Tau Omega opened its doors two weeks ago. This is not how anybody should meet their neighbors.
   - dv: Grant. …Thank you for coming.

9. Objective: Return to Alpha Sigma Rho

10. fx
   - TITLE: THE GREEK PACT

11. Objective: Attend the emergency Greek meeting at the Student Union

12. Objective: Meet the presidents of the other fraternities ○ Meet Nolan Pike (ΒΛΕ) ○ Meet Jace Moreno (ΣΔΡ) ○ Meet Silas Okoro (ΓΓΗ) ○ Meet Hunter Shaw (ΛΧΑ) ○ Meet Beau Lancaster (ΣΑΕ)
   - CHECKLIST: Meet the presidents of the other fraternities

13. Scene `c5Argue`
   - d: You want me to take orders from Alpha Sigma Rho. Two weeks ago your pledge beat my house in a tug-of-war and your president laughed in my face.
   - g: Nobody is taking orders. We share information. We protect each other's people. That's it.
   - d: My brothers are DEAD, Grant. Kyle and Austin are dead and you want to talk about sharing information?
   - g: I want to make sure there isn't a fourth photograph.
   - d: Don't. Don't you dare use them to—
   - Everybody is looking at you: Derek is on his feet. Grant is on his. Six presidents are waiting to see who walks out first. _(Danny: "Derek. Grant called you twelve times last night. I watched him do it." / "Kyle went to the corner store for chips. It could have been any of us. That's the point." / "Sit down. Both of you. You can hate each other after Hughes.")_
   - d: Truce. Until Hughes is over. Then I go back to hating you.
   - g: I would expect nothing less.

14. Scene

15. Objective: Return to Alpha Sigma Rho with the Alliance's announcement

16. Scene `c5Announce`
   - grant: As of tonight, every house on Greek Row is in the Greek Alliance. Delta Tau Omega too. Especially Delta Tau Omega.
   - grant: If a brother from any house needs help, he gets ours. Danny, tell them the rest.
   - crowd[0]: Even ΣΑΕ?
   - grant: Even ΣΑΕ. Somebody go hang the banner.

### The Hughes Incident (c5incident, main)

1. fx

2. Objective: Return to Alpha Sigma Rho

3. Objective: Gather the brothers inside the house ○ Get Tank off the bench press on the third floor ○ Find Reese upstairs ○ Wake Brett up ○ Get Owen out of the kitchen
   - CHECKLIST: Gather the brothers inside the house
   - n: Going.

4. Objective: Bring in the brothers still out on Greek Row ○ Find Ben Whitaker ○ Find Jaylen Brooks ○ Find Andre Wallace
   - CHECKLIST: Bring in the brothers still out on Greek Row

5. Go: Watch the emergency news broadcast in the living room

6. Scene `c5NewsCine`
   - owen: Turn it up. TURN IT UP.
   - NARRATION: Anchor · WHRG 9
   - NARRATION: Anchor · WHRG 9
   - NARRATION: Field reporter · WHRG 9
   - NARRATION: Anchor · WHRG 9
   - reese: Several students. That's us. That's Greek Row, man.
   - brett: I was asleep for this?
   - tank: Grant's in the throne room. He wants everybody.

7. Go: Attend Grant's emergency meeting in the throne room

8. Scene `c5MeetCine`
   - grant: Listen to me. Nobody leaves this house alone tonight. Nobody goes south of the stadium. If you hear Hughes, you run the other way.
   - grant: Delta Tau Omega lost contact with two brothers an hour ago. Sigma Delta Rho is missing one. I don't know any more than that.
   - NARRATION: Grant Ashby
   - grant: 📞
   - NARRATION: Grant Ashby
   - NARRATION: Grant Ashby
   - grant: Danny. Tomorrow you come with me. We check on every house on the Row, ours and theirs.

### Side: The Open Hand (dojo, side)

1. Scene `c6Cine`

2. Scene `dojoDemo`
   - TITLE: LESSON ONE
   - TITLE: LESSON TWO
   - TITLE: LESSON THREE

3. Objective: Ride up the mountain first: the trail sign on the plaza by the Rec Center The Open Hand: land 6 palm strikes or knife-hand chops on the training dummy (0/6) Stand next to the dummy and attack

4. Scene `dojoDemo`
   - TITLE: LESSON ONE
   - TITLE: LESSON TWO
   - TITLE: LESSON THREE

5. Objective: Ride up the mountain first: the trail sign on the plaza by the Rec Center The Wheel: land 5 roundhouse or spinning back kicks on the training dummy (0/5) Stand next to the dummy and attack

6. Scene `dojoDemo`
   - TITLE: LESSON ONE
   - TITLE: LESSON TWO
   - TITLE: LESSON THREE

7. Objective: Ride up the mountain first: the trail sign on the plaza by the Rec Center The Bicycle: land 4 bicycle kicks or flying knees on the training dummy (0/4) Stand next to the dummy and attack

8. Scene `c6Cine`

9. Scene `c6Cine`

10. fight

11. Scene `c6Cine`

12. fight

13. Scene `c6Cine`

## Chapter 6: The Coalition

### The Final Ingredient (c6ingredient, main)

1. Objective: Follow Vincent without being noticed

2. Scene `c6Cine`

3. fx

4. Objective: Discover the mysterious symbols and magical objects inside ○ Look at the glowing circle on the floor ○ Look at the floating books ○ Look into the crystal ball ○ Read the shelves
   - CHECKLIST: Discover the mysterious symbols and magical objects inside

5. Go: Hide behind the woodpile and listen in on Vincent's meeting

6. Scene `c6Cine`

7. Objective: Get the frog back to the ΑΣΡ house

8. Go: Return to Grant (the frog) in the throne room and reveal what you witnessed

9. Scene `c6Cine`

### The Presidents Go Down (c6down, main)

1. fx

2. Card: The Presidents Go Down
   > **Your phone**: Nothing from Grant since last night. Nothing from Derek. Nothing from Silas. The ΔΓΡ chat is quiet for the first time in weeks.  
   > _Danny: Find Grant_

3. Go: Find Grant in the throne room

4. Scene `c6Cine`

5. fx

6. Objective: Temporary leadership meeting at the Student Union

7. Scene `c6Cine`

8. fx

9. Objective: Help coordinate activities between the three houses ○ Deliver the new chore schedule to ΑΣΡ ○ Deliver the new chore schedule to ΔΤΩ ○ Deliver the new chore schedule to ΓΓΗ
   - CHECKLIST: Help coordinate activities between the three houses

10. Objective: Investigate who is making the unofficial decisions ○ Ask the ΔΓΡ treasurer who approved the new spending ○ Check the paperwork in the ΑΣΡ office ○ Call the alumni chairman
   - CHECKLIST: Investigate who is making the unofficial decisions

11. fx

12. Objective: Search Vincent's room on the second floor for evidence ○ Search Vincent's desk ○ Look under the bed ○ Check the map on the wall
   - CHECKLIST: Search Vincent's room on the second floor for evidence

13. Card: The Presidents Go Down
   > ****: Someone, or something, has been helping Vincent. And tonight he is bringing them "the three."  
   > _Danny: "Tuesday. Midnight. The Lake District."_

### The Brotherhood Uprising (c6uprising, main)

1. fx

2. Card: The Brotherhood Uprising
   > **Your phone**: EVERY ΔΓΡ group chat at once: "EMERGENCY MEETING. ΑΣΡ LAWN. NOW. The presidents have something to explain."  
   > _Danny: Run_

3. Go: Attend the emergency Delta Gamma Rho meeting on the ΑΣΡ lawn

4. Scene `c6Cine`

5. Objective: Find Grant, Derek and Silas ○ Find Grant Ashby ○ Find Derek Vance ○ Find Silas Okoro
   - CHECKLIST: Find Grant, Derek and Silas

6. fx

7. Objective: Locate the brothers who have stopped cooperating with the founding houses ○ Find the ΔΓΡ brother at the library ○ Find the ΔΓΡ brother at the diner ○ Find the ΔΓΡ brother outside the Union
   - CHECKLIST: Locate the brothers who have stopped cooperating with the founding houses

8. fx

9. Objective: Confront the members organizing against the presidents on the quad

10. Objective: Discover who is coordinating the uprising ○ Read the group chat on a dropped phone ○ Look at the flyers ○ Check the sign-in sheet
   - CHECKLIST: Discover who is coordinating the uprising

11. Scene `c6Cine`

### The Brotherhood's Favorite (c6favorite, main)

1. fx

2. Card: The Brotherhood's Favorite
   > **Your phone**: Group chat, ΔΓΡ MEMBERS ONLY: "Living room, 8pm. Let's talk about leadership. Bring your voice. — V"  
   > _Danny: Go to the meeting_

3. Go: Attend the meeting in the ΑΣΡ living room where members discuss changing leadership

4. Scene `c6Cine`

5. Objective: Ask brothers what they think of the three presidents ○ Ask Tank Hale ○ Ask Cody Vance ○ Ask Mason Pratt ○ Ask Brett
   - CHECKLIST: Ask brothers what they think of the three presidents

6. fx

7. Objective: Report the suspicious activity to Grant in the throne room

8. Card: The Brotherhood's Favorite
   > **Grant Ashby · ΔΓΡ Founder**: You tell Grant everything. The identical sentences. The missing charter. The contracts. Vincent. Grant is quiet for a long time. "I thought I was going crazy. I asked Tank what he thought of me yesterday and he said I'd forgotten who the brotherhood belongs to. Tank. TANK."  
   > _Danny: "Get Derek and Silas. Tonight."_

9. Go: Attend the private meeting between the three presidents at the ΓΓΗ house

10. Scene `c6Cine`

11. Go: Confront Vincent privately at the ram

12. Scene `c6Cine`

### Establishing the Brotherhood (c6establish, main, from grant)

1. fx

2. Card: Establishing the Brotherhood
   > **Grant Ashby · ΔΓΡ Founder**: "Delta Gamma Rho is the biggest Greek organization this campus has ever had. Now we act like it. Alumni, businesses, the whole city. Check on all three houses for me first. Something's off and I can't put my finger on it."  
   > _Danny: "Off how?"_

3. Objective: Visit all three founding houses ○ Check on the ΑΣΡ house ○ Check on the ΔΤΩ house ○ Check on the ΓΓΗ house
   - CHECKLIST: Visit all three founding houses

4. fx

5. Objective: Help organize the massive joint ΔΓΡ party in the ΑΣΡ backyard ○ String the lights over the backyard ○ Set up the DJ booth ○ Tap the kegs ○ Check the guest list with Vincent
   - CHECKLIST: Help organize the massive joint ΔΓΡ party in the ΑΣΡ backyard

6. Scene `c6Cine`

7. fx

8. Objective: Organize a Delta Gamma Rho presence at the Activities Fair ○ Set up the ΔΓΡ booth ○ Hang the ΔΓΡ banner ○ Put out the sign-up sheet
   - CHECKLIST: Organize a Delta Gamma Rho presence at the Activities Fair

9. Scene `c6Cine`

10. fx

11. Objective: Attend the presidents' joint meeting at the Student Union

12. Scene `c6Cine`

### The Perfect Brother (c6perfect, main)

1. fx

2. Card: The Perfect Brother
   > **Vincent Cross · ΔΓΡ Brother**: "Danny! Grant said you're the guy who gets things done. I'm throwing a joint cookout, all three houses, this afternoon. Help me set up? I want everybody to feel like they belong."  
   > _Danny: "Sure. What do you need?"_

3. Objective: Help Vincent organize the joint ΔΓΡ cookout ○ Light the grill ○ Ice down the coolers ○ Set up the folding tables ○ Plug in the speaker
   - CHECKLIST: Help Vincent organize the joint ΔΓΡ cookout

4. fx

5. Objective: Introduce Vincent to members from all three founding houses ○ Introduce Vincent to Reese Whitford ○ Introduce Vincent to Cody Vance ○ Introduce Vincent to Andre Okafor
   - CHECKLIST: Introduce Vincent to members from all three founding houses

6. Go: Assist with the ΔΓΡ recruitment table on the quad

7. Objective: Help recruit at the table ○ Talk to a freshman with a skateboard ○ Talk to a transfer student ○ Talk to a sophomore in a lacrosse pinnie ○ Talk to a guy who just wants the free pizza
   - CHECKLIST: Help recruit at the table
   - n: Signed!

8. fx

9. Go: Help resolve a disagreement between two founding-house members on Greek Row

10. Scene `c6Cine`

### Three Houses (c6three, main)

1. fx

2. Card: Three Houses
   > **Your phone**: Grant: "Meet me at the ram. Bring your good attitude. Derek and Silas will be there and Derek is already in a mood."  
   > _Danny: Head to the ram_

3. Go: Meet Grant, Derek and Silas Okoro at the ram

4. Scene `c6Cine`

5. Go: Attend the official coalition announcement at the ram

6. Scene `c6Cine`

7. Objective: Distribute the new ΔΓΡ shirts, hoodies and letters ○ Give Tank Hale his ΔΓΡ gear ○ Give Owen Park his ΔΓΡ gear ○ Give Cody Vance his ΔΓΡ gear ○ Give Eli Strand his ΔΓΡ gear ○ Give Mason Pratt his ΔΓΡ gear ○ Give Andre Okafor his ΔΓΡ gear
   - CHECKLIST: Distribute the new ΔΓΡ shirts, hoodies and letters

8. Objective: Replace the old banners at all three founding houses ○ Hang the ΔΓΡ banner at Alpha Sigma Rho ○ Hang the ΔΓΡ banner at Delta Tau Omega ○ Hang the ΔΓΡ banner at Gamma Gamma Eta
   - CHECKLIST: Replace the old banners at all three founding houses

9. Go: Attend the first official Delta Gamma Rho brotherhood gathering in the ΑΣΡ backyard

10. Scene `c6Cine`

## Chapter 7: Wizards and Sluts

### The Fall of Vincent (c7vincent, main)

1. fx

2. Card: The Fall of Vincent
   > **Grant Ashby · ΑΣΡ President**: "Danny. Vincent is on the Delta Gamma Rho House lawn right now, giving a speech about how he's the only leader we need. Let's go give him some feedback."  
   > _Danny: "Let's go."_

3. Objective: Return to the Delta Gamma Rho house with Grant and Derek

4. fx

5. Go: Interrupt Vincent's gathering with the brothers

6. Scene `c7Interrupt`

7. Objective: Make the case to the brothers at the stage ○ Present the evidence of Vincent's deal with the wizard ○ Explain how the wizard manipulated the uprising ○ Reveal that Vincent engineered the downfall of the three presidents ○ Expose the magical transformations of Grant and Derek ○ Explain what happened to the ΓΓΗ president
   - CHECKLIST: Make the case to the brothers at the stage

8. Scene `c7Confront`

9. Scene `c7PersuadeCine`

10. Scene `c7VincentFalls`

11. Scene `c7Ending`
   - TITLE: CHAPTER 7 · WIZARDS AND SLUTS · COMPLETE

### The Wizard's Last Stand (c7duel, main)

1. fx

2. Objective: Defeat Merlin the Magnificent

3. Scene `c7BossEnd`

### The Wizard's Night Out (c7night, main)

1. fx

2. Objective: Observe the wizard's activities throughout the party ○ Watch him do the thing with the funnel ○ Watch the dance-off ○ Watch him serenade the crowd from the stage
   - CHECKLIST: Observe the wizard's activities throughout the party

3. Objective: Find an opportunity to approach him without Vincent noticing

4. Objective: Recover the wizard's misplaced staff ○ Ask around about the staff ○ Search the ice tub next to the bar
   - CHECKLIST: Recover the wizard's misplaced staff
   - ?: Under forty pounds of ice, two cans of seltzer and one lost shoe: the staff. It's freezing. It hums. It doesn't zap you this time. He's had so much purple punch that even his wards are asleep. _(Danny: (Got it.))_

5. Objective: Locate the relevant pages in his spellbook ○ Tear out the reversal page ○ Tear out the binding release page ○ Tear out the page about interrupting a grand spell
   - CHECKLIST: Locate the relevant pages in his spellbook
   - ?: INTERRUPTING A GRAND SPELL. "Words from the page. The caster's own brew. The caster's own staff. In that order." You have all three. _(Danny: (Now he just has to try something big.))_

6. Scene `c7VortexCine`
   - TITLE: THE NEXUS

### The Leashed President (c7leash, main)

1. fx

2. Go: Locate Derek at the party

3. Scene `c7SummonCine`

4. Objective: Find out how the magical leash works ○ Ask the girl the wizard was talking to ○ Watch what happens when he puts the staff down
   - CHECKLIST: Find out how the magical leash works
   - ?: He props the staff on a chair for a selfie. The leash goes slack and dim, and Derek's shoulders drop an inch. Then he grabs it again and the light snaps tight. _(Danny: (The staff controls it.))_

5. Objective: Investigate the wizard's staff ○ Look at the runes on the staff (from a safe distance) ○ Look into the orb
   - CHECKLIST: Investigate the wizard's staff
   - ?: Nine runes carved up the shaft. The ninth one glows the exact same color as Derek's leash, and pulses when he moves. _(Danny: (Nine.))_
   - ?: Inside the orb, tiny and turning: a frog, a collar, and a little pile of white dust. Every spell he cast that night in the woods, kept like trophies. _(Danny: (Silas.))_

6. Objective: Discover the binding spell in the wizard's book ○ Read the binding chapter in the coat check tent
   - CHECKLIST: Discover the binding spell in the wizard's book
   - ?: THE LEASH OF NINEFOLD SHAME. "The familiar is RELEASED when the binder is bested in honest combat, or forswears his familiar by name." _(Danny: (Bested in honest combat.))_

7. Objective: Find out what conditions allow Derek to be released ○ Work it out with Grant
   - CHECKLIST: Find out what conditions allow Derek to be released
   - ?: Derek goes free if the wizard loses a fair fight, or lets him go by name. Grant comes back if the wizard casts the reversal himself, staff in hand, with a drop of his own punch. Either way, the wizard has to lose. _(Danny: "Then he loses.")_

8. Objective: Arrange a private conversation with Derek ○ Get the ΚΚΓ sisters to pull the wizard onto the dance floor ○ Meet Derek behind the VIP tent
   - CHECKLIST: Arrange a private conversation with Derek

### A Frog Among Men (c7frog, main)

1. fx

2. Scene `c7FrogMock`

3. Go: Find Grant inside the party: they took him to the bar

4. Objective: Sneak him away from the brothers ○ Turn the music all the way up at the DJ booth ○ Grab Grant from the terrarium
   - CHECKLIST: Sneak him away from the brothers
   - TITLE: DROP!
   - ?: You slide the master volume all the way up. Every brother within fifty feet sprints to the dance floor, including the three guarding the frog. _(Danny: (Go.))_
   - ?: Grant rides on your shoulder, under the brim of your wizard hat. From a distance, it looks like part of the costume. _(Danny: (Good enough.))_

5. Objective: Locate the wizard's transformation spell ○ Pick the tiny purple lock on the spellbook ○ Find the transformation chapter
   - CHECKLIST: Locate the wizard's transformation spell
   - ?: Click. The lock falls off and the book opens itself to a random page, like it's annoyed with you. _(Danny: Find the right chapter)_
   - ?: TRANSFORMATIONS · AMPHIBIAN. "The subject keeps his mind but may speak only by night. (Delightful.)" _(Danny: Keep reading)_

6. Objective: Identify the counterspell required to restore Grant ○ Read the counterspell
   - CHECKLIST: Identify the counterspell required to restore Grant
   - ?: REVERSALS. "Spoken by the CASTER only, his staff in hand. Anoint the subject with a drop of the caster's own brew." So: the wizard does it, with his staff, and a drop of whatever he's been drinking. _(Danny: (His punch.))_

7. Objective: Find the magical ingredient needed for the reversal ○ Fill a cup from Merlin's Purple Punch
   - CHECKLIST: Find the magical ingredient needed for the reversal
   - ?: The costume works. You fill a red cup with Merlin's Purple Punch. It's warm. It fizzes. It smells like a birthday candle and a thunderstorm. _(Danny: (Don't drink it.))_

### The Guest of Honor (c7guest, main)

1. Go: Go to the Wizards and Sluts party on Greek Row

2. Scene `c7Party`

3. Objective: Get a costume from the rack at the gate ○ Put on a wizard costume
   - CHECKLIST: Get a costume from the rack at the gate

4. Objective: Attend the party without attracting Vincent's attention

5. Go: Locate Grant, who has been brought along as a party attraction

6. Scene `c7FrogShow`

7. Objective: Keep track of Derek and the wizard

8. Objective: Observe the wizard's magical abilities ○ Watch him turn a keg into a fountain ○ Watch him levitate the beer pong table ○ Watch the fireworks from his staff ○ Watch him turn a brother's hat into a dove
   - CHECKLIST: Observe the wizard's magical abilities

9. Objective: Find an opportunity to access the wizard's staff ○ Wait for him to start dancing ○ Reach for the staff at the DJ booth
   - CHECKLIST: Find an opportunity to access the wizard's staff
   - ?: He leans the staff against the DJ booth and starts a dance that hasn't been legal since 1640. _(Danny: (Now.))_
   - ?: The staff zaps you halfway across the dance floor. It's warded. It knows you're not him. You're going to need to know a lot more about how his magic works. _(Danny: (Ow.))_

10. Objective: Discover where the wizard keeps his spellbook ○ Ask the DJ ○ Check the VIP coat check tent
   - CHECKLIST: Discover where the wizard keeps his spellbook
   - ?: Coat check ticket #1: MERLIN · 1 ROBE (SPARE) · 1 HAT (SPARE) · 1 BOOK (DO NOT OPEN) The book is on a lectern in the back of the tent, locked shut with a tiny purple padlock. _(Danny: (Found it.))_

### Wizards and Sluts (c7party, main)

1. fx

2. Card: Wizards and Sluts
   > **Your phone**: ΔΓΡ MEMBERS ONLY: "Brothers. The ram. 7 PM. Big news. 💙💛 — V"  
   > _Danny: Go_

3. Go: Observe Vincent announcing the party at the ram

4. Scene `c7AnnounceCine`
   - TITLE: WIZARDS & SLUTS

5. Objective: Discover the wizard's expected arrival time ○ Eavesdrop on Vincent behind the stage ○ Read the run-of-show on the stage
   - CHECKLIST: Discover the wizard's expected arrival time
   - ?: Cody: "What time does he get here?" Vincent: "11:11. Exactly. He insisted. And Cody? If anybody touches his staff, I don't know what happens. Neither does he, I think." _(Danny: (11:11.))_

6. fx

7. Objective: Find Derek and learn more about the magical leash ○ Talk to Derek ○ Touch the leash ○ Follow the leash to where it ends
   - CHECKLIST: Find Derek and learn more about the magical leash
   - ?: The leash bites back. Your whole hand buzzes for a minute. It's warm, and it hums the same note as the wizard's staff. _(Danny: (The staff.))_
   - ?: The leash doesn't end in his hand. It runs up his sleeve and into the orb on top of his staff. Derek isn't tied to the wizard. He's tied to the STAFF. _(Danny: (Noted.))_

8. Objective: Investigate the wizard's spellbook ○ Wait for the wizard to doze off ○ Read the page he left open ○ Read the note tucked in the back
   - CHECKLIST: Investigate the wizard's spellbook
   - ?: ON BINDINGS & FAMILIARS. "The familiar is bound to the binder's STAFF, not to his hand." Somebody underlined STAFF three times. _(Danny: Turn the page)_
   - ?: A note in Vincent's perfect handwriting: "Saturday. You'll have everything you were promised. Then we're square." Under it, in a much older, shakier hand: "We shall SEE." _(Danny: (Interesting.))_

9. Objective: Identify the opportunity to approach the wizard during the party ○ Talk to the ΚΚΓ sister the wizard hit on ○ Talk to the DJ setting up for Saturday
   - CHECKLIST: Identify the opportunity to approach the wizard during the party

10. Card: Wizards and Sluts
   > ****: The plan: get into the party. Get Grant. Get close to the wizard when he dances, or in the tent at 11:40. And find a costume. Vincent knows your face.  
   > _Danny: "Saturday."_

### The Price of the Pact (c7price, main)

1. fx

2. Card: The Price of the Pact
   > **Your phone**: Grant is a frog. Derek is on a leash. Silas is gone. And somebody just sent you a photo of Grant, in a tiny shirt, in a tank, in the ΑΣΡ house.  
   > _Danny: Find Grant_

3. Objective: Head back inside the ΑΣΡ house

4. Objective: Locate Grant at the ΑΣΡ house ○ Check the throne room ○ Check Vincent's old room on the second floor ○ Check the third floor
   - CHECKLIST: Locate Grant at the ΑΣΡ house
   - ?: The throne is empty. Next to it, the burn mark from last week. And one single lily pad that nobody can explain. _(Danny: Keep looking)_
   - ?: Vincent's old room is stripped to the mattress. On the closet rail, one hanger. It's the size of your thumb. _(Danny: Keep looking)_

5. Go: Discover that Grant can still communicate: wait with him until dark

6. Scene `c7FrogTalk`

7. fx

8. Go: Find Derek and witness his new relationship with the wizard on the quad

9. Scene `c7DerekQuad`

10. Objective: Investigate what happened to the Gamma Gamma Eta president ○ Look at the memorial on the ΓΓΗ lawn ○ Look at the jar on the porch table ○ Check Silas's phone on the steps
   - CHECKLIST: Investigate what happened to the Gamma Gamma Eta president
   - ?: Candles. A framed photo of Silas Okoro in his ΓΓΗ jacket. A card from his brothers: "He always had our back." Another card, unsigned, in purple ink: "Gone, but very pure." _(Danny: …)_
   - ?: A mason jar of very fine white powder. Silas's ΓΓΗ ring sits on the lid. Masking-tape label, in Sharpie: SILAS (PROBABLY). DO NOT TOUCH. DO NOT SNIFF. WE MEAN IT, TREVOR. _(Danny: …Jesus.)_
   - ?: The last text Silas ever got, from Vincent Cross, Tuesday 11:52 PM: "Woods. Midnight. Come alone. Big things for ΓΓΗ." Silas replied with a thumbs-up. _(Danny: "Vincent.")_

11. Objective: Speak with the surviving ΓΓΗ members ○ Talk to Mason Pratt ○ Talk to Andre Okafor ○ Talk to Theo Banks
   - CHECKLIST: Speak with the surviving ΓΓΗ members

12. fx

13. Objective: Find out when and where the party will take place ○ Ask the ΔΓΡ brother on the old Kappa house lawn ○ Read the flyer on the Delta Gamma Rho House door
   - CHECKLIST: Find out when and where the party will take place
   - ?: Someone has written across the bottom in gold pen: SAT · 10 PM · GREEK ROW (THE WHOLE STREET) · 11:11 SPECIAL GUEST. _(Danny: "Saturday.")_

### Side: The Open Hand, Part 2 (dojo2, side)

1. Scene `c6Cine`

2. Scene `el2Demo`
   - TITLE: {ELN[k]} LEARNED
   - s: Three targets. Go.

3. Objective: FIRE: F for elemental mode, then left click (or tap FIRE) · break the three training dummies (burn them)

4. Scene `el2Demo`
   - TITLE: {ELN[k]} LEARNED
   - s: Three targets. Go.

5. Objective: WATER: F for elemental mode, then right click (or tap WATER) · break the three braziers (put them out)

6. Scene `el2Demo`
   - TITLE: {ELN[k]} LEARNED
   - s: Three targets. Go.

7. Objective: AIR: F for elemental mode, then mouse button 4 (or tap AIR) · break the three paper lanterns (blow them away)

8. Scene `el2Demo`
   - TITLE: {ELN[k]} LEARNED
   - s: Three targets. Go.

9. Objective: EARTH: F for elemental mode, then mouse button 5 (or tap EARTH) · break the three stone blocks

10. Scene `c6Cine`

11. Objective: Defeat Ren with the elements · 1 fire · 2 water · 3 air · 4 earth

12. Scene `c6Cine`

## Chapter 8: Into the Haze Room

### The Unspoken Agreement (c8deal, main)

1. Scene `c8GrantSearch`
   - NARRATION: 3:12 AM. The ΑΣΡ house.
   - grant: Tank. Have you seen Danny?
   - tank: Not since he went to bed. Why?
   - grant: His phone's been going to voicemail for four hours.
   - NARRATION: Danny's bunk is empty. The sheets are on the floor. A trail of red fabric leads out the door.
   - grant: …Red felt. Like a Santa sack.
   - grant: Carter's been carrying a Santa sack around all week.
   - NARRATION: Behind the old Kappa house, under the ivy: a cellar door nobody has opened in years. Fresh scratches around the lock.
   - C4.cast['Grant Ashby']: HAZE ROOM.
   - NARRATION: Grant goes down.
   - NARRATION: Grant takes it in: the survivors, the dog, a sheet over Luke, another over Andre, Carter and Logan by the Washout.
   - C8.gr: What the hell happened down here?
   - C8.gr: Nobody move. Nobody leaves. I'm in charge now.

2. Objective: Discuss the circumstances of Andre's death ○ Talk to Grant ○ Talk to Ezra ○ Talk to Marcus
   - CHECKLIST: Discuss the circumstances of Andre's death

3. Objective: Hear the Pledge Master's concerns about the investigation ○ Hear Carter out
   - CHECKLIST: Hear the Pledge Master's concerns about the investigation

4. Scene `c8Negotiate`
   - gr: Here's where we are. Two dead. Six people who know why. Nobody here wants the police in this room.
   - gr: Carter. The Haze Room is done. Tonight. You never run a pledge class again.
   - goat: …Fine.
   - gr: And Andre panicked and ran. That's the story. From everybody.

5. Scene `c8Pact`
   - gr: Nobody says what happened to Andre. Not you, not them, not me. Ever.
   - goat: Agreed.
   - pig: …Agreed.
   - e: Agreed.
   - m: Agreed.
   - Danny: …Agreed.
   - NARRATION: Danny shakes Carter Vaughn's hand. Neither of them looks at the sheets.

6. Go: Leave the room with the agreement intact

7. Scene `c8Ending`
   - NARRATION: Dawn. Greek Row is quiet. The cellar door closes behind them.
   - grant: Go home. Sleep. We never talk about tonight.
   - e: …See you around, Danny.
   - NARRATION: Danny Kowalski goes home with a dog nobody else wanted…
   - NARRATION: …and a secret that could destroy what's left of Alpha Sigma Rho.
   - TITLE: CHAPTER 8 · INTO THE HAZE ROOM · COMPLETE

### No More Games (c8nomore, main)

1. fx

2. Scene `c8Snap`
   - goat: Here's what happens now. Nobody walks out of here and tells anybody about Luke.
   - goat: Logan. Andre. Paddles. Hold them down.

3. Objective: Fight back against the Keepers

4. Objective: Help the other surviving associates ○ Help Ezra up ○ Pull Marcus away from the wall
   - CHECKLIST: Help the other surviving associates

5. Go: Escape the immediate confrontation

6. Objective: Protect the dog ○ Get the dog out of the crate
   - CHECKLIST: Protect the dog

7. Objective: Grab a paddle and beat Andre to death ○ Grab a paddle off the wall ○ Andre has Ezra pinned in the Washout: stop him
   - CHECKLIST: Grab a paddle and beat Andre to death

8. Scene `c8ConfrontPM`
   - goat: Look at him. Look at what you did.
   - Danny: What WE did? You killed Luke.
   - goat: Then we both have a body, don't we.
   - goat: Here's the deal. Nobody tells anyone what happened to Andre. Andre panicked and ran. You never saw him again.
   - pig: Carter—
   - goat: If you talk, I tell them who swung the paddle. If I talk, they find this room, and Luke, and everything else. Both sides have too much to lose.
   - Danny: (He's right. That's the worst part.)

### The Masks Come Off (c8masks, main)

1. fx

2. Objective: Find a way to keep the dog safe ○ Latch the crate and cover it with a blanket
   - CHECKLIST: Find a way to keep the dog safe

3. Scene `c8UnmaskCine`
   - goat: Fine. You want to see who we are? Look.
   - TITLE: {C8K[k][0].toUpperCase()} · {C8K[k][1].replace('ΑΣΡ ','').toUpperCase()}
   - Danny: Carter. Andre. Logan.
   - pig: Don't look at me like that, Kowalski.

4. Scene `c8Why`
   - goat: You want to know why you're here? You're the reason this whole night exists.
   - goat: Brothers have been complaining about you for weeks. Arrogant. Grant's little favorite. Too popular for a pledge who hasn't earned a thing.
   - goat: They wanted you humbled. So I organized it.

5. Objective: Hear Andre's explanation ○ Ask Andre why he did it
   - CHECKLIST: Hear Andre's explanation

6. Scene `c8VPCine`
   - pig: Look, it's tradition. Discipline. Every pledge class before you went through this room.
   - pig: …
   - NARRATION: Logan Pierce doesn't have an answer. He looks at the floor.

7. Objective: Discover that the Pledge Master organized the entire operation ○ Read the clipboard on the table ○ Look at Logan's phone ○ Check the Santa sack in the corner
   - CHECKLIST: Discover that the Pledge Master organized the entire operation

### The Dog's Last Test (c8dog, main)

1. fx

2. Go: Discover the dog in the Haze Room

3. Scene `c8DogDemand`
   - goat: One last test.
   - goat: Nobody leaves this room until the dog is dead.
   - sheep: It's a dog. Don't overthink it.
   - pig: …Goat. Come on, man.

4. Scene `c8RefuseDog`
   - sheep: Luke died for nothing if you quit now. Think about that.
   - e: I'm with Danny.
   - m: …Me too.

5. Objective: Protect the dog from the Keepers

6. Scene `c8Argue`
   - pig: This is too far. We're done, Goat.
   - goat: We're done when I say we're done.
   - sheep: We do what the Goat says. Rule six.
   - pig: There's a kid under a SHEET over there!
   - goat: Then don't look at him.

7. Objective: Find a way to keep the dog safe ○ Untie the dog ○ Get the dog some water in the Washout ○ Lead the dog into the crate in the storage room
   - CHECKLIST: Find a way to keep the dog safe

### Alone in the Dark (c8dark, main)

1. fx

2. Scene `c8Separate`
   - goat: Separate them.
   - goat: You get the room with your name in it. You're welcome.

3. Go: Enter Danny's assigned room

4. Objective: Examine the room and its surroundings ○ Read the chalkboard ○ Look at the speaker on the wall ○ Try the door ○ Look at the vent by the floor
   - CHECKLIST: Examine the room and its surroundings

5. Scene `c8SpeakerCine`
   - v: Can you hear me, Kowalski?
   - v: Ezra already quit on you. He says this is all your fault.
   - v: Marcus told us Luke was your idea.
   - v: Nobody is coming. Grant doesn't even know you're gone.
   - Danny: You're lying.
   - v: Am I?

6. Objective: Find a way to communicate with the other survivors ○ Tap on the vent ○ Whisper through the vent
   - CHECKLIST: Find a way to communicate with the other survivors

7. Objective: Reunite with the other two associates ○ Unscrew the vent cover with your belt buckle
   - CHECKLIST: Reunite with the other two associates

### The Washout (c8wash, main)

1. fx

2. Go: Follow the Keepers to the Washout Station

3. Objective: Change into your underwear ○ Strip down at the lockers
   - CHECKLIST: Change into your underwear

4. Scene `c8HoseIntro`
   - goat: Rinse off. All of you.
   - sheep: It's cold. That's the point.
   - pig: Hold still. Or don't. Your call.

5. Objective: Flee the freezing water

6. Scene `c8RefuseHose`
   - goat: Your turn, Kowalski. Take the hose. Spray them down and you're done for the night.
   - goat: Suit yourself.
   - e: …Thanks, Danny.

7. Go: Return to the Haze Room, soaked and shivering

### Drink Until the Clock Stops (c8drink, main)

1. fx

2. Scene `c8DrinkIntro`
   - goat: Associates. Pick up a bottle.
   - goat: See the clock? That's your timer. You drink until it stops.
   - sheep: And it stops when he says it stops.
   - l: I told you guys. I don't drink. Like, ever.
   - goat: Tonight you do.

3. Objective: Participate in the drinking challenge (0/5 drinks)

4. Objective: Watch the other associates ○ Watch Ezra ○ Watch Marcus ○ Watch Luke
   - CHECKLIST: Watch the other associates

5. Scene `c8Unwell`
   - Danny: Luke? Hey. LUKE.
   - e: He's not answering. Danny, he's not answering.
   - goat: He's fine. Keep drinking.

6. Objective: Attempt to get help for Luke ○ Shout for the Goat ○ Roll Luke onto his side ○ Pound on the steel door ○ Beg the Pig to call 911
   - CHECKLIST: Attempt to get help for Luke

7. Scene `c8Death`
   - pig: …
   - pig: He's not breathing.
   - NARRATION: The clock stops.
   - Danny: You killed him.
   - goat: Nobody killed anybody. He drank.
   - sheep: We keep going.
   - NARRATION: Luke Harmon was nineteen.

### The House Rules (c8rules, main)

1. fx

2. Scene `c8RulesCine`
   - goat: The House Rules. Learn them. Live by them.
   - c8K('pig'): And the Pig gets the final word.

3. Scene `c8QuizCine`
   - goat: Board's clean. Let's see what you memorized, Kowalski.
   - pig: Good.

4. Objective: Ask the Sheep for clarification ○ Ask the Sheep what "permission" means ○ Ask him the same thing again
   - CHECKLIST: Ask the Sheep for clarification

5. Scene `c8RuleChange`
   - goat: New rule. Rule three: the Goat gets the final word.
   - pig: That's not— Rule three is the Pig gets the final word.
   - goat: Rule six.
   - sheep: The rules can change whenever the Goat decides.
   - pig: …Fine.
   - Danny: (The rules are whatever the one talking wants them to be.)

### The Invitation Nobody Accepted (c8invite, main)

1. fx

2. Scene `c8UntieCine`
   - goat: Untie them. All of them. Stand up, associates. Stretch your legs.
   - goat: You'll want them.

3. Objective: Look around the Haze Room ○ Look at the chalkboard ○ Look at the clock ○ Look at the table of bottles ○ Look at the paddles on the wall
   - CHECKLIST: Look around the Haze Room

4. Objective: Identify the three other associates ○ Talk to the associate on the end ○ Talk to the associate who keeps looking at the door ○ Talk to the associate who's laughing a little too much
   - CHECKLIST: Identify the three other associates

5. Objective: Examine the locked basement door ○ Try the door ○ Check the hinges
   - CHECKLIST: Examine the locked basement door

6. Objective: Speak with the Goat, the Sheep and the Pig ○ Speak with the Goat ○ Speak with the Sheep ○ Speak with the Pig
   - CHECKLIST: Speak with the Goat, the Sheep and the Pig

7. Scene `c8NoExit`
   - goat: This is the only key to that door. It stays with me.
   - sheep: Nobody leaves tonight.
   - pig: Nobody.
   - Danny: You can't keep us down here.
   - goat: Watch me.

## Chapter 9: Hell Week

### Night 7 · The Final Judgment (c9n7, main)

1. fx

2. Scene `c9Unveil`

3. Objective: Walk the seven rooms again ○ The Door ○ The House ○ The Corridor ○ The Inspection ○ The Lock ○ The Court ○ The Chair

4. Scene `c9N7Provoke`
   - s: Look at the candles, Ezra. His is taller than yours. Ask yourself why.
   - ez: …
   - j: Kowalski. Blow out Marcus's candle and yours burns forever. That's a promise.
   - mc: Told you he wouldn't.
   - ez: Yeah. You did.

5. Go: Stand together in the circle

6. Scene `c9N7Circle`
   - j: Stand together, then. And tell us what brotherhood means.
   - ez: Showing up when it costs you something.
   - mc: And still being yourself at the end of it.
   - NARRATION: The flames in the ring stand straight up. For a second, nobody in a mask says anything.

7. Scene `c9Ending`
   - NARRATION: Dawn. They come up out of the basement one at a time. On the table in the chapter room, three candles are still burning.
   - grant: You made it through the week. That's no small thing.
   - carter: Seven days. Seven tests. Seven Nightmares.
   - grant: Hell Week is complete. Get some sleep. You've earned it.
   - carter: See you at initiation.
   - NARRATION: Hell Week is over. Initiation isn't. And Andre is still a secret.
   - TITLE: CHAPTER 9 · HELL WEEK · COMPLETE

### Day 7 · Final Evaluation (c9d7, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Objective: The five stations ○ History: the charter ○ The house: straighten the flag ○ Your body: sprint to the back door and back ○ Your nerve: hold your candle while Carter talks ○ Your brothers: Carter's last station

4. Scene `c9D7End`
   - grant: Five for five. One more night, Danny. The last one.

5. Objective: Check your candle ○ Check your candle in the chapter room

6. Go: Go back to your bunk when night falls

7. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 6 · The Court of Secrets (c9n6, main)

1. fx

2. Scene `c9Unveil`

3. Go: Take the stand

4. Scene `c9N6Case`
   - j: The court hears the case of Thomas Reyes. Spring of 1987. A pledge who fell down the basement stairs, they say, and was never seen again.
   - j: The accused was there that night. He says he saw nothing. Examine the evidence.
   - ac: …I saw nothing.

5. Objective: Examine the evidence ○ Exhibit A ○ Exhibit B ○ Exhibit C ○ Exhibit D

6. Go: Return to the stand

7. Scene `c9N6Verdict`
   - ac: …
   - j: Then the court asks you, associate.
   - j: Would you tell the truth if doing so destroyed your own brotherhood?
   - Danny: There was another death. Andre Wallace. In the Haze Room. We—
   - NARRATION: Every light in the room goes out at once.
   - gt: (close, in the dark) Careful, Kowalski. Ezra and Marcus are standing right behind you.
   - Danny: (Thomas Reyes. The basement stairs. Twelve brothers with one story. They didn't write this trial for the values. They wrote it for me.)
   - gt: Sleep well, Kowalski.

### Day 6 · Fraternity Secrets (c9d6, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Objective: Check your candle ○ Check your candle in the chapter room

4. Go: Go back to your bunk when night falls

5. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 5 · The Betrayal Game (c9n5, main)

1. fx

2. Scene `c9Unveil`

3. Objective: Find the clues in your cell ○ The note slipped under the door ○ The symbol scratched into the wall ○ The tape player in the corner

4. Go: Find a way to talk to the others

5. Scene `c9N5Compare`
   - e: Danny? Danny, is that you on the pipe?
   - e: They told me you blamed me. For Andre.
   - m: They told ME you were going to talk. They played me a tape of Ezra saying it.
   - Danny: They gave me a note in Carter's handwriting and a tape that's been cut and spliced.
   - e: So all three of us heard a different story.
   - m: Which means none of them are true.

6. Scene `c9N5Trust`
   - e: There's a lock on my door with three symbols. A lamp, a star, a book. I've got the star scratched in my wall. Number two.
   - c9F('vm'): Book, in mine. Number three.
   - e: Lamp, star, book. Like the coat of arms.

7. Go: Solve the lock on your door

8. Scene `c9N5Lock`
   - NARRATION: All three doors open at once. It only ever worked if all three of them told the truth.
   - c9F('mc'): Nobody believe a single thing they say down here. Deal?
   - Danny: Deal.

### Day 5 · Loyalty and Problem-Solving (c9d5, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Objective: Find out what really happened ○ Look at the broken trophy ○ Read the chore log on the fridge ○ Ask Tank what he heard ○ Check the broom by the basement stairs

4. Go: Tell Grant what you found

5. Scene `c9D5Decide`
   - grant: Somebody broke the founders' lamp. Carter says you know who.
   - Danny: The chore log puts Ezra in the laundry room all night. Logan wrote that log himself. Tank heard Logan swear around midnight, and there's gold on Logan's broom.
   - logan: …It was an accident. I knocked it with the broom.
   - grant: Then you say so. You don't let an associate take it. Logan. My office.
   - carter: (Carter says nothing. He stares at Danny the whole time.)
   - ezra: Thanks, Danny. You didn't have to.
   - Danny: Yeah, I did.

6. fx

7. Objective: Check your candle ○ Check your candle in the chapter room

8. Go: Go back to your bunk when night falls

9. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 4 · The Impossible Inspection (c9n4, main)

1. fx

2. Scene `c9Unveil`

3. Objective: Visit the inspection stations ○ The uniform station ○ The posture station ○ The recitation station

4. Go: Read the orders on the board

5. Scene `c9N4Contra`
   - j: You have six orders. Satisfy all six.
   - Danny: (I can't. Half of them cancel the other half.)

6. Scene `c9N4Refuse`
   - j: You failed every station. Say it. "It's my fault."
   - j: …
   - NARRATION: The Judge doesn't have an answer. He never did.

### Day 4 · Tradition and Endurance (c9d4, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Objective: Hold the vigil

4. Scene `c9D4End`
   - grant: Time.
   - grant: Self-control isn't something you have, Danny. It's something you do. Every second.

5. Scene `c9BackInside`

6. Objective: Check your candle ○ Check your candle in the chapter room

7. Go: Go back to your bunk when night falls

8. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 3 · The Gauntlet of Fear (c9n3, main)

1. fx

2. Scene `c9Unveil`

3. Go: Enter the dark corridor

4. Scene `c9N3Rec`
   - v: …I'll do whatever Grant needs…
   - v: …I didn't mean to…
   - v: …nobody has to know…
   - Danny: That's my voice. They recorded me.

5. Go: Walk the Gauntlet

6. Scene

7. Go: Keep walking the Gauntlet

8. Scene

9. Go: Keep walking the Gauntlet

10. Scene

11. Go: Face the end of the corridor

12. Scene `c9N3Grant`
   - g: Danny.
   - g: You're disloyal. You always were. You'd sell every one of us to save yourself.
   - Danny: (It's not him. It's his clothes and his voice, and a mask.)
   - NARRATION: The mask tilts, like it's listening. Then the lights die.

13. Go: Reach the end of the Gauntlet

14. Scene `c9NightEnd`

### Day 3 · Physical Evaluation (c9d3, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Objective: Run the evaluation course

4. Objective: Do 15 push-ups (0/15)

5. Scene `c9D3Composure`
   - carter: Grant's favorite. Gassed already? Andre would have done fifty.
   - logan: Time. That's a pass.
   - carter: …Whatever.

6. Scene `c9BackInside`

7. Objective: Check your candle ○ Check your candle in the chapter room

8. Go: Go back to your bunk when night falls

9. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 2 · The Endless House (c9n2, main)

1. fx

2. Scene `c9Unveil`

3. Objective: Put everything back where it belongs ○ The gavel is sitting on the TV ○ A composite frame is lying on the floor ○ Someone threw the house flag in the trash ○ The lamp is knocked over

4. Objective: Finish the neglected chores ○ Wipe the mirror ○ Sweep the floor ○ Empty the trash

5. Go: Leave the house

6. Scene `c9N2Loop`
   - NARRATION: Through the exit… and into the first room again. The gavel is back on the TV. The frame is back on the floor. The dust is back.
   - Danny: (It loops. They built it so it never ends.)
   - w1: House is never finished, Kowalski.
   - w2: And nobody's watching anymore. Why bother?

7. Objective: Do it again, with nobody watching ○ Put the gavel back. Again. ○ Hang the composite. Again. ○ Sweep the floor. Again.

8. Scene `c9NightEnd`

### Day 2 · House Responsibilities (c9d2, main)

1. fx

2. Scene `c9Morning`
   - TITLE: DAY {n} · {title.toUpperCase()}
   - NARRATION: Morning. Danny's candle is shorter than he left it. / Day one.

3. Scene `c9D2Assign`
   - carter: Chores. Your list, nobody else's. Not Ezra's, not Marcus's.
   - carter: Trash, sink, laundry, the pong table, the TV room. I'll be checking.
   - Danny: (He'll be looking for a reason. Don't give him one.)

4. Objective: Do your chores ○ Bag the kitchen trash ○ Take the trash out the back door ○ Scrub the sink ○ Run the laundry ○ Clean the beer pong table ○ Straighten up the TV room

5. Objective: The mess nobody assigned ○ Deal with the spilled cereal in the hall

6. fx

7. Scene `c9D2Report`
   - carter: Trash. Sink. Laundry. Table. TV room.
   - carter: …Fine. It's fine.
   - Danny: Say it like it hurts.
   - carter: Get out of my hallway, Kowalski.

8. Objective: Check your candle ○ Check your candle in the chapter room

9. Go: Go back to your bunk when night falls

10. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

### Night 1 · The Unworthy (c9n1, main)

1. fx

2. Scene `c9Unveil`

3. Objective: Enter the seven doors ○ The door of Loyalty ○ The door of Duty ○ The door of Respect ○ The door of Service and stewardship ○ The door of Honor ○ The door of Integrity ○ The door of Personal courage

4. Go: Open the final door

5. Scene `c9NightEnd`

### Day 1 · Fraternity History (c9d1, main)

1. fx

2. Scene `c9D1Assign`
   - carter: Day one. History. Grant wants you to know where you come from.
   - carter: Me? I want to watch you get it wrong. Study the house. Grant quizzes you in the throne room.

3. Objective: Study the house ○ Read the chapter charter ○ Study the coat of arms ○ Look over the pledge class composites ○ Look at the house flag

4. Go: Take the history quiz in the throne room

5. Scene `c9D1Quiz`
   - grant: Five questions. Get them wrong and it's your own candle that pays.
   - grant: Good. Five for five is better than I did.

6. Objective: Check your candle ○ Check your candle in the chapter room

7. Go: Go back to your bunk when night falls

8. Scene `c9Escort`
   - NARRATION: Lights out. Danny lies awake, waiting for it.
   - NARRATION: Down the basement stairs. Danny counts the steps. Twenty-two. Then a door. Then cold air.
   - TITLE: NIGHT {n} · {title.toUpperCase()}

## Chapter 10: Ritual

### The Confession (c10confess, main)

1. fx

2. Go: Approach the final memory

3. Scene `c10ConfMem`
   - NARRATION: The Washout. Andre has Ezra pinned on the wet concrete.
   - an: This is YOUR fault! All of you!
   - ez: DANNY!
   - NARRATION: Andre doesn't get up.
   - gm: Andre panicked and ran. That's the story. From everybody.
   - dn: …Agreed.
   - NARRATION: And every day since, he has let the whole house believe it.

4. Scene

5. Go: Step forward

6. Scene `c10Confess`
   - Danny: I have something to say before the oath. To all of you.
   - Danny: Andre Wallace didn't run away. He died in the Haze Room. He had Ezra on the ground, and I hit him with a paddle, and he didn't get up.
   - Danny: I didn't mean to kill him. He's dead anyway. That's on me.
   - Danny: And afterwards I agreed to keep it hidden. I let every one of you put up MISSING flyers. That's on me too.
   - Danny: I'm not asking anybody to forgive me. I just won't say an oath on top of a lie.

7. Objective: Stay where you are. Let them answer.

8. Scene `c10ConfResp`
   - b1: We put his face on every telephone pole in town.
   - b2: His mom called the house. I answered.
   - ez: He was choking me. Danny pulled him off me. That's what happened. I was there.
   - lo: …
   - ca: This is a vision talking. Nobody listen to—
   - gr: Carter. Quiet.
   - gr: Honesty doesn't erase what happened, Danny. Nothing does. Andre is still gone.
   - gr: But you can accept it and carry the responsibility for it, and still stand in this circle. Both of those can be true at the same time. They have to be.

9. Scene `c10Initiate`
   - gr: Ezra Cole. Marcus Bell. Danny Kowalski. Say it with me.
   - gr: One brotherhood.
   - Danny: One brotherhood.
   - gr: One bond.
   - Danny: One bond.
   - gr: One name.
   - Danny: One name.
   - TITLE: ΑΣΡ
   - NARRATION: Three sets of letters. The circle closes around them.

10. Scene `c10Final`
   - NARRATION: The colours drain back out of the world. The Lodge windows are only windows. The trees are only trees.
   - NARRATION: The clearing looks exactly the way it did before the ritual. Nothing out here has changed.
   - NARRATION: Danny has.
   - gr: You know, you could've waited until after initiation to tell us that.
   - Danny: I know.
   - gr: Hell of a way to start your brotherhood.
   - Danny: Figured it was better than starting it with another lie.
   - lo: So what happens now?
   - ca: Nothing. We're still brothers. We're still in our positions. And tomorrow, everything goes back to normal.
   - lo: You really think it's that simple?
   - ca: It has to be.
   - lo: Danny isn't the same person who walked in here tonight.
   - ca: Then let's hope he remembers whose side he's on.
   - c10K('tank'): BROTHER DANNY! BROTHER EZRA! BROTHER MARCUS!
   - NARRATION: They lift him onto their shoulders. Danny has changed. The house around him hasn't. Not yet.
   - TITLE: CHAPTER 10 · RITUAL · COMPLETE

11. fx

### The Seven Values (c10values, main)

1. fx

2. Go: Go to the first inscription: Loyalty

3. Scene `c10Value`
   - NARRATION: {C9VAL[i].charAt(0)}{C9VAL[i].slice(1).toLowerCase()}. {sc_}
   - NARRATION: The stone lights, dimly. Integrity isn't a thing you have. It's a thing you owe. / The stone lights up.

4. Objective: Identify the choice behind each value ○ Duty ○ Respect ○ Service and stewardship ○ Honor ○ Integrity ○ Personal courage

5. Go: Return to the center and review the seven values

6. Scene `c10ValReview`

7. Go: Stand before the masked brothers

8. Scene `c10ValOath`
   - gr: Pledge. The oath isn't words. It's a weight. Every brother carries it the rest of his life.
   - gr: Will you accept the responsibility that comes with it?
   - NARRATION: All seven stones go dark at once. In the middle of the clearing, the smoke pulls together into one last memory.

### The Room Remembers (c10room, main)

1. fx

2. fx

3. Objective: Find the three places the room remembers ○ The distortion by the Lodge porch ○ The distortion at the tree line ○ The distortion on the path

4. Objective: Watch each memory ○ View the memory by the Lodge porch ○ View the memory at the tree line ○ View the memory on the path

5. Objective: Find the source of each sound ○ Find what's making the laughter ○ Find what's making the shouting ○ Find what's making the slamming

6. Objective: Compare what each memory left behind ○ A photo from 1971 ○ A wooden paddle ○ A single brass key

7. Go: Go to the chalkboard

8. Scene `c10RmOrder`
   - NARRATION: Belonging. Then pressure. Then silence. The room wrote it in that order every single time.
   - NARRATION: The house gave him a place to belong. Then it used that belonging to buy his silence.
   - NARRATION: The smoke changes. The chalkboard becomes an altar. The steel door becomes two pillars. Seven stones rise out of the grass around the clearing.
   - TITLE: PHASE III · THE OATH

### The Empty Chairs (c10chairs, main)

1. fx

2. Scene `c10Q3Open`
   - NARRATION: The chairs slide into a circle beneath the trees. Five of them. Nobody is sitting in any.
   - Danny: (One of these is his. I already know it is.)

3. Objective: Look at each empty chair ○ The chair with a clock hanging over it ○ The chair that's soaking wet ○ The chair tagged SPRING '87 ○ The chair with a blank tag

4. Objective: Find Andre's chair by following the whistle

5. Objective: What was left around his chair ○ Andre's roll-call clipboard ○ His pledge captain pin ○ A sheep mask in the grass

6. Objective: Stay by Andre's chair through the whole memory

7. Objective: Leave something for Andre ○ Set his roll-call whistle on the chair

8. Scene `c10Q3End`
   - NARRATION: Brotherhood isn't only the people still in the room. It's the ones who got hurt. The ones who didn't come back.
   - NARRATION: The chairs fade. Smoke comes up out of the grass, and in the smoke, a room he knows: a chalkboard, a clock, a steel door.

### The Choice to Belong (c10choice, main)

1. fx

2. Objective: Look at the things from college ○ The duffel bag ○ The prison sign ○ The five-dollar bill

3. Objective: Find the memory of Big Ed ○ Big Ed, by the Lodge porch

4. fx

5. Objective: Follow the memory cues ○ The first lantern ○ The second lantern ○ The third lantern

6. Scene `c10Throne`
   - g: Marcus says you're Big Ed's kid. That true?
   - Danny: Yeah.
   - g: Then you already know what this house is. The question is whether you want it.
   - Danny: (That was the first time I really wanted it. Not for Dad. For me.)
   - NARRATION: Things he carried that semester lie in the grass around the throne. Some of them felt like home. Some of them felt like a hand on the back of his neck.

7. Objective: Belonging, or pressure to fit in? ○ Your propeller hat ○ A rush-party photo ○ A crumpled twenty ○ Big Ed's 1994 composite ○ A beer pong ball with a signature ○ Marcus's coffee mug

8. Scene `c10Q2End`
   - NARRATION: The memories sink back into the grass. Where they were, a row of empty chairs is waiting.
   - TITLE: PHASE II · THE BROTHERHOOD

### The Boy Before (c10boy, main)

1. fx

2. Scene `c10Q1Open`
   - NARRATION: Things from home lie in the grass where they can't possibly be. A sweatshirt. A helmet. A letter.
   - v: Danny! DANNY! Come here, I want everybody to see you!
   - Danny: (…Dad?)

3. Objective: Find the three things from home ○ Find the tiny ΑΣΡ sweatshirt ○ Find the dented football helmet ○ Find the scholarship letter

4. Objective: Touch each memory ○ Remember the tiny ΑΣΡ sweatshirt ○ Remember the dented football helmet ○ Remember the scholarship letter

5. Objective: Follow the voice ○ The voice by the Lodge ○ The voice by the trees ○ The voice on the path ○ The voice near the middle

6. Go: Arrange the memories on the table

7. Scene `c10Q1Order`
   - NARRATION: Five. Nine. Seventeen. A light comes up from the table, and the memories start to play.

8. Go: Step into the memory

9. Scene `c10Q1Project`
   - NARRATION: The kitchen table, every night. Big Ed tells the same stories about Alpha Sigma Rho.
   - ed: …and the whole house is chanting my name, and I'm standing on the roof with the Dean's fountain mower, and THAT'S when I knew. I belonged.
   - ed: You'll know it too, kid. When they want you. You'll feel it.
   - kd: What if they don't want me?
   - ed: Then you MAKE 'em want you.
   - NARRATION: He nodded. He spent the next ten years making people want him.
   - NARRATION: For a few seconds, the clearing is just a clearing. Crickets. The Lodge. Ezra breathing.
   - Danny: (I wanted to belong long before Alpha Sigma Rho. Long before Grant. Long before any of them.)
   - NARRATION: Then the grass starts moving again. New things lie in it: a duffel bag, a prison sign, a five-dollar bill.
