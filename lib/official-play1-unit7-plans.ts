import type {PlannerBlock} from './lesson-planner';
import type {OfficialPlannerPlan} from './official-lesson-plans';
type Stage=[string,number,PlannerBlock['kind'],string];
function plan(session:number,title:string,pages:string,manual:string,objectives:string,materials:string,support:string,stages:Stage[]):OfficialPlannerPlan{
 const id='official-play1-u7-'+session;
 return {kind:'plan',id,groupId:'',book:'Play 1',unit:7,lessonId:'extra-official-play1-u7-lesson'+session,title:`Session 7.${session} · ${title}`,date:'',duration:stages.reduce((n,s)=>n+s[1],0),status:'ready',objectives,comments:'',revision:0,updatedAt:0,
 source:{book:'Play 1 · Official Topic 7 lesson plans',pages:`PDF ${pages}; Manual ${manual}`,materials,support,timings:'source'},
 blocks:stages.map(([stage,minutes,kind,instructions],i)=>({id:id+'-'+i,stage,minutes,kind,instructions,title:'',resourceId:'',comments:'',url:''}))};
}
export const officialPlay1Unit7Plans:OfficialPlannerPlan[]=[
 plan(1,'What’s this? What are those?','1–3','76',
 'Name monkey, parrot, panda, elephant, giraffe and alligator. Use this/that for one animal and these/those for several, choosing near or far forms according to distance.',
 'Animal picture cards; flashlight; animal toys if available; backpack for Pass the Parcel; drawing paper; audio 7.01.',
 'Demonstrate near/far and one/many with the cards before asking children to choose a form. Keep the animal drawings for later sessions. For the back-drawing game, offer drawing on paper if a child prefers.',[
 ['Warm-up · Pass the Parcel',5,'game',`Welcome children and review the classroom routine. Pass a backpack around the group and use familiar objects to practise “What’s this? This is a…” and “What’s that? That’s a…”.
Move an object closer or farther away so the choice of this or that has a clear meaning. Explain that today they will use the same questions at the zoo.`],
 ['Stage 1 · Meet the zoo animals',10,'activity',`Open Manual page 76 and explore the pictures. Ask “What do you see?”, then play audio 7.01 while children follow the comic and point to the six animal words.
Divide the board into four sections labelled this, that, these and those. Children copy the grid, listen again and fill it using the dialogue. Check together, modelling the difference between one animal and several, near and far.`],
 ['Stage 2 · Safari questions',10,'game',`Split the class into two groups to read the comic chorally. In pairs, complete Activity 2: draw an animal with a finger on a partner’s back and ask “What’s this?”, or use paper instead.
Give each child two animal pictures to place in agreed classroom areas. Sit as if riding a safari car; point to nearby or distant cards with the flashlight and ask the matching question. Rotate the driver/questioner and repeat with groups of animals for these/those.`],
 ['Showtime · Our picture zoo',10,'activity',`Use Activity 3 to draw favourite animals and make a picture zoo. Display the drawings along the board, with some close to the visitors and others farther away.
Pairs tour the zoo, asking “What’s this/that?” or “What are these/those?” and answering with the animal name. Swap roles and prompt the correct singular or plural form when needed.`],
 ['Wrap-up & homework',5,'activity',`Quickly review the six animals and the four question forms. Collect and keep the drawings for future lessons, explain homework, tidy and finish the goodbye routine.
Homework: repeat along with the review video; practise this/that/these/those animal questions with a parent; complete Notebook page 61.`],
 ]),
 plan(2,'Can animals do that?','4–6','77',
 'Use jump, fly, swim, run, climb and eat to describe animal abilities. Ask “Can monkeys climb?” and answer “Yes, they can” or “No, they can’t”, adding an ability sentence.',
 'Animal picture cards; board and pen for a can/can’t chart; marked areas for movement and the Living Zoo; audio 7.02.',
 'Rehearse the animal-sound clues beforehand and use clear ability examples such as monkeys climbing and parrots flying. For Sleeping Animals, children move only within the agreed area; use a clear stop/sleep signal and keep the route visible.',[
 ['Warm-up · Guess the animal',5,'game',`Welcome children, review the routine and check homework. Ask them to close their eyes while you make an animal sound, then answer “What’s this?” or the chosen animal question.
Rotate the sound-maker and questioner so children practise asking as well as answering. Use pictures if a sound clue is difficult to recognise.`],
 ['Stage 1 · Can and can’t',10,'activity',`Explore Manual page 77 and play audio 7.02. Children follow the dialogue, identify the action words, then repeat and act each scene as you pause the recording.
Write jump, fly, swim, run, climb and eat beside can/can’t on the board. Listen again and build the chart together. Model a full exchange such as “Can monkeys climb? Yes, they can. Monkeys can climb.” Invite children to make another question.`],
 ['Stage 2 · Partner questions and Sleeping Animals',10,'game',`In pairs, use Activity 2’s pictures to ask about animal abilities. A partner answers and adds what the animal can do; children may also write a question and answer if appropriate.
Play Sleeping Animals: give the sleep signal, then wake the animals with a sentence such as “Monkeys can climb.” Children mime the animal and action within the marked area. Return to sleep, change the animal and let children lead some rounds.`],
 ['Showtime · Living Zoo',10,'activity',`Assign children to animal stations while two classmates become zoo visitors. The animals act from their places; the visitors walk around, with one asking ability questions and the other answering.
Swap the visitors’ asking and answering roles, then rotate the cast so everyone gets a turn as a visitor. Prompt can/can’t and the full “Yes, they can / No, they can’t” response.`],
 ['Wrap-up & homework',5,'activity',`Review a few useful animal/action combinations and correct recurring question or answer errors. Explain homework, tidy and finish the usual routine.
Homework: repeat along with the review video; practise can/can’t questions and animal-ability sentences with a parent, using the lesson pictures; complete Notebook page 62.`],
 ]),
 plan(3,'Group show · A zoo tour','7–8','78–79',
 'Understand and act out the zoo story. Identify animals with this/that/these/those and ask and answer questions about what they can do.',
 'Manual story pages; animal picture cards; character or role prompts; space to arrange a zoo-tour route; audio 7.03.',
 'Use the book’s actual script and animal order; the source starts the tour with giraffes. Stage 2 allows 10–15 minutes: the displayed plan uses 10 for a 40-minute session, with up to 5 extra minutes for rehearsal.',[
 ['Warm-up · Mirror Mirror',5,'game',`Welcome children and put them in facing pairs. One child leads slow movements while the other mirrors them; call “Switch!” to exchange roles.
Add the unit language: the leader mimes an animal action and the follower says a matching sentence, such as “Alligators can swim”, while copying the movement.`],
 ['Stage 1 · Listen and read the story',10,'activity',`Explore Manual pages 78–79 and identify the setting and characters. Play audio 7.03 while children follow the conversation with a finger.
Play it again, pausing after sentences for children to repeat. Check who is speaking, which animal is being identified and what it can do. Model expression and the near/far question forms in context.`],
 ['Stage 2 · Roles and zoo route',10,'activity',`Assign characters and let children try reading different parts. Help them rehearse questions, responses and the animal-ability lines from the script.
Arrange the animal pictures as a zoo-tour route. Ask which animal appears first, then work together to put the remaining pictures in the story’s order. Walk through the route while rehearsing the dialogue.`],
 ['Showtime · Reading show',10,'activity',`Guide the group through the zoo story using the route and animal pictures as cues. Children read or say their character’s lines and respond to the previous speaker.
Offer a short prompt if someone loses their place, then let the performance continue. Repeat a difficult exchange together and encourage another attempt with less teacher support.`],
 ['Wrap-up & homework',5,'activity',`Collect the pictures as a cool-down and revisit a few mistakes from the show. Explain the assignment, tidy and finish the goodbye routine.
Homework: repeat along with the review video; practise animal-identification questions and ability exchanges with a parent; complete Notebook pages 63–64.`],
 ]),
 plan(4,'Get Ready · My zoo map','9–11','80',
 'Create a zoo map with favourite animals and write questions and answers about them. Prepare a personal speech following Ryan’s example, including animal names, abilities and preferences.',
 'Manual page 80 and Ryan’s speech recording; paper; stamp ink or finger paint; black pens; children’s animal pictures.',
 'Use Ryan’s speech as a sequence rather than requiring every child to memorise the whole model: introduce the zoo, identify an animal, ask about its abilities, then share a preference. Help children plan where their animals will go before making the map.',[
 ['Warm-up · Animal Abilities',5,'game',`Welcome children, check homework and briefly rehearse the group show. Play an animal-ability version of Simon Says: ask “Can elephants run?” and children answer and mime on the spot.
For an impossible action, children answer “No, they can’t” and freeze until the next question. Change animals and let children take turns asking.`],
 ['Stage 1 · Ryan’s zoo map',10,'activity',`Open Manual page 80 and discuss what can be seen on Ryan’s map. Play his speech and ask children to listen for the questions, using a large question mark on the board as a cue.
Listen again, pausing for children to repeat each sentence and find the matching animal. Notice how the speech combines this/that, ability questions and statements, and “I like…” sentences.`],
 ['Stage 2 · Plan and make a zoo',10,'activity',`Use Exercise 2 to choose favourite animals and plan their positions on a zoo map. Demonstrate making animal prints with stamp ink or finger paint, then add details with black pen.
Help children write a question and answer for each animal on the map. Encourage them to identify the animal and include an ability, checking that the writing matches their picture.`],
 ['Showtime · Prepare my zoo speech',10,'activity',`Children use their maps and the questions they wrote to prepare a final speech. Follow Ryan’s opening: “My name is… We are in the zoo. Let’s go and have a look.”
Add animal-identification and ability exchanges, then a favourite-animal sentence. Listen to short rehearsals and prompt missing language so the written speech is ready for the later presentation.`],
 ['Wrap-up & homework',5,'activity',`Give feedback and encouragement, correct a useful phrase and remind children to keep the zoo map and speech. Tidy and finish the usual routine.
Homework: repeat along with the review video; present the zoo speech to a parent; complete Notebook page 65; write about a zoo in their own city using the unit’s words and patterns.`],
 ]),
 plan(5,'Sounds · j, w, v and blending','12–14','81',
 'Recognise j–Jake, w–windy and v–van and blend them with previously learned sounds. Read and build familiar words, extending to longer examples according to the group’s level.',
 'Letter/sound and word cards; letter-labelled building blocks; Topic 7 board game and counters; optional ABC song.',
 'Keep letter names and letter sounds distinct when using the alphabet song or letter yoga. Start with regular short words such as jet, jam, van and wet. The source also includes clusters, longer words and was; jar depends on the pronunciation model, so do not label every item as simple short-vowel CVC practice.',[
 ['Warm-up · Recall and rehearse',5,'activity',`Welcome children, review the rules and check homework. Briefly rehearse the group show to maintain confidence with the unit dialogue.
If useful, sing an ABC song to recall letter names, then return to the sounds the letters make. Review a few familiar sound/action pairs before introducing today’s letters.`],
 ['Stage 1 · Sounds and word models',10,'activity',`Explore Manual page 81. Use letter yoga or actions to connect each letter’s name, sound and key word, introducing j–Jake, w–windy and v–van.
Complete Activity 2 by matching pictures to phrases and reading the phrases or sentences. Write the target letters on the board and model blending a few words such as wet, van and jam, adding longer source examples only as the group is ready.`],
 ['Stage 2 · Partner blending and letter blocks',10,'activity',`Put children in pairs to say sounds and blend words for each other. Swap the reader and listener roles, revisiting a sound when a word is unclear.
Give pairs letter-labelled building blocks. Say a selected word and have them arrange its letters, then point to each sound and blend the completed word. Use short words first and check the spoken word against the letters built.`],
 ['Showtime · Blending board game',10,'game',`Give each pair the Topic 7 board game and counters. Children play rock-paper-scissors; the winner moves one space and blends the word on that square.
A child who cannot read the word returns to the previous space, following the source rules. Briefly model the difficult blend before the next turn so it becomes another learning opportunity. Continue with partners taking turns reading and checking.`],
 ['Wrap-up & homework',5,'activity',`Review j, w and v with their key words and correct a few unclear sounds or blends. Collect the blocks and cards, tidy and finish the routine.
Homework: repeat along with the review video; practise j–Jake, w–windy, v–van and the assigned words; complete Notebook page 66. Source word list: jet, jump, jar, jam, vent, van, oven, wet, wind, Jack, will, vest, was.`],
 ]),
 plan(6,'Topic consolidation · Our zoo','15–16','82',
 'Review animal identification and abilities, focusing on difficult language, especially this/that/these/those. Sequence and act out a short exchange, describe an animal and rehearse the group show.',
 'Manual page 82; picture-sequence cards; board and pen; a soft object for Hot Potato; drawing paper; children’s zoo maps and speeches.',
 'Select review activities according to the group’s difficulties. Use the actual Activity 2 sentences and three tongue twisters from the book. Check that children have their zoo maps and personal speeches ready for the next session.',[
 ['Warm-up · Check show preparations',5,'activity',`Welcome children and review the rules with movement. Check the mini-show assignment, including each child’s zoo map and speech.
Recall one or two animal questions and responses. Identify what needs another model before today’s focused review.`],
 ['Stage 1 · Focused language review',10,'activity',`Return to language that has been difficult in class or home practice. Use familiar cards or games to review this/that/these/those with meaningful near/far and one/many examples.
Practise ability questions alongside identification, such as “What are those? Those are elephants. Can they jump?” Let partners try the exchange with a different animal picture.`],
 ['Stage 2 · Sequence and Hot Potato',10,'game',`Open Manual page 82 and complete Exercise 1 in pairs: put the pictures in order, then act out the exchange.
Write Activity 2’s sentences on the board. In a circle, children read one word each and pass the soft “hot potato” along. Repeat with the three printed tongue twisters, returning to words or sound combinations that need more practice.`],
 ['Showtime · Describe and rehearse',10,'activity',`Use Exercise 3 for children to draw a zoo animal and describe it to the group. Prompt the animal name and what it can or cannot do.
Then rehearse the group show. Confirm the order of speakers and use the animal pictures as cues, giving children another chance at difficult questions or responses.`],
 ['Wrap-up & homework',5,'activity',`Review what children need for Showtime and organise their maps, speeches and props. Give encouragement, tidy and finish the usual routine.
Homework: review the unit and complete Notebook page 67. Rehearse the personal zoo speech and the group-show lines.`],
 ]),
 plan(7,'Showtime · Zoo-planning contest','17–19','83',
 'Present a personal zoo map using the speech from Session 7.4. Listen to classmates, identify the animals mentioned, vote for a zoo design and perform the group show.',
 'Children’s zoo maps and speeches; Mini Show listening worksheets; one sticker or voting token per child; animal pictures and group-show props.',
 'Model the audience task before presentations: colour the animals heard in each mini-show. Give children one minute to vote after everyone has presented. Keep feedback supportive and focused on clear communication and effort.',[
 ['Warm-up · Drama and preparation',5,'activity',`Begin with a short drama warm-up using familiar animal actions. Review the home rehearsal and help children organise their maps and speeches.
Explain the zoo-planning contest and remind children that they will listen to every presentation before voting.`],
 ['Mini-show · Present and vote',20,'activity',`Give each child a listening worksheet and a sticker or voting token. Demonstrate the task: colour the animals mentioned while listening to a classmate’s speech.
Model a short presentation with your zoo map, then invite children to present one by one. Use the unit’s identification and ability questions and answers. After the presentations, allow one minute for children to vote for the zoo they would like to build.`],
 ['Group show · Zoo story',10,'activity',`Assign the story roles and set out the animal pictures or props. Remind children of the first exchange, then let the group perform the zoo tour.
Offer a discreet prompt when needed and maintain an encouraging audience. Invite brief, constructive feedback on what classmates communicated well.`],
 ['Wrap-up & home practice',5,'activity',`Celebrate the mini-shows and group performance. Revisit a few common errors with clear models and encourage children to try the improved wording or pronunciation.
Tidy and finish the routine. Home practice: rehearse the performance again, paying attention to pronunciation, intonation and pace; review the unit presentation.`],
 ]),
 plan(8,'Evaluation · Zoo pictures and abilities','20–21','84',
 'Ask and answer about animals using this/that/these/those and can/can’t. Read familiar sounds and words, connect animals with abilities, and complete individual written tasks.',
 'Manual page 84 and the Evaluation Guide; Notebook evaluation pages; animal/action pictures; pen or stickers for recording achievement.',
 'Use Manual page 84 from the session heading; the body’s page 72 is a copied reference. The source lists Notebook evaluation pages 67–68 and follow-up pages 68–70: check these against the edition in use before assigning them.',[
 ['Warm-up · Drama and key questions',5,'activity',`Use a short drama warm-up to settle children, then quickly recall the unit’s main questions with animal pictures.
Include one/many and near/far examples and a can/can’t exchange. Explain that the tasks will show what they can identify, say, read and write about the zoo.`],
 ['Evaluation · Pair conversations and sounds',15,'activity',`Demonstrate the evaluation using Manual page 84 and the Evaluation Guide, then put children in pairs while you circulate and listen.
Use Ryan’s zoo pictures for Activity 1’s questions, read the sounds in Activity 2, and match animals to what they can do in Activity 3 before telling a classmate. Include the guide’s listening and word-reading checks; record strengths and specific difficulties.`],
 ['Notebook · Individual evaluation',15,'activity',`Use the matching Notebook evaluation pages for independent work. Children unscramble and match, circle and write the correct answer, compare what animals can and cannot do using the given verbs, and supply missing letters.
Observe what they can complete without help and keep notes alongside the conversation results. Check the edition’s page numbering: the source specifies Notebook pages 67–68.`],
 ['Wrap-up & follow-up',5,'activity',`Encourage children and model corrections for selected mistakes. Complete the evaluation report after class using both spoken and written work.
Give extra practice only for specific difficulties; the source assigns no homework when learning is secure and suggests optional reading extensions for confident children. It refers to Notebook pages 68–70 for further review, subject to checking the edition.`],
 ]),
];
