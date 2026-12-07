# ACT3 Unit 8 · Story

The Cookie Man: ten picture vocabulary cards and thirteen illustrated reading pages.

- Words: cookie man, woman, man, pig, cow, horse, fox, river, back, nose. Chinese meanings and short example sentences are included.
- Reading: one short sentence per story picture, plus the three-line running refrain on page 2. Each sentence and page has a bundled recording, and the full simplified story is available as continuous audio.
- Video: the complete teacher-supplied **The Gingerbread Man · Fairy Tales · Gigglebox** clip (approximately 4 minutes 29 seconds), compressed to H.264/AAC MP4 for mobile playback. The publisher's original audio remains in the video.
- Pictures: the thirteen story illustrations come from the teacher-supplied `cookie-man-flashcards-A4-large.pdf`. Other vocabulary crops use the supplied materials. The back, fox and pig flashcards use newly generated illustrations.
- Narration: synthetic English narration (Jenny, at a slower speaking rate), matching the simplified PDF sentences; it is separate from the video's original narration.

Find the lesson in ACT3 → Unit 8 → Story, or open `?unit=act3-u8-story` on the GitHub Pages app.

`npm run build:pages` verifies and reconstructs the video from `lesson-media/act3-u8-story/manifest.json`. The normal MP4 is an ignored build output; browsers play it without special chunk handling. This follows the existing lesson-media build convention.

The lesson also enters the shared classroom catalog. To assign it through the hosted homework API, deploy the updated classroom Edge Function using the established Supabase deployment process. No database migration, student-data changes, or new secrets are needed.

## Updated vocabulary illustrations

Generated with the built-in image tool. Assets: `back-v2.webp`, `fox-v2.webp`, `pig-v2.webp`.

Prompt set: matching square, child-friendly 2D storybook cartoons on a plain light background, a large centered subject, no text or labels.
- **back:** a complete orange fox in side view; a red arrow points precisely to the highlighted upper back between shoulders and hips, with no rider.
- **fox:** a complete friendly orange fox with pointed ears, white chest and white-tipped bushy tail, standing on four legs.
- **pig:** a complete friendly pink pig with a round snout, floppy ears, hooves and a clearly visible curled tail.
