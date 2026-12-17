import {officialAct2Unit2Plans} from './official-act2-unit2-plans';
import {officialAct2Unit4Plans} from './official-act2-unit4-plans';
import {officialAct2Unit8Plans} from './official-act2-unit8-plans';
import {officialAct3Unit2Plans} from './official-act3-unit2-plans';
import {officialAct2Unit3Plans} from './official-act2-unit3-plans';
import {officialAct2Unit7Plans} from './official-act2-unit7-plans';
import {officialAct3Unit4Plans} from './official-act3-unit4-plans';
import {officialAct3Unit8Plans} from './official-act3-unit8-plans';
import {officialAct2Unit5Plans} from './official-act2-unit5-plans';
import {officialAct2Unit6Plans} from './official-act2-unit6-plans';
import {officialPlay1Unit5Plans} from './official-play1-unit5-plans';
import type {PlannerBlock,PlannerPlan} from './lesson-planner';
import {officialPlay1Unit7Plans} from './official-play1-unit7-plans';
import {officialPlay1Unit6Plans} from './official-play1-unit6-plans';
import {officialAct3Unit3Plans} from './official-act3-unit3-plans';
import {officialAct2Unit9Plans} from './official-act2-unit9-plans';
import {officialPlay1Units1to4Plans,officialPlay1OpenDoorPlans} from './official-play1-units1-4-plans';

// Published teacher-book summaries are distinct from editable group plans.
export type OfficialPlannerPlan=PlannerPlan&{source:{book:string;pages:string;materials:string;support:string;timings?:'source'}};
type Stage=[string,number,PlannerBlock['kind'],string];
function plan(id:string,lessonId:string,title:string,pages:string,objectives:string,materials:string,support:string,stages:Stage[]):OfficialPlannerPlan{
 return {kind:'plan',id:'official-pu1-u8-'+id,groupId:'',book:'Power Up 1',unit:8,lessonId,title,date:'',duration:stages.reduce((n,s)=>n+s[1],0),status:'ready',objectives,comments:'',revision:0,updatedAt:0,
 source:{book:'Power Up 1 Teacher’s Book',pages,materials,support},
 blocks:stages.map(([stage,minutes,kind,instructions],i)=>({id:'official-pu1-u8-'+id+'-'+i,stage,minutes,kind,instructions,title:'',resourceId:'',comments:'',url:''}))};
}
export const officialLessonPlans:OfficialPlannerPlan[]=[
 ...officialAct2Unit2Plans,
 ...officialAct2Unit4Plans,
 ...officialAct2Unit8Plans,
 ...officialAct3Unit2Plans,
 ...officialAct2Unit3Plans,
 ...officialAct2Unit7Plans,
 ...officialAct3Unit4Plans,
 ...officialAct3Unit8Plans,
 ...officialAct2Unit5Plans,
 ...officialAct2Unit6Plans,
 ...officialPlay1Unit5Plans,
 ...officialAct2Unit9Plans,
 ...officialAct3Unit3Plans,
 ...officialPlay1Unit6Plans,
 ...officialPlay1Unit7Plans,
 ...officialPlay1Units1to4Plans,
 ...officialPlay1OpenDoorPlans,
 plan('1','pu1-u8-vocabulary1','Lesson 1 · Rooms and objects','TB/PB 94–95; AB 94–95; AB notes TB130',
 'Name rooms and objects. Describe home. Begin the “Invite a friend” mission.',
 'Home/room flashcards; audio 3.13–3.16; unit video; paper.',
 'Support: sentence starters. Extend: draw and label a home.',[
 ['Warm-up & mission',5,'activity',"Show two or three different homes. Ask “Is it big or small?”, “What colour is the door?” and “Which is your favourite?” Let pairs give a reason.\nWatch the PB94 unit video, then model the three home sentence starters before children complete their own.\nIntroduce the mission with four mimes: arrange a time, tidy the bedroom, make an activity list and welcome a friend."],
 ['Introduce vocabulary',8,'activity',"Display the room flashcards first. Say each word, have the class repeat, then ask individuals to point to the correct card.\nAdd bath, bed, mirror and radio; connect each object to a room. Practise the difference between the object and the room, such as bath/bathroom.\nMime sleeping, washing or cooking and ask “Where am I?” Children answer with the room; invite a child to lead the next mime."],
 ['Listen & identify',10,'activity',"Open PB95 and establish who is in the house. Play 3.13 while children point to the rooms and objects they hear.\nReplay and ask “Where is Jenny?” or “What is Grandpa doing?” Accept a room name first, then model a full sentence.\nDisplay the flashcards, remove them and play 3.14 for children to number the picture. Check each number and rebuild the card sequence together."],
 ['Chant & movement',5,'song',"Play 3.15 once while you demonstrate an action for each room or object. Children listen and copy the actions.\nPlay again for children to join the chant. Keep the rhythm steady and practise any difficult words between repetitions.\nIn pairs, A chants while B performs the actions; swap roles. Finish with the class chanting and moving together."],
 ['Listen & say',7,'activity',"Play 3.16 one item at a time. Children listen to the action and say which room it suggests; ask them to point to that room in PB95.\nFor a wrong answer, replay the clue and return to the picture instead of immediately supplying the room name.\nIf time allows, use AB95’s listening tick/cross task. Otherwise assign it for follow-up and finish with children making their own room clues."],
 ['Sounds & wrap-up',5,'activity',"Use AB95 audio 4.45 to model the vowel contrast in living and dining. Children listen, repeat and notice that the vowel sounds differ.\nPlay 4.46 and have children match each word to the correct sound group. Replay uncertain items and say the two model words again.\nFinish by showing a few room/object cards for quick recall. Keep this as pronunciation practice; it is not a full CVC decoding lesson."],
 ]),
 plan('2','pu1-u8-lesson2','Lesson 2 · What can you do?','TB/PB 96–97; AB 96–97',
 'Ask and answer about ability with can/can’t. Arrange a time for a friend to visit.',
 'Action flashcards; audio/video 3.17; audio 3.18–3.19; stickers; weekend diary grid.',
 'Support: model answers and activity prompts. Extend: groups invent a challenge.',[
 ['Warm-up',5,'game',"Give each child a sticky note. They draw an object found at home, learn or check its English name, and write the name on the back.\nArrange children in two facing lines. Each looks at the opposite child’s picture and names its room: “You’re in the bedroom.”\nMove one line along so children have a new partner. Repeat; stronger readers can also name the object before naming the room."],
 ['Model can / can’t',6,'activity',"Mime cooking successfully and say “I can cook.” Then mime playing the piano badly and model “I can’t play the piano.” Children repeat with matching gestures.\nUse action cards to practise both forms. Ask a child “Can you swim?” and model “Yes, I can” / “No, I can’t.”\nLet children ask about the cards and give true answers about themselves. Listen for can/can’t and the unchanged action verb."],
 ['Friendly Farm story',10,'activity',"Before listening, ask children to name the characters in PB96 and predict what they can do. Set one listening question: “What can Gracie do?”\nPlay 3.17 or the story video. Children listen and read, then compare answers with a partner: Gracie can eat socks.\nReplay frame by frame, checking who can ride, sing, swim or dance. Assign character roles to groups and replay for them to repeat their own speech bubbles."],
 ['Grammar practice',8,'activity',"Use the PB97 grammar box and 3.18. Children listen and repeat; cover the examples and ask them to recall the sentences.\nBefore 3.19, locate the stickers. Play once for children to point to the right sticker, then again for them to stick it in place.\nChildren read and complete the sentences about the Friendly family. Check answers together and ask a few new ability questions using the same patterns."],
 ['Mission: arrange a visit',8,'activity',"Prepare a diary grid with Saturday/Sunday morning, afternoon and evening. Model the time phrases and add some example commitments.\nDemonstrate an invitation: “Can you come to my house on Sunday morning?” The partner checks the diary and accepts or explains that they are busy.\nGive partners different busy times. They ask until they find a free slot and record the friend’s name. If time allows, mingle to arrange visits with three friends."],
 ['Wrap-up',3,'activity',"Ask a few children an ability question. A child who answers yes demonstrates the skill, such as standing on one leg or writing their name.\nBriefly return to the mission: ask when their friend can visit and tick off the arranging-a-time stage.\nChoose suitable AB96–97 items for practice; use the amount that fits the group rather than requiring both pages during the wrap-up."],
 ]),
 plan('3','pu1-u8-vocabulary2','Lesson 3 · Furniture and positions','TB/PB 98–99; AB 98–99',
 'Name furniture. Describe positions with behind, between and in front of. Plan a tidy bedroom.',
 'Furniture/room flashcards; audio/video 3.20, 3.22–3.23; messy-bedroom picture.',
 'Support: point or move objects before speaking. Extend: describe a hidden object’s position.',[
 ['Warm-up',4,'activity',"Put the room flashcards on the board. Give children familiar object cards or words: mirror, television, dining table, bed and food.\nChildren place each beside a suitable room and say the room name or a short sentence.\nAccept different sensible answers, then discuss alternatives: food can be prepared in the kitchen and eaten in the dining room. Remove and replace room cards for a quick memory check."],
 ['Furniture vocabulary',7,'activity',"Use pictures to introduce armchair, clock, floor, hall, lamp, painting, phone, rug and sofa. Say each word, have children repeat, and check recognition by pointing.\nConnect furniture with possible rooms: “Where can we find a rug?” Accept more than one answer. Indicate the classroom floor to establish floor.\nInvite children to place the object cards by room cards following your instructions. Ask the class to check the placement and say what they can see."],
 ['Song & guessing',8,'song',"PB98: name the objects and colours in the picture. Demonstrate circling the correct word from a pair, then play 3.20 for children to complete the song task.\nCheck the choices, replay and sing together with pointing or simple gestures.\nFor the picture game, one partner secretly chooses a phone picture. The other asks yes/no position questions, such as “Is the phone on the sofa?”, until they identify it. Swap roles."],
 ['Model positions',6,'activity',"Bring three children to the front. Put one between the others and model a sentence using their names. Change the middle child and ask the class to describe the new arrangement.\nMove one child in front of another. Model in front of and behind as two descriptions of the same arrangement.\nChange positions again. Children point or answer “Where is…?” before trying complete sentences. Make sure they understand the positions before moving to the book picture."],
 ['Listen & describe',8,'activity',"PB99: look at the family photograph, then play 3.22. Children identify Sam from the position clues; check that he is the boy in front of Grandpa.\nPlay 3.23 and repeat the grammar examples. Leave gaps in written examples for children to supply the prepositions.\nGroups of five sit with some children beside, in front of or behind others. They describe their positions, then change places on your signal and repeat."],
 ['Mission: tidy the bedroom',7,'activity',"Show a messy-bedroom picture and put children in groups of three. Each group decides where the objects should go to make the room tidy.\nModel a suggestion such as putting a lamp between the cupboard and bed. Children agree on a plan and report their chosen positions to the class.\nTick the tidying stage on the mission. Choose AB98 vocabulary or AB99 position-matching work for follow-up; use children’s errors to decide which needs practice."],
 ]),
 plan('4','pu1-u8-cross-curricular','Lesson 4 · Houses around the world','TB/PB 100–101; AB 100–101',
 'Identify different homes. Read a description. Write about home and possible activities.',
 'House pictures/video; audio 3.24–3.25; paper.',
 'Support: copy and adapt sentence starters. Extend: write three can and three can’t sentences.',[
 ['Warm-up',4,'activity',"Write “I like my bedroom because…” and finish it with a simple example about space, furniture or what you can do there.\nPairs take turns completing the sentence about their own bedrooms. Give thinking time and point to familiar room/object words if needed.\nInvite a few children to share their partner’s or their own reason. Use the answers to recall home vocabulary before introducing other types of home."],
 ['Explore homes',9,'activity',"Watch the PB100 houses video and discuss its questions. Use 3.24 and the pictures to introduce detached house, flats, houseboat, hut, ranch and stilt-house.\nPause for repetition and check meaning by asking children to point to a named home. Compare shape, size or location using familiar language.\nIn small groups, children say which homes they can see locally and which they prefer. Show local home pictures if available and ask for a simple reason for each preference."],
 ['Listen & number',6,'activity',"PB100: identify all six home pictures before listening. Explain that children will number the homes in the order of the speakers’ choices.\nPlay 3.25 without stopping so children listen for the main choices. Let pairs compare their numbers.\nReplay uncertain sections and check answers together. Ask children to identify the word that helped them choose, then have a few say where they would like to live."],
 ['Read & compare',8,'activity',"PB101: look at David’s photograph and houseboat. Ask what children think he can do at home, then read the text to check their predictions.\nRead again to find the rooms, what the home has not got, and which activities are possible or impossible there.\nPairs compare David’s home with their own: “My house has got two bedrooms too.” Collect one similarity and one difference, modelling same/different if needed."],
 ['Write about home',7,'activity',"Show how the PB101 writing frame follows David’s description. Model the opening using your own or an imaginary home: name, type of home and who lives there.\nChildren complete their own descriptions, adding rooms, things they can/can’t do and a reason they like their home. Circulate and help with vocabulary or sentence structure.\nPartners read the completed descriptions. Fast finishers can read another description and add two sentences about their partner’s home."],
 ['Mission: activity list',6,'activity',"Retrieve paper for the mission activity list. Give an example of something possible at your home and something unsuitable because of the space available.\nChildren list activities they can and can’t do with a visiting friend. Stronger writers aim for three examples of each; others adapt familiar examples.\nPairs compare their lists and identify shared possibilities. Keep the lists for the final visit role-play. Use AB100–101 for extra home vocabulary or reading/writing practice."],
 ]),
 plan('5','pu1-u8-reading','Lesson 5 · The clock on the wall','TB/PB 102–103; AB 102–103',
 'Understand and retell a poem. Discuss safe play, consequences, apologies and comforting others.',
 'Poem/audio 3.26; soft ball; activity/place pictures; paper and colouring pencils.',
 'Support: pictures, mimes and model phrases. Extend: act out a new comforting situation.',[
 ['Warm-up',5,'activity',"Display activity pictures for football, board games, computer games, swimming and horse-riding, plus pictures of suitable places.\nShow an activity and ask children to point to a good place for it. Discuss why some games work indoors and others need an outdoor space.\nAsk children where they usually play at home. Introduce the poem as a story about children playing with a ball in a house."],
 ['Prepare key words',5,'activity',"Use a soft ball to demonstrate throw, catch, kick and bounce. Invite controlled actions and say “Be careful” while modelling how a ball could hit something.\nTeach hit using a gentle demonstration against your hand. Use pictures to establish mat and contrast a new ball with an old, ugly one.\nSay an action for children to mime, then let a child lead. Keep actual ball movements gentle and away from classroom objects."],
 ['Read & listen',12,'activity',"PB102–103: look at the pictures, identify Rob and Sue, and read the title. Children predict what will happen to the ball and clock.\nPlay 3.26 for the first part while children follow the poem. Pause to ask what the children can do with the ball and where they are playing.\nContinue with the second part. Check what the ball hits, where the clock falls and whether it is broken. Return to the prediction and discuss whether indoor ball play was a good choice."],
 ['Retell & feelings',7,'activity',"Retell the main events with mimes: playing, throwing, the ball hitting the clock, the clock falling, shock and relief. Children copy and help supply the next event.\nTeach or recall excited, happy, shocked, sad and angry using facial expressions. Complete the PB103 feelings choices in pairs.\nCheck each choice against the story: ask what happened to make the character feel that way. Finish with partners miming and guessing a feeling."],
 ['Comforting role-play',8,'activity',"Ask who hits the clock, what Rob says and how Sue responds. Explain that an apology shows care for someone else’s things, and reassurance can help an upset friend.\nModel a short apology-and-comfort exchange using “I’m sorry”, “Don’t worry” and “It’s OK”. Children practise in pairs and swap roles.\nChildren draw a situation such as a broken toy or lost crayons, add reassuring speech bubbles, and act it out. Invite a few pairs to show the class."],
 ['Wrap-up',3,'activity',"Divide the class into two groups: one thinks of games for the house, the other of games for the garden or park.\nChildren suggest or mime examples while a representative records them. Share a few choices and check that the place suits the game.\nChoose AB102 word work or AB103 reading questions for follow-up. End with children naming one way to comfort someone who is upset."],
 ]),
 plan('listening','pu1-u8-reading','Follow-up · Listening and positions','TB/PB 104; AB 104; AB notes TB131',
 'Identify objects by position and follow listening-and-colouring instructions.',
 'PB104 and AB104 pictures; audio 3.27–3.28 and 4.49; colouring pencils.',
 'Support: practise pointing before colouring. Extend: children give their own position clues.',[
 ['Position hunt',5,'game',"Before the lesson, hide room and furniture cards around the classroom in places you can describe clearly.\nCall pairs to the front and give a clue using a position word, such as a card being between the bookcase and door. They find and bring back the named card.\nAsk the class to confirm the object and position. Continue with different pairs, then recall behind, between and in front of before opening the picture task."],
 ['Picture vocabulary',6,'activity',"PB104: teach pineapple using the picture, and ask whether children like it. Count the pineapples in the main picture together: there are five.\nRead the word box and ask children to find each object. Establish milk from the artwork and revisit any unfamiliar food or furniture words.\nChildren label or point to the objects. In small groups, they try describing where the pineapples are before listening to the recorded clues."],
 ['Listen & point',8,'activity',"Play 3.27 and have children point to the pineapple described each time. Pause where necessary so everyone can locate the object.\nCheck with a complete position phrase rather than “this one”. If children disagree, replay the clue and compare the two possible locations.\nPairs then take turns describing a pineapple and pointing to their partner’s choice. Encourage them to use the same position language from the listening."],
 ['Listen & colour',12,'activity',"Play the example from 3.28 first. Children point to the pineapple in front of the boy and colour it yellow. Confirm that they understand the task before continuing.\nCheck that everyone has purple, pink and blue available. Play the remaining dialogue for children to colour the pineapples described.\nReplay for checking: the mother’s pineapple is purple, the one between milk and phone is pink, and the one on the bookcase is blue. Discuss the location words that distinguish them."],
 ['Independent practice',6,'activity',"Move to AB104 and establish that children will now identify and colour cars. Let them inspect the picture before playing audio 4.49.\nPlay the example, check understanding, then continue with the remaining instructions. Children listen for both the colour and the car’s location.\nReplay to check: car in the bath—blue; between duck and ball—pink; behind Dad—purple; by the toy elephant on the chair—green; big-windowed car on the rug—yellow."],
 ['Wrap-up',3,'activity',"Children work in pairs with the picture. One gives a location clue; the other points and repeats or completes the description.\nIf the clue could identify more than one object, help the speaker add a distinguishing detail. Swap roles.\nAsk what helped them choose correctly: the object name, position and colour all matter. Revisit one difficult position clue before finishing."],
 ]),
 plan('mission','pu1-u8-reading','Follow-up · Invite a friend: mission and review','TB/PB 105; AB 94, 105; AB notes TB131',
 'Welcome a visitor, describe rooms, offer refreshments and suggest activities.',
 'Children’s activity lists; room/furniture cards; AB105 board; dice and counters.',
 'Support: display phrase prompts. Extend: visitors ask extra questions or request food/drink.',[
 ['Recall',5,'activity',"Pairs talk about friends visiting their homes: what they eat, where they play and which games they enjoy together.\nReturn the activity lists from PB101. Ask children to choose suitable activities for a visitor and recall why some activities are not possible at home.\nTell them they will act as both host and visitor. Briefly recall the earlier mission stages: choosing a time, tidying and preparing activities."],
 ['Model a visit',7,'activity',"Choose a confident child to be your visitor. They mime ringing the bell; welcome them and show two or three imaginary rooms using room cards or gestures.\nModel a host’s description and a visitor’s response, such as naming the living room and commenting on something they like.\nOffer a simple food or drink choice, then suggest a game. Mime beginning the activity so children see the complete sequence rather than practising isolated sentences."],
 ['Prepare in pairs',6,'activity',"Put children in pairs to prepare their visit. They decide which rooms to show, what food/drink to offer and which activities from their lists to suggest.\nDisplay short prompts: “This is…”, “Would you like…?”, “Yes, please”, “We can…” and “Let’s…”. Model any exchange the group finds difficult.\nPairs rehearse once. Circulate to help children respond to each other, rather than simply reciting their own lines."],
 ['Mission in action',12,'activity',"PB105: divide children into hosts and visitors and assign partners. Hosts welcome their visitors, show the home, offer refreshments and suggest something to do together.\nVisitors respond, ask questions and accept or discuss the suggested activity. Encourage gestures and use the room pictures as prompts.\nSwap roles so every child hosts a visit. For stronger pairs, add questions about a room’s location, an object in the house or a food/drink request."],
 ['Furniture board game',7,'game',"Use the AB105 board in groups of four with one die and different-coloured counters. Each player begins on a different bedroom square and writes a shopping list of furniture to collect.\nPlayers take turns rolling and moving clockwise. When someone lands on an item, the next player asks what they have got; the player answers with the item and ticks it on the list.\nContinue until a player has collected every listed item and returned to their bedroom square. That player wins."],
 ['Wrap-up',3,'activity',"Return to the mission and ask children to recall the steps involved in welcoming a friend. Invite one example of language they used successfully.\nUse AB94 for the final mission reflection and can-do statements. Children identify what feels secure and what they would still like to practise.\nAsk them to look back through the unit and add at least five new words to their word stack. Mark the mission complete and celebrate the finished visit."],
 ]),
];
export function isOfficialPlan(plan:PlannerPlan):plan is OfficialPlannerPlan{
 return officialLessonPlans.some(p=>p.id===plan.id);
}
export function copyPlannerPlan(source:PlannerPlan,groupId:string):PlannerPlan{
 // Explicit fields prevent a copy retaining the Official label or source identity.
 return {kind:'plan',id:crypto.randomUUID(),groupId,lessonId:source.lessonId,book:source.book,unit:source.unit,title:source.title,date:'',duration:source.duration,status:'draft',objectives:source.objectives,
 comments:isOfficialPlan(source)?`Based on ${source.source.book}, ${source.source.pages}. ${source.source.timings==='source'?'Timings follow the source.':'Timings are suggested.'}\nMaterials: ${source.source.materials}\n${source.source.support}`:source.comments,
 blocks:source.blocks.map(b=>({...b,id:crypto.randomUUID()})),revision:0,updatedAt:0};
}
