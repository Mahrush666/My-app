import type {PlannerBlock} from './lesson-planner';
import type {OfficialPlannerPlan} from './official-lesson-plans';
type Stage=[string,number,PlannerBlock['kind'],string];
function plan(session:number,title:string,pages:string,manual:number,objectives:string,materials:string,support:string,stages:Stage[]):OfficialPlannerPlan{
 const id='official-act3-u3-'+session;
 return {kind:'plan',id,groupId:'',book:'ACT3',unit:3,lessonId:'act3-u3-lesson'+session,title:`Session 3.${session} · ${title}`,date:'',duration:40,status:'ready',objectives,comments:'',revision:0,updatedAt:0,
 source:{book:'ACT3 · Official Topic 3 lesson plans',pages:`PDF ${pages}; Manual ${manual}`,materials,support,timings:'source'},
 blocks:stages.map(([stage,minutes,kind,instructions],i)=>({id:id+'-'+i,stage,minutes,kind,instructions,title:'',resourceId:'',comments:'',url:''}))};
}
export const officialAct3Unit3Plans:OfficialPlannerPlan[]=[
 plan(1,'Playing on the playground','1–6',19,
 'Name slide, swing, jungle gym and seesaw. Ask “What are you doing?” and answer “I’m/We’re playing on the… I’m/We’re having fun.”',
 'Session 1 printables; ACT3 town map and character counters; A3 playground picture; equipment cards; Playground Song 1 or 2, with video and audio.',
 'Use Song 1 for an active or more confident group, or Song 2 for a quieter group needing more support. Model singular I’m and plural We’re with characters before independent speaking.',[
 ['Warm-up · Town review and song',5,'song',`Greet children and briefly review the classroom routine. Use the town map and character counters for a quick review of familiar buildings.
Play Playground Song 1 or 2 to suit the group. Children stand, sing and copy the movements to preview the playground topic.`],
 ['Stage 1 · Meet the playground',10,'activity',`Move Liz and Chuckles from location 2 to 3 on the ACT3 map. Show the playground picture and ask “What do you see?” Introduce slide, swing, jungle gym and seesaw.
Place one or two characters on equipment. Model “What are you doing?” and “I’m/We’re playing on the… I’m/We’re having fun.” Reposition characters for children to ask and answer, then complete Manual page 19.`],
 ['Stage 2 · Matching and musical mimes',10,'game',`In pairs, place eight equipment cards face down. Partners take turns asking “What are you doing?”, turning over a card and answering. If their cards match, they call you over and answer together using “We’re…”. Turn non-matching cards back over.
Then play the song while children move in a circle. Stop the music for an equipment mime; ask individuals to describe it. Pair children with matching actions and elicit the plural answer.`],
 ['Showtime · Partner playground',10,'activity',`Give each pair a playground picture and character cut-outs. One child asks the question while the other positions characters and answers with I’m or We’re, followed by “having fun”.
Swap roles and change the equipment. Invite pairs to demonstrate with the large playground picture, prompting only when necessary.`],
 ['Wrap-up & homework',5,'activity',`Review the four equipment words and correct a few recurring I’m/We’re errors. Tidy up, reward participation and say goodbye.
Homework: repeat along with the review video; complete Notebook page 13; practise playground sentences with a parent, using “playing on the…” for equipment.`],
 ]),
 plan(2,'How many are there?','6–10',20,
 'Name playground and sand box; review the four equipment words. Ask “How many… are there?” and answer with “There is/are…” and “My playground has…”.',
 'Session 2 printables; A3 playground picture; multiple equipment cards; empty-playground worksheets; How Many song; eye mask; glue or Blu-tack; scissors.',
 'Use pointing and counting before full sentences; contrast one item with several. During card collection, use a clear route and controlled movement. Repeat an unclear telephone message without singling out a child.',[
 ['Warm-up · Mirror Me',5,'game',`Greet children, check homework and review the rules. In pairs, A mimes an equipment action and answers your “What are you doing?” question.
B mirrors the movement. Swap roles so everyone recalls the previous lesson’s language before counting equipment.`],
 ['Stage 1 · Count the playground',10,'activity',`Show the playground picture and elicit the equipment, adding playground and sand box. Ask “How many slides are there?” Children count and answer; model “There is…” for one and “There are…” for more than one.
Add “My playground has…”. Sing the How Many song, then use the pictures on Manual page 20 for partner questions and answers.`],
 ['Stage 2 · Build and pass the message',10,'game',`Draw an empty playground. While a host closes their eyes or wears an eye mask, classmates collect equipment cards and attach them until the host says “Stop!”. Children ask how many of each item there are; the host counts and answers. Rotate hosts.
For Broken Telephone, whisper a quantity sentence around the group. The last child places that number of cards on the board and repeats the message. Change the equipment and rotate the first and last positions.`],
 ['Showtime · My playground',10,'activity',`Give children an empty playground and equipment pictures. They cut and paste a personal playground, then count what they have included.
Each child presents with “My playground has…” and answers classmates’ “How many…?” questions. Prompt singular/plural forms and allow children to point while counting.`],
 ['Wrap-up & homework',5,'activity',`Return to one example of There is/There are and explain the Notebook task. Tidy and finish the usual goodbye routine.
Homework: repeat along with the review video; complete Notebook page 15; ask and answer equipment-counting questions with a parent.`],
 ]),
 plan(3,'Do you want to play?','11–15',21,
 'Name hide-and-seek, jump rope, tag, soccer, basketball, tennis and ping-pong. Invite a friend with “Do you want to play…?” Accept politely or decline and suggest another game.',
 'Session 3 printables; sport/game cards; balls, bats and jump rope as available; eye mask; chairs; rhythm/music; capsule machine or lucky box.',
 'Model both “Sure, let’s play!” and “No, thanks. I want to play…”. A lucky box with rolled picture cards replaces the capsule machine. Use short demonstrations so games support speaking within the allocated time.',[
 ['Warm-up · Follow the leader',5,'game',`Welcome children, check homework and review the rules through movement. Choose a leader for the class to copy.
Ask “What are you doing?” The leader answers and mimes a familiar playground action. Rotate leaders so several children lead and speak.`],
 ['Stage 1 · Invitations and choices',10,'activity',`Show the sports equipment and picture cards to introduce the seven games. With another adult or a puppet, model an invitation, acceptance, and a polite refusal with an alternative: “No, thanks. I want to play tag.”
Demonstrate unfamiliar games briefly. Ask individual children what they want to play; accept an invitation with a short demonstration, or prompt a complete alternative after a refusal.`],
 ['Stage 2 · Lucky invitations',10,'game',`Put game cards in capsules or a lucky box, with another set displayed. Classmates point to a displayed game and ask “Do you want to play…?” The child draws a card, accepts if it matches, or declines and names the drawn alternative. Return the card and rotate.
For another round, place game cards under chairs. Children move to a rhythm, then sit when it stops. A questioner asks each child, who responds using the card under their chair. Rotate the questioner.`],
 ['Showtime · Choose a game together',10,'activity',`Give each partner a set of game cards. A places a card between them and invites B to play that game.
B reveals a card and accepts, or politely declines and suggests its game. Swap roles and repeat with different choices. Listen for a complete question and a polite response; support pairs who need a model.`],
 ['Wrap-up & homework',5,'activity',`Briefly correct recurring language errors and review how to accept and decline politely. Pack away the equipment and finish the usual routine.
Homework: repeat along with the review video; complete Notebook page 16; practise invitations with a parent using today’s sports and games.`],
 ]),
 plan(4,'Story · Finding a game for everyone','16–19',22,
 'Understand and act out the playground story. Invite others to play, respond to suggestions and use “I don’t have legs”, “What can you play?” and “I’m it!” in context.',
 'Session 4 printables; story character puppets or masks; background pictures; soccer ball and jump rope; game cards; tick/cross floor circles; rhythm/music.',
 'Use the actual story on Manual page 22 for the dialogue and sequence; this summary does not add missing story lines. Model play on equipment, play in the sand box and play a sport as different patterns.',[
 ['Warm-up',5,'activity',`Welcome children, review the rules with movement and check homework. Quickly recall a few game invitations and responses.
Prepare the puppets and show the playground setting. Ask children to predict which games the characters might want to play.`],
 ['Stage 1 · Follow and retell the story',10,'activity',`Act out the story with the character puppets, then go through Manual page 22. Ask short understanding questions about each picture and why a suggestion does or does not suit a character.
Split the class into the i2Bot group and the children’s group. Use props and background pictures as stations; move through them to retell the story in order. Swap roles and prompt difficult questions.`],
 ['Stage 2 · Go and Stop / Yes or No',10,'game',`Play a rhythm for children to move. Stop it for a game mime; ask individuals “What are you doing?” Repeat in pairs, with matching actions and “We’re playing…”.
Put a tick and a cross in two floor circles. Each child chooses a game card, hears an invitation, steps into the matching circle and gives a full answer. They then invite the next child. Repeat without cards for personal choices.`],
 ['Showtime · Act out the story',10,'activity',`Rotate character roles during rehearsal so children experience different parts. Use the story pictures to keep the sequence clear.
Assign roles and have the class perform with the puppets, masks or real objects. Encourage children to respond to one another and praise their participation after the performance.`],
 ['Wrap-up & homework',5,'activity',`Give encouragement and correct one or two useful phrases from the performance. Tidy and finish the goodbye routine.
Homework: repeat along with the review video; complete Notebook page 17; practise “What are you doing?” and “We’re…” with a parent.`],
 ]),
 plan(5,'Sounds · h, f, l, s, j','19–25',23,
 'Recognise and produce h, f, l, s and j with hopping, finger, lollipop, snake and jelly. Match sounds to letters; extend to CV/VC blending with previously learned vowels.',
 'Session 5 Sounds printables; letter and word cards; floor circles and toy hammers; five chairs; laminated monster-mouth pictures; dry-wipe pens; toothbrush erasers; board-game printables.',
 'Keep the focus on letter sounds rather than letter names. Add CV/VC or CVC work only with letter sounds already known. Prepare toothbrush erasers in advance; the monster activity may use individual letters or familiar words.',[
 ['Warm-up · Recall familiar sounds',5,'activity',`Welcome children, check homework and follow the usual routine. Recall a few previously learned sounds with their actions.
Explain that today’s five sounds each have an action and a key word. Keep this introduction short so children can spend most of the lesson listening and responding.`],
 ['Stage 1 · Sound actions and Whack-a-mole',10,'game',`Model h with hopping, f with fingers, l with licking a lollipop, s with a snake-shaped arm and j with wobbling jelly. Children stand in a circle, repeat the sounds and words, and perform the actions to a rhythm.
Place letter cards in floor circles. Say a sound; children find its letter, tap it with a toy hammer and repeat the sound. Move from whole-class turns to pairs; add familiar CV/VC cards when ready.`],
 ['Stage 2 · Sound chairs and monster teeth',10,'game',`Put one target letter on each chair. Children move to a rhythm, then sit at the stop signal. A host says a sound; the child at its letter raises their hands and repeats it. Rotate the host and change seats.
Give children laminated monster mouths with letters or familiar CVC words written on the teeth. Say a target sound or word; they find and erase the matching item with the prepared toothbrush eraser.`],
 ['Showtime · Sounds board game',10,'game',`Use the printable board and a pile of sound cards. Children play rock-paper-scissors; the winner moves one space, draws a card and says its sound.
Include familiar CV/VC blending cards for a group ready for the extension. The first player to finish the board wins. Help children blend again when a sound is unclear rather than replacing their turn with a teacher answer.`],
 ['Wrap-up & homework',5,'activity',`Show the five letters in a new order for quick sound-and-action recall. Give feedback, tidy and finish the routine.
Homework: repeat along with the review video; practise h–hopping, f–finger, l–lollipop, s–snake and j–jelly; complete Notebook page 18.`],
 ]),
 plan(6,'Review · Make a playground','26–27',23,
 'Use a personal playground craft to describe equipment, count objects, say what people are doing and invite friends to play. Rehearse a short show using the unit’s language.',
 'Topic 3 craft materials and playground props; equipment/game cards; teacher’s finished example; puzzles or letter blocks for early finishers.',
 'Choose review activities from the unit according to the group’s difficult language. Support craft-making and provide a short phrase sequence for children who need help preparing the show.',[
 ['Warm-up · Sound check',5,'activity',`Follow the usual arrival routine and check homework. Recall h, f, l, s and j with the words and actions from the previous session.
Notice which sounds or language patterns need another model; use that information to choose the focused review.`],
 ['Stage 1 · Focused language review',10,'activity',`Review the language children found difficult: “What are you doing?”, I’m/We’re, “How many… are there?”, There is/are, or invitations and alternatives.
Reuse an appropriate card, movement or partner activity from earlier sessions. Model the difficult exchange, then give children several chances to use it with different equipment or games.`],
 ['Stage 2 · Playground craft',10,'activity',`Help children finish the Topic 3 playground craft. Circulate to ask what equipment they are adding and how many items they have.
Support children who need help assembling it. Give early finishers a puzzle, letter blocks or a short conversation about their playground.`],
 ['Showtime · Rehearse the mini-show',10,'activity',`Demonstrate a short presentation with your craft. Focus on describing the playground, counting equipment, saying what someone is doing and inviting a friend to play.
Children rehearse using their own craft and the language they can manage. Prompt a missing phrase, then let them try again independently. Keep the craft ready for the next session’s Showtime.`],
 ['Wrap-up & homework',5,'activity',`Review what children will show next time and help them organise their craft and materials. Tidy and say goodbye.
Homework: review the unit and complete Notebook page 19. Prepare the mini-show using the language practised today.`],
 ]),
 plan(7,'Showtime · My playground','28–29',24,
 'Present a playground using “I’m going to the playground”, equipment quantities, “My playground has…”, action descriptions and an invitation to play.',
 'Children’s playground crafts; teacher’s spare example; playground pictures displayed at children’s eye level.',
 'Offer the teacher’s example if a child has not brought their craft. Set a simple listening task for the audience and keep the presentation supportive; choose prompts to match each child’s ability.',[
 ['Warm-up · Drama and homework',5,'activity',`Begin with a short drama warm-up using familiar playground actions. Check preparation and invite children to show their craft to a partner.
Recall a few useful presentation phrases without rehearsing every child’s full show during the warm-up.`],
 ['Review · Difficult language',10,'activity',`Return to the unit’s remaining difficult language. Use equipment pictures, counting and partner invitations to refresh it.
Give clear models and brief practice, focusing on what will help today’s mini-shows. Encourage children to use both descriptions and questions.`],
 ['Instruction · Model a mini-show',10,'activity',`Place playground pictures at children’s eye level and present your own example. Include a destination, equipment quantities, an action and “Do you want to play?”.
Set an audience listening task, such as remembering the number of swings or the game offered. Guide children through a short rehearsal with their craft; supply your example if needed.`],
 ['Showtime · Individual presentations',10,'activity',`Invite children to present one by one. Let each child use their craft to describe the playground and ask or respond to an invitation.
Keep the audience attentive to the listening task. Offer a discreet prompt when needed, allow the speaker to finish and celebrate each contribution.`],
 ['Wrap-up & home practice',5,'activity',`Praise effort and briefly revisit common errors heard in the presentations. Model improved pronunciation, wording or intonation, then tidy and finish.
Home practice: rehearse the presentation again, paying attention to pronunciation, intonation and pace; review the unit dialogues.`],
 ]),
 plan(8,'Evaluation · Playground conversations','30–31',25,
 'Ask and answer about playground actions, equipment quantities and game invitations in a teacher or partner conversation. Identify secure language and areas needing further practice.',
 'Topic 3 Evaluation printables; coloured pen or star stickers; equipment/game pictures as prompts; another adult’s support if available.',
 'Arrange adult support in advance if needed. Explain the independent paper task before individual conversations, and mark what each child does well. Set extra practice only for specific difficulties.',[
 ['Warm-up · Drama and key phrases',5,'activity',`Use a short drama warm-up to settle children. Quickly recall the unit’s main questions with playground pictures and a few model answers.
Keep this a familiar introduction to the conversation, rather than a new teaching activity.`],
 ['Review · Targeted practice',10,'activity',`Review language that still causes difficulty using familiar unit activities. Include action descriptions, equipment counts and invitations with acceptance or a polite alternative.
Let children practise both asking and answering so they are ready to take either role during evaluation.`],
 ['Instruction · Model the conversation',5,'activity',`Demonstrate the question-and-answer exchange with another adult or a confident partner. Show how to take turns using the evaluation prompts.
Explain what the other children will complete on their printable while you speak to individuals. Check that they understand the task and working rules.`],
 ['Evaluation · Individual conversations',15,'activity',`Invite each child to ask and answer the unit questions with you; partner conversations may also be used. Cover “What are you doing?”, “How many… are there?” and “Do you want to play…?”.
While others work on the printable, record strengths with a coloured pen or star stickers and note the specific language needing support. Give each child opportunities to be the questioner and the responder.`],
 ['Wrap-up & follow-up',5,'activity',`Encourage children and correct selected mistakes with a clear model. Highlight what they can now say about the playground.
Give extra exercises only for identified difficulties; the source assigns no homework to children who are secure. Complete each child’s evaluation report after class.`],
 ]),
];
