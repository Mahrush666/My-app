import type {PlannerResource} from './lesson-planner';

// Snapshot of the teacher's Notion "Games" / "ESL games" database (22 entries).
// Keep the original tag text and source links, including entries without instructions.
export type NotionGame={id:string;title:string;age:string[];aim:string[];gameType:string;players:string;description:string;url:string};
export const notionGames:NotionGame[]=[
  {
    "id": "notion-game-272ddb85948f801b9e0bf147e87ec271",
    "title": "Slap the word - wake up the monster!",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Have fun",
      "Drill words"
    ],
    "gameType": "Active",
    "players": "One-by-one",
    "description": "Write words or put FC on the board, then take a lion (monster) puppet and pretend that it sleeps. Say the word that kids need to come, find and slap. Once they slap the lion wakes up and chases the kid to his seat",
    "url": "https://app.notion.com/p/272ddb85948f801b9e0bf147e87ec271"
  },
  {
    "id": "notion-game-272ddb85948f8018864afa8c1be0756f",
    "title": "Pass the ball with cups",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "QnA",
      "Drill sentences"
    ],
    "gameType": "Active",
    "players": "Whole class",
    "description": "kids stand in a line and one kid asks another one a question and while the kid answers they pass a ball from one cup to another cup, then the kid number 2 does the same with the kid number 3 and so on",
    "url": "https://app.notion.com/p/272ddb85948f8018864afa8c1be0756f"
  },
  {
    "id": "notion-game-26eddb85948f8094bf6bf57fa302c1c5",
    "title": "Walk around the board",
    "age": [
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "Whole class",
    "description": "Make a small man with your fingers and let kids guide you how to go to a specific word written on a WB",
    "url": "https://app.notion.com/p/26eddb85948f8094bf6bf57fa302c1c5"
  },
  {
    "id": "notion-game-217ddb85948f8044a20bf474f0a02f82",
    "title": "Seat swap",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences"
    ],
    "gameType": "Active",
    "players": "Whole class",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f8044a20bf474f0a02f82"
  },
  {
    "id": "notion-game-217ddb85948f8068bad8f08ac359b66b",
    "title": "Catch fish!",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Reinforce kids to do complex tasks and reward them with a competitive game"
    ],
    "gameType": "Active",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f8068bad8f08ac359b66b"
  },
  {
    "id": "notion-game-217ddb85948f80628b63dfe34a936934",
    "title": "Basketball",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill sentences"
    ],
    "gameType": "Active",
    "players": "<2",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80628b63dfe34a936934"
  },
  {
    "id": "notion-game-217ddb85948f8055a9e2e31b972fcba5",
    "title": "Sock game",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)"
    ],
    "aim": [
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "One-by-one",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f8055a9e2e31b972fcba5"
  },
  {
    "id": "notion-game-217ddb85948f8054aecce3f98f0760ce",
    "title": "Danger zone",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "Whole class",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f8054aecce3f98f0760ce"
  },
  {
    "id": "notion-game-217ddb85948f80e0bad4d5fba679edfd",
    "title": "Land mine",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences"
    ],
    "gameType": "Sitting",
    "players": "One-by-one",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80e0bad4d5fba679edfd"
  },
  {
    "id": "notion-game-217ddb85948f803aaabed504d9d567b6",
    "title": "Sticky balls",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words"
    ],
    "gameType": "Active",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f803aaabed504d9d567b6"
  },
  {
    "id": "notion-game-217ddb85948f80c9805fd916a854371b",
    "title": "Sticky balls around classroom",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words"
    ],
    "gameType": "Active",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80c9805fd916a854371b"
  },
  {
    "id": "notion-game-217ddb85948f802fbc59ec029e760fc9",
    "title": "Jump rope!",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Reinforce kids to do complex tasks and reward them with a competitive game",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "Whole class",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f802fbc59ec029e760fc9"
  },
  {
    "id": "notion-game-217ddb85948f804e871ed2232228cc4b",
    "title": "Boardgames",
    "age": [
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill sentences"
    ],
    "gameType": "Sitting",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f804e871ed2232228cc4b"
  },
  {
    "id": "notion-game-217ddb85948f80a59f70faf080823be9",
    "title": "Jenga!",
    "age": [
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80a59f70faf080823be9"
  },
  {
    "id": "notion-game-217ddb85948f80368416f0f10feb82d2",
    "title": "Passing down / Bomb game",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "Whole class",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80368416f0f10feb82d2"
  },
  {
    "id": "notion-game-217ddb85948f80fd83f4c6783346b4d6",
    "title": "Music chair",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "Whole class",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80fd83f4c6783346b4d6"
  },
  {
    "id": "notion-game-217ddb85948f80608989f466f6138c1b",
    "title": "Monster game",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80608989f466f6138c1b"
  },
  {
    "id": "notion-game-217ddb85948f808985d2e2cdda1651eb",
    "title": "Jumping game",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)"
    ],
    "aim": [
      "Drill words",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "<2",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f808985d2e2cdda1651eb"
  },
  {
    "id": "notion-game-217ddb85948f8060bb45f773aef3dae6",
    "title": "Cabbage game",
    "age": [
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "2>",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f8060bb45f773aef3dae6"
  },
  {
    "id": "notion-game-217ddb85948f80b8a037f9f04e6961dc",
    "title": "Cups game",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words"
    ],
    "gameType": "Active",
    "players": "<2",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80b8a037f9f04e6961dc"
  },
  {
    "id": "notion-game-217ddb85948f80ba95d5e6211e79e1ac",
    "title": "Spin the wheel",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Reinforce kids to do complex tasks and reward them with a competitive game",
      "Have fun"
    ],
    "gameType": "Active",
    "players": "One-by-one",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f80ba95d5e6211e79e1ac"
  },
  {
    "id": "notion-game-217ddb85948f807eabdfc40e17422b0d",
    "title": "Magic bag",
    "age": [
      "ACT1 (3<)",
      "ACT2 (4+)",
      "ACT3 (5+)",
      "Play+"
    ],
    "aim": [
      "Drill words",
      "Drill sentences",
      "Have fun"
    ],
    "gameType": "Sitting",
    "players": "One-by-one",
    "description": "",
    "url": "https://app.notion.com/p/217ddb85948f807eabdfc40e17422b0d"
  }
];
export const notionGameById=new Map(notionGames.map(game=>[game.id,game]));
export const notionGameResources:PlannerResource[]=notionGames.map(game=>({kind:'resource',id:game.id,resourceKind:'game',title:game.title,skills:game.aim.join(', '),levels:game.age.join(', '),minutes:5,materials:'',instructions:game.description,url:game.url,revision:0,updatedAt:0}));
export const notionGameTags=(id:string)=>{const game=notionGameById.get(id);return game?[...game.age,...game.aim,...(game.gameType?[game.gameType]:[]),...(game.players?[game.players]:[])]:[]};

