import type {Lesson} from './lessons';
import recordings from '../lib/act3-u8-story-recordings.json';

// Story pictures and short sentences adapted from the teacher-supplied Cookie Man cards.
export const act3Unit8Story:Lesson={
  "id": "act3-u8-story",
  "book": "ACT3",
  "title": "Unit 8 · Story",
  "unit": {
    "id": "act3-u8",
    "number": 8,
    "title": "Unit 8 · Going to the restaurant"
  },
  "lessonTitle": "Story",
  "defaultAge": "6–12",
  "defaultActivities": [
    "look-listen",
    "word-choice",
    "picture-listen",
    "video",
    "reading"
  ],
  "allowedActivities": [
    "look-listen",
    "cards",
    "sound-picture",
    "picture-listen",
    "word-choice",
    "word-sound",
    "sound-word",
    "video",
    "reading"
  ],
  "words": [
    {
      "id": "act3-u8-story-cookie-man",
      "en": "cookie man",
      "zh": "饼干人",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/cookie-man.webp",
      "sentence": "I’m the cookie man!",
      "recording": "lessons/act3-u8-story/audio-01.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-28.mp3"
    },
    {
      "id": "act3-u8-story-woman",
      "en": "woman",
      "zh": "女人",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/woman.webp",
      "sentence": "The woman makes a cookie man.",
      "recording": "lessons/act3-u8-story/audio-02.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-13.mp3"
    },
    {
      "id": "act3-u8-story-man",
      "en": "man",
      "zh": "男人",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/man.webp",
      "sentence": "The woman and the man run after him.",
      "recording": "lessons/act3-u8-story/audio-03.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-15.mp3"
    },
    {
      "id": "act3-u8-story-pig",
      "en": "pig",
      "zh": "猪",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/pig-v2.webp",
      "sentence": "The pig sees the cookie man.",
      "recording": "lessons/act3-u8-story/audio-04.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-16.mp3"
    },
    {
      "id": "act3-u8-story-cow",
      "en": "cow",
      "zh": "奶牛",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/cow.webp",
      "sentence": "The cow sees the cookie man.",
      "recording": "lessons/act3-u8-story/audio-05.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-17.mp3"
    },
    {
      "id": "act3-u8-story-horse",
      "en": "horse",
      "zh": "马",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/horse.webp",
      "sentence": "The horse sees the cookie man.",
      "recording": "lessons/act3-u8-story/audio-06.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-18.mp3"
    },
    {
      "id": "act3-u8-story-fox",
      "en": "fox",
      "zh": "狐狸",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/fox-v2.webp",
      "sentence": "The cookie man meets a fox.",
      "recording": "lessons/act3-u8-story/audio-07.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-22.mp3"
    },
    {
      "id": "act3-u8-story-river",
      "en": "river",
      "zh": "河流",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/river.webp",
      "sentence": "The cookie man comes to a river.",
      "recording": "lessons/act3-u8-story/audio-08.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-21.mp3"
    },
    {
      "id": "act3-u8-story-back",
      "en": "back",
      "zh": "背部",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/back-v2.webp",
      "sentence": "The cookie man rides on the fox’s back.",
      "recording": "lessons/act3-u8-story/audio-11.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-23.mp3"
    },
    {
      "id": "act3-u8-story-nose",
      "en": "nose",
      "zh": "鼻子",
      "icon": "",
      "category": "The Cookie Man",
      "picture": "lessons/act3-u8-story/nose.webp",
      "sentence": "The cookie man sits on the fox’s nose.",
      "recording": "lessons/act3-u8-story/audio-12.mp3",
      "sentenceRecording": "lessons/act3-u8-story/audio-24.mp3"
    }
  ],
  "videos": [
    {
      "title": "The Gingerbread Man · Gigglebox",
      "kind": "story",
      "src": "lessons/act3-u8-story/gingerbread-man.mp4",
      "poster": "lessons/act3-u8-story/scene-01.webp"
    }
  ],
  "readings": [],
  "readingStory": {
    "title": "The Cookie Man",
    "recordings": recordings,
    "audio": "lessons/act3-u8-story/story-narration.mp3",
    "audioLabel": "Listen to the simplified story 听简化版故事",
    "scenes": [
      {
        "id": "act3-u8-story-page-1",
        "label": "The woman makes a cookie man.",
        "image": "lessons/act3-u8-story/scene-01.webp",
        "audio": "lessons/act3-u8-story/audio-13.mp3",
        "full": [
          "The woman makes a cookie man."
        ],
        "easy": [
          "The woman makes a cookie man."
        ]
      },
      {
        "id": "act3-u8-story-page-2",
        "label": "The cookie man runs away.",
        "image": "lessons/act3-u8-story/scene-02.webp",
        "audio": "lessons/act3-u8-story/audio-14.mp3",
        "full": [
          "The cookie man runs away.",
          "Run, run, run as fast as you can!",
          "You can’t catch me!",
          "I’m the cookie man!"
        ],
        "easy": [
          "The cookie man runs away.",
          "Run, run, run as fast as you can!",
          "You can’t catch me!",
          "I’m the cookie man!"
        ]
      },
      {
        "id": "act3-u8-story-page-3",
        "label": "The woman and the man run after him.",
        "image": "lessons/act3-u8-story/scene-03.webp",
        "audio": "lessons/act3-u8-story/audio-15.mp3",
        "full": [
          "The woman and the man run after him."
        ],
        "easy": [
          "The woman and the man run after him."
        ]
      },
      {
        "id": "act3-u8-story-page-4",
        "label": "The pig sees the cookie man.",
        "image": "lessons/act3-u8-story/scene-04.webp",
        "audio": "lessons/act3-u8-story/audio-16.mp3",
        "full": [
          "The pig sees the cookie man."
        ],
        "easy": [
          "The pig sees the cookie man."
        ]
      },
      {
        "id": "act3-u8-story-page-5",
        "label": "The cow sees the cookie man.",
        "image": "lessons/act3-u8-story/scene-05.webp",
        "audio": "lessons/act3-u8-story/audio-17.mp3",
        "full": [
          "The cow sees the cookie man."
        ],
        "easy": [
          "The cow sees the cookie man."
        ]
      },
      {
        "id": "act3-u8-story-page-6",
        "label": "The horse sees the cookie man.",
        "image": "lessons/act3-u8-story/scene-06.webp",
        "audio": "lessons/act3-u8-story/audio-18.mp3",
        "full": [
          "The horse sees the cookie man."
        ],
        "easy": [
          "The horse sees the cookie man."
        ]
      },
      {
        "id": "act3-u8-story-page-7",
        "label": "The horse is hungry.",
        "image": "lessons/act3-u8-story/scene-07.webp",
        "audio": "lessons/act3-u8-story/audio-19.mp3",
        "full": [
          "The horse is hungry."
        ],
        "easy": [
          "The horse is hungry."
        ]
      },
      {
        "id": "act3-u8-story-page-8",
        "label": "The horse runs after the cookie man.",
        "image": "lessons/act3-u8-story/scene-08.webp",
        "audio": "lessons/act3-u8-story/audio-20.mp3",
        "full": [
          "The horse runs after the cookie man."
        ],
        "easy": [
          "The horse runs after the cookie man."
        ]
      },
      {
        "id": "act3-u8-story-page-9",
        "label": "The cookie man comes to a river.",
        "image": "lessons/act3-u8-story/scene-09.webp",
        "audio": "lessons/act3-u8-story/audio-21.mp3",
        "full": [
          "The cookie man comes to a river."
        ],
        "easy": [
          "The cookie man comes to a river."
        ]
      },
      {
        "id": "act3-u8-story-page-10",
        "label": "The cookie man meets a fox.",
        "image": "lessons/act3-u8-story/scene-10.webp",
        "audio": "lessons/act3-u8-story/audio-22.mp3",
        "full": [
          "The cookie man meets a fox."
        ],
        "easy": [
          "The cookie man meets a fox."
        ]
      },
      {
        "id": "act3-u8-story-page-11",
        "label": "The cookie man rides on the fox’s back.",
        "image": "lessons/act3-u8-story/scene-11.webp",
        "audio": "lessons/act3-u8-story/audio-23.mp3",
        "full": [
          "The cookie man rides on the fox’s back."
        ],
        "easy": [
          "The cookie man rides on the fox’s back."
        ]
      },
      {
        "id": "act3-u8-story-page-12",
        "label": "The cookie man sits on the fox’s nose.",
        "image": "lessons/act3-u8-story/scene-12.webp",
        "audio": "lessons/act3-u8-story/audio-24.mp3",
        "full": [
          "The cookie man sits on the fox’s nose."
        ],
        "easy": [
          "The cookie man sits on the fox’s nose."
        ]
      },
      {
        "id": "act3-u8-story-page-13",
        "label": "The fox eats the cookie man.",
        "image": "lessons/act3-u8-story/scene-13.webp",
        "audio": "lessons/act3-u8-story/audio-25.mp3",
        "full": [
          "The fox eats the cookie man."
        ],
        "easy": [
          "The fox eats the cookie man."
        ]
      }
    ],
    "questions": [],
    "orders": []
  }
};
