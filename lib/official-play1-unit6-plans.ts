import type {PlannerBlock} from './lesson-planner';
import type {OfficialPlannerPlan} from './official-lesson-plans';
type Stage=[string,number,PlannerBlock['kind'],string];
function plan(session:number,title:string,pages:string,manual:string,objectives:string,materials:string,support:string,stages:Stage[]):OfficialPlannerPlan{
 const id='official-play1-u6-'+session;
 return {kind:'plan',id,groupId:'',book:'Play 1',unit:6,lessonId:'extra-official-play1-u6-lesson'+session,title:`Session 6.${session} · ${title}`,date:'',duration:stages.reduce((n,s)=>n+s[1],0),status:'ready',objectives,comments:'',revision:0,updatedAt:0,
 source:{book:'Play 1 · Official Topic 6 lesson plans',pages:`PDF ${pages}; Manual ${manual}`,materials,support,timings:'source'},
 blocks:stages.map(([stage,minutes,kind,instructions],i)=>({id:id+'-'+i,stage,minutes,kind,instructions,title:'',resourceId:'',comments:'',url:''}))};
}
export const officialPlay1Unit6Plans:OfficialPlannerPlan[]=[
 plan(1,'What do you see?','1–3','64',
 'Name plane, car, bus, bike, train and taxi. Ask “What do you see?” and answer “I see a…” with familiar colours and, where possible, size words.',
 'Vehicle toys or picture cards; pretend bus-window frames; coloured vehicle pictures; drawing paper and pencils; audio 6.01.',
 'Model the full question and answer before partner work. The source allows 10–15 minutes each for Stages 1 and 2; the displayed 40-minute plan uses 10 minutes each and may extend to 50. Use the session heading’s Manual page 64; a stray page 52 reference appears in the body.',[
 ['Warm-up · Look at the street',5,'activity',`Welcome children, review the classroom routine and settle belongings. If the classroom has a street view, look out together and spot familiar colours: red, yellow, blue, green, orange and purple.
Prompt a short response such as “That’s blue.” Introduce the idea that today they will name the vehicles they can see.`],
 ['Stage 1 · Vehicles through the window',10,'activity',`Open Manual page 64 and explore the pictures. Play audio 6.01 while children follow the comic with a finger, then listen again and point to the vehicle words.
Use a pretend window to reveal one vehicle at a time. Ask “What do you see?” and model “I see a yellow taxi.” Add a gesture or expression for each vehicle and elicit a colour or size word when children are ready.`],
 ['Stage 2 · Bus and taxi journeys',10,'game',`Place the windows and vehicle pictures around the room. Be the bus driver and lead children in pairs to a window. Ask a named child “What do you see?”; the class repeats the question and the child opens the window to answer.
After one round, work in driver/passenger pairs as taxis. The driver asks and the passenger reveals a picture and answers; swap roles. Finish with Activity 2, asking a friend about Chuck’s painting.`],
 ['Showtime · Ask, draw and share',10,'activity',`Partners ask “What do you see?” and draw the vehicle described by the other child. Encourage an answer with both a colour and a vehicle word.
Change partners. Children show their drawings and ask and answer again, adding a size word or another detail where they can. Listen for a clear question and a complete “I see…” response.`],
 ['Wrap-up & homework',5,'activity',`Quickly review the six vehicle words and correct a few useful phrases from the activities. Explain the homework, tidy, pack bags and finish the goodbye routine.
Homework: repeat along with the review video; practise “What do you see? I see a yellow taxi” with a parent; complete Notebook page 51.`],
 ]),
 plan(2,'How do you go there?','4–5','65',
 'Name boat, scooter and skateboard, and recognise airport, supermarket and zoo. Ask “How do you go to the…?” and answer “I go to the… by…”.',
 'Place pictures for zoo, airport and supermarket; character puppets; vehicle cards or toys; bottle, pen or spinner; audio 6.02.',
 'Review the six vehicles from Session 6.1 and model the destination/by pattern with pictures. Use movement and facial expressions to explain the dialogue, including “I have an idea”.',[
 ['Warm-up · Vehicle charades',5,'game',`Welcome children, review the rules and check homework. Invite one child to ask “What do you see?” and mime a vehicle from the previous lesson.
Classmates answer “I see a…” with the vehicle name. Rotate the mime so several children recall bus, bike, train, plane, taxi and car.`],
 ['Stage 1 · Choose how to travel',10,'activity',`Explore Manual page 65 and introduce boat, scooter and skateboard. Play audio 6.02; children follow the comic and then the word pictures. Read the dialogue with movements and expressions for children to copy.
Show a destination and model “How do you go to the zoo? I go to the zoo by bus.” Arrange vehicle cards in a circle. Children take turns spinning; invite the class to answer using the vehicle selected by the spinner.`],
 ['Stage 2 · Ask classmates',10,'activity',`Use Activity 2 in pairs. Partners ask how they go to each destination and record the answers in the chart.
Children then write a sentence for each place in their notebooks, using the model “I go to the… by…”. Check that the destination and transport match what they intended to say; support children with the word cards.`],
 ['Showtime · Role-play the dialogue',10,'activity',`Put children in groups of three and assign the dialogue’s characters. Give them puppets and vehicle props to rehearse the story from the book.
Have each group perform, using the destination question and a full answer. Encourage children to listen and respond to their partners rather than only recite their own lines.`],
 ['Wrap-up & homework',5,'activity',`Collect the puppets and vehicles, revisit recurring errors and explain the home task. Tidy and finish the usual goodbye routine.
Homework: repeat along with the review video; practise “How do you go to the zoo? I go to the zoo by bus” with a parent; complete Notebook page 52.`],
 ]),
 plan(3,'Group show · A trip to the zoo','6–8','66–67',
 'Understand and act out the street story, suggest how to travel to the zoo, and use pink and white alongside familiar vehicle, colour and size words.',
 'Vehicle pictures in different colours; paper magnifying glasses; character puppets; cardboard stage; audio 6.03.',
 'Follow the actual book script for characters and dialogue. If the class is small, take a role yourself or let a child handle more than one puppet. Model pauses at commas and full stops.',[
 ['Warm-up · Vehicle I Spy',5,'game',`Hide coloured vehicle pictures around the classroom and give children paper magnifying glasses. Demonstrate one exchange: “What do you see? I see a green scooter.”
Pairs look for the vehicles for one minute, then return to their seats. Set clear boundaries for where they may search and recall one or two finds together.`],
 ['Stage 1 · Listen and act the story',10,'activity',`Explore Manual pages 66–67 with the magnifying glasses. Identify the characters, setting and vehicles, adding pink and white to the familiar colours.
Play audio 6.03 while children follow the lines. Demonstrate how to underline a sentence mentioning a vehicle, then let them find further examples. Read the lines again with actions and expression; children copy the wording and pauses.`],
 ['Stage 2 · Puppet rehearsal',10,'activity',`Assign characters and give each child a puppet. Rehearse the book script in order, using the vehicle pictures as cues.
Model difficult questions and responses, then repeat the exchange with less help. Make sure each child knows when to speak and which prop to use before moving to the stage.`],
 ['Showtime · Perform and adapt',10,'activity',`Set up the cardboard stage and vehicle pictures. Children perform the story using their puppets and the familiar “What do you see?” and “How do you go to the zoo?” exchanges.
For another round, use different place cards to change the destination, such as the supermarket. Keep the same language pattern and help children choose suitable replacement words.`],
 ['Wrap-up & homework',5,'activity',`Collect the props together and briefly review useful language from the performance. Explain the assignment and finish the usual routine.
Homework: repeat along with the review video; practise describing a coloured vehicle and asking how to travel to the zoo with a parent; complete Notebook pages 53–54.`],
 ]),
 plan(4,'Get Ready · My street poster','9–11','68',
 'Create a street picture with several vehicles, describe their colours and quantities in writing, and choose a way to travel to a destination. Prepare a short personal presentation.',
 'Drawing paper or Manual page 68; crayons, markers or coloured pencils; vehicle stickers, print-outs or magazine pictures; glue and scissors; audio 6.04.',
 'Use Liz’s presentation as a model: greeting/name, what can be seen, a destination and transport choice, then thanks/goodbye. Help children plan the vehicle list before drawing or writing.',[
 ['Warm-up · Street pictures',5,'activity',`Welcome children and review the rules with movement. Show vehicle cut-outs and street illustrations, asking what they can see.
Elicit familiar vehicle and colour words, then explain that they will make their own street picture and describe it to classmates.`],
 ['Stage 1 · Liz’s model presentation',10,'activity',`Open Manual page 68 and discuss Liz’s poster. Ask which vehicles she has drawn, their colours and how many there are.
Play audio 6.04. Children follow the speech, then take turns reading a line. Notice the order: introduce yourself, describe the picture, suggest a destination and say how to get there, then thank the audience.`],
 ['Stage 2 · Make a street poster',10,'activity',`Ask children to list the vehicles they want in their picture. They draw in the manual or on separate paper, or create a collage with the prepared pictures.
Circulate to help them name, count and colour the vehicles. Begin matching sentences such as “I see a green taxi” or “I see two red cars” to their own picture.`],
 ['Showtime · Describe my picture',10,'activity',`Help children finish simple sentences describing their posters. Add a destination and transport choice, following Liz’s model where appropriate.
Children show the pictures in pairs or small groups and give a short presentation. Partners listen for the colours, vehicle names and quantities; support children who need help using their written sentences.`],
 ['Wrap-up & homework',5,'activity',`Give feedback and encouragement, revisit a useful phrase and recall how the poster supports the unit show. Tidy and finish the goodbye routine.
Homework: repeat along with the review video; present the picture to a parent; complete Notebook page 55; describe the street near home in writing using this lesson’s words and patterns.`],
 ]),
 plan(5,'Sounds · u, f, b and blending','12–14','69',
 'Recognise u–umbrella, f–fox and b–bear; review g, o, l and earlier letter sounds. Blend familiar short-vowel words, with longer consonant-cluster words as an extension.',
 'Letter cards; picture/word cards; Go Fish sets with two copies of each selected word; audio 6.05.',
 'Use Manual page 69 from the session heading; the body’s page 57 appears to be a copied reference. Begin with regular short words such as hat, bat, rug, bus, dug, fit, big and fun. The source also lists longer words and bark; do not present every item as a simple CVC word.',[
 ['Warm-up · Missing sound',5,'game',`Welcome children, check homework and briefly rehearse the group show. Write three familiar letters on the board and say the sounds of only two.
Children identify and say the missing sound. Erase and try again with another small group of letters, including previously learned g, o and l. Increase the number only when the group is confident.`],
 ['Stage 1 · Introduce and blend',10,'activity',`Explore the sound pictures on Manual page 69. Play audio 6.05 for Activity 2 and complete the matching task. Write b, u and f and practise their sounds with bear, umbrella and fox.
Model saying each sound and blending it into a word. Start with a few regular words from the source list, such as bat, bus, rug and fun; return to familiar examples if children need more support.`],
 ['Stage 2 · Partner blending',10,'activity',`Use Exercise 3 in pairs. One child points to a word and says its sounds; the other blends and reads the word, then they swap roles.
Choose a manageable selection rather than rushing through every example. Confident readers can try longer source words such as flat, flag, lump or grub, listening for each consonant as well as the vowel.`],
 ['Showtime · Go Fish with words',10,'game',`Give each player five cards from a set containing pairs; place the rest face down as a draw pile. Players ask a classmate for a specific word card: “Do you have ‘bat’?”
The classmate gives a matching card or says “Go fish”, and the asker draws. Put completed pairs face up and read them aloud. Continue until the pairs are collected; the player with most pairs wins. Finish by sharing some of the words collected.`],
 ['Wrap-up & homework',5,'activity',`Collect the cards and correct a few unclear sounds or blends. Review u–umbrella, f–fox and b–bear, then tidy and finish.
Homework: repeat along with the review video; practise the three sounds and the assigned words; complete Notebook page 56. The source word list is: hat, bat, rug, best, bus, dug, if, flat, bent, flag, lump, grub, bill, held, fist, loft, drill, fit, bark, big, black, fun.`],
 ]),
 plan(6,'Topic consolidation · Street interviews','15–16','70',
 'Consolidate vehicle descriptions and travel questions, focusing on the unit language that remains difficult. Rehearse speaking with different partners before Showtime.',
 'Manual page 70; vehicle pictures; board and pen; a soft object for Hot Potato; paper for vehicle drawings.',
 'Choose review activities according to the group’s needs. Use the three tongue twisters printed in Activity 2 rather than inventing replacement lines. Prompt the complete question “How do you go to the…?”.',[
 ['Warm-up · Routine and recall',5,'activity',`Welcome children, review the rules with movement and check the assignment. Recall a few vehicles and descriptions from their street pictures.
Notice which words or sentence patterns need another model before the independent interviews.`],
 ['Stage 1 · Focused review',10,'activity',`Review the language children found difficult during previous sessions and home practice. Reuse a familiar window, picture-card or role-play activity to practise it.
Focus on clear “I see…” descriptions and “How do you go to the…? I go to the… by…” exchanges, changing the pictures so children respond to meaning rather than repeat a fixed answer.`],
 ['Stage 2 · Pair practice and Hot Potato',10,'game',`Open Manual page 70 and complete Exercise 1 in pairs, asking and answering “What do you see?”.
Write Activity 2’s sentences on the board. In a circle, children read one word each and pass the soft “hot potato” to the next speaker. Repeat with the three printed tongue twisters, returning to difficult words when needed.`],
 ['Showtime · Interview rotation',10,'activity',`Use Exercise 3: each child draws a vehicle, then interviews a partner. Ask “What do you see?” and follow with “How do you go to the zoo/airport/supermarket?”.
Rotate partners so children practise with several classmates. Encourage complete descriptions, a clear destination and the by-transport pattern. Finish by recalling the group-show roles and language.`],
 ['Wrap-up & homework',5,'activity',`Review preparations for the group show and identify one phrase to practise again at home. Tidy, pack bags and finish the usual routine.
Homework: review the unit and complete Notebook page 57. Rehearse the presentation and group-show language.`],
 ]),
 plan(7,'Showtime · My window and the group show','17–19','71',
 'Present a personal street picture through a pretend window, describe vehicles and explain a travel choice. Perform the unit’s group show with classmates.',
 'Children’s street posters and written speeches from Session 6.4; transportation toys or pictures; puppets; Mini Show listening worksheet.',
 'Keep the warm-up in the street/transport context; the source’s supermarket/food heading appears copied from another topic. Use the model’s complete “My name is…” phrase. The audience worksheet records each speaker, the vehicles mentioned and their destination.',[
 ['Warm-up · Prepare to present',5,'activity',`Welcome children, review the rules and check the home rehearsal. Display their street pictures as pretend windows and put the vehicle props ready.
Briefly recall the personal speech and group-show sequence so children know when they will speak and what they need.`],
 ['Mini-show · Model and present',20,'activity',`Show the listening worksheet: write the speaker’s name in the first column, colour the vehicles they mention and record the place or places they are going to. Demonstrate with your own short presentation.
Children present one by one using their street posters and written sentences. Follow the model: greeting/name, “What do you see? Look, I see…”, a destination and “I go… by…”, then thanks and goodbye. Classmates complete the listening task.`],
 ['Group show · Perform the story',10,'activity',`Assign the story roles and set out the puppets or vehicle pictures. Give a brief reminder of the opening and the order of speakers, then let the group perform.
Maintain an encouraging audience and help a child rejoin the dialogue if they lose their place. Invite a short, constructive response about what classmates did well.`],
 ['Wrap-up & home practice',5,'activity',`Celebrate the presentations and group performance. Briefly model corrections for a few common errors without repeating the whole show.
Tidy and finish the routine. Home practice: rehearse the performance, paying attention to pronunciation, intonation and pace; review the unit presentation.`],
 ]),
 plan(8,'Evaluation · Vehicles and travel','20–21','72',
 'Describe vehicles and their colours; ask and answer travel questions; read sounds and familiar words. Use the speaking, listening and written tasks to identify secure learning and next steps.',
 'Manual page 72; the matching Notebook evaluation pages; vehicle/place pictures; coloured pen or stickers for recording achievement.',
 'The displayed 40 minutes follows the source’s main stage totals. Its evaluation subtask timings add up to 20 minutes although the heading says 15. The source lists Notebook pages 38–39; check these against your edition before using them.',[
 ['Warm-up · Drama and key language',5,'activity',`Use a short drama warm-up with familiar vehicle actions. Quickly recall the unit questions and a few complete answers using the pictures.
Explain that children will show what they can say, read and understand about vehicles and travel.`],
 ['Evaluation · Conversation and sounds',15,'activity',`Demonstrate the tasks on Manual page 72 with the pictures and evaluation guide. Put children in pairs while you circulate and listen to both asking and answering.
Use Activity 1 to describe what a friend sees, Activity 2 to read the sounds, and Activity 3’s maze for “How do you go to the…?” exchanges. Include the guide’s listening and word-reading checks, keeping notes of strengths and specific difficulties.`],
 ['Notebook · Individual tasks',15,'activity',`Use the matching evaluation pages for an individual check. Children unscramble words and write under pictures, complete and match, and mark sentences with a tick or cross before rewriting incorrect ones.
Finish by matching pictures to letters with the same initial sound. Monitor independently completed work and record what each child can do. Verify the page reference in your edition: the source lists Notebook pages 38–39.`],
 ['Wrap-up & follow-up',5,'activity',`Encourage children and model corrections for selected mistakes. Complete the evaluation report after class, using both their conversation and written work.
Set extra exercises only for specific difficulties. The source assigns no homework when a child is secure; optional extension reading may be offered to children ready for more.`],
 ]),
];
