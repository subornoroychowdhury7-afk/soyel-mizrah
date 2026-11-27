import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const COUPLE_PROFILE = {
  boyfriendName: 'Sk Soyel Aftab',
  girlfriendName: 'Mizrah',
  girlfriendDob: '2008-08-31',
  anniversaryDate: '2024-10-28',
  song: {
    title: 'Be Intehaan',
    artist: 'Atif Aslam & Sunidhi Chauhan',
    movie: 'Race 2',
  },
};

export const PICKUP_LINES = [
  {
    id: 'stairs-fall',
    category: 'School Stairs',
    line: 'Did it hurt when you almost fell down the school stairs—or were you just practicing falling for me?',
  },
  {
    id: 'principal-case',
    category: 'Principal Tease',
    line: 'You complained about me to the principal once, so is it fair if I report you to my heart for stealing all my attention?',
  },
  {
    id: 'duke-toy',
    category: 'KTM Duke',
    line: 'I gave you a toy bike instead of my Duke because you already drive me crazy enough without a sports engine.',
  },
  {
    id: 'oct-28',
    category: 'Anniversary',
    line: 'I’m not great with calendars, yet October 28, 2024 is the easiest date I will ever remember.',
  },
  {
    id: 'aug-31',
    category: 'Birthday',
    line: 'August 31st shouldn’t just be your birthday—it should be a national holiday for how cute you are.',
  },
  {
    id: 'be-intehaan',
    category: 'Be Intehaan',
    line: 'Atif Aslam sang "Be Intehaan," and honestly, he must have seen the way I look at you.',
  },
  {
    id: 'watch-hand',
    category: 'Holding Hands',
    line: 'Forget checking the time on my watch—every second with your hand on mine is already timeless.',
  },
  {
    id: 'scold-love',
    category: 'Cute Anger',
    line: 'Keep scolding me about that stairs incident forever, because you look dangerously adorable when you’re pretending to be mad.',
  },
];

function nowIso() {
  return new Date().toISOString();
}

function makeId() {
  return crypto.randomBytes(12).toString('hex');
}

function createInitialData() {
  const ts = nowIso();
  return {
    memories: [
      {
        _id: makeId(),
        title: 'The School Stairs & The Principal’s Office',
        subtitle: 'Where a near-fall turned into our loudest inside story',
        dateLabel: 'First Meet • School Days',
        category: 'first-meet',
        story:
          'The very first day we met, Mizrah nearly slipped on the school stairs—and instead of rushing down to help, I was upstairs laughing away with my friends. She did not let that slide for a single second. Right after catching her balance, she marched straight to the principal’s office and complained about me! What started as a dramatic school-staircase moment turned into the beginning of us. Even three years later, she still scolds me about it whenever she gets the chance—and honestly, I secretly love every second of it.',
        teaseLine:
          'Are you still mad about those stairs, or did you only trip because you were already falling for me?',
        photoUrl: '/photos/turf-smile.jpg',
        likes: 28,
        order: 1,
        isFeatured: true,
        reactions: [
          {
            _id: makeId(),
            author: 'Sk Soyel Aftab',
            text: 'Still waiting for the principal to forgive me, even though you clearly already did.',
            createdAt: ts,
          },
        ],
        createdAt: ts,
      },
      {
        _id: makeId(),
        title: 'The KTM Duke Promise & The Toy Bike Surprise',
        subtitle: 'One determined rider, one sports bike, and one tiny twist',
        dateLabel: 'One Year Later • The Bike Prank',
        category: 'prank',
        story:
          'About a year later, Mizrah set her heart on riding my sports bike—my KTM Duke. The catch was that she did not actually know how to ride a geared motorcycle, yet her excitement to get behind the handlebars was completely unstoppable. After listening to her beg with that determined smile, I finally promised I would hand over my bike the next time we met. When she arrived all hyped up for her big ride, I reached out and handed her a miniature toy bike instead. The look on her face—half betrayed, half trying not to burst out laughing—is a moment I will treasure forever.',
        teaseLine:
          'You asked for the Duke and got a toy bike—because the only thing you should really be riding into is my heart.',
        photoUrl: '/photos/mirror-selfie.jpg',
        likes: 31,
        order: 2,
        isFeatured: true,
        reactions: [
          {
            _id: makeId(),
            author: 'Sk Soyel Aftab',
            text: 'One day you will ride the real Duke too—right behind me with your arms locked around my waist.',
            createdAt: ts,
          },
        ],
        createdAt: ts,
      },
      {
        _id: makeId(),
        title: '28th October 2024 — Our Official Forever',
        subtitle: 'The day "you and me" officially became "us"',
        dateLabel: 'October 28, 2024 • Anniversary',
        category: 'anniversary',
        story:
          'From teasing each other in school corridors to counting every second together, October 28, 2024 became the date etched into our calendars forever. Every hand hold, every quiet walk, and every time your fingers rest over my watch reminds me how effortless life feels with you beside me. You are not just my favorite person—you are my calmest place.',
        teaseLine:
          'My watch tells the time, Mizrah, but ever since October 28, every hour belongs to you.',
        photoUrl: '/photos/watch-hand.jpg',
        likes: 42,
        order: 3,
        isFeatured: true,
        reactions: [],
        createdAt: ts,
      },
      {
        _id: makeId(),
        title: '31st August 2008 — The Day My Favorite Person Arrived',
        subtitle: 'Celebrating Mizrah, my bright light in yellow & mehndi',
        dateLabel: 'August 31, 2008 • Mizrah’s Birthday',
        category: 'birthday',
        story:
          'Every August 31st is proof that the universe knew what it was doing when it made you. Whether you are dressed up with mehndi and silver bangles or pulling me into an unexpected mirror selfie, you bring warmth and laughter into every room. Happy Birthday in advance, in retrospect, and every single day in between.',
        teaseLine:
          'Was the sun jealous on August 31st, 2008, because someone brighter finally showed up?',
        photoUrl: '/photos/mehndi-hands.jpg',
        likes: 39,
        order: 4,
        isFeatured: false,
        reactions: [],
        createdAt: ts,
      },
      {
        _id: makeId(),
        title: 'Side by Side, Always',
        subtitle: 'Golden moments when words aren’t even needed',
        dateLabel: 'Everyday Magic',
        category: 'moment',
        story:
          'Sometimes the best memories are the quiet ones—leaning against each other, laughing over old jokes, and humming "Be Intehaan" while time slows down. Three years of teasing, scolding, and growing closer, and I still look at you the exact same way.',
        teaseLine:
          'No filter, no fancy script—just you, me, and a lifetime of reasons to smile.',
        photoUrl: '/photos/turf-close.jpg',
        likes: 24,
        order: 5,
        isFeatured: false,
        reactions: [],
        createdAt: ts,
      },
    ],
    notes: [
      {
        _id: makeId(),
        author: 'Sk Soyel Aftab',
        recipient: 'Mizrah',
        message:
          'From getting reported to the principal on day one to celebrating our anniversary on October 28, 2024—thank you for choosing me, scolding me, and loving me endlessly.',
        pickupLine: 'Are you a principal’s complaint? Because I still haven’t gotten over you.',
        mood: 'romantic',
        isPinned: true,
        createdAt: ts,
      },
      {
        _id: makeId(),
        author: 'Sk Soyel Aftab',
        recipient: 'Mizrah',
        message:
          'Promise: next time you ask for the KTM Duke, I will bring the real keys... right after I tease you one more time with the toy bike.',
        pickupLine: 'Even without a license, you somehow steered straight into my heart.',
        mood: 'teasing',
        isPinned: false,
        createdAt: ts,
      },
    ],
    progress: {
      profileKey: 'soyel-mizrah',
      quizHighScore: 0,
      quizAttempts: [],
      solvedPuzzles: [],
      bestSlidingMoves: null,
      favoritePickupLines: [],
      secretLetterUnlocked: false,
    },
    audioConfig: {
      configKey: 'primary-soundtrack',
      trackTitle: 'Be Intehaan',
      artist: 'Atif Aslam & Sunidhi Chauhan',
      movie: 'Race 2',
      customAudioUrl: '',
      youtubeUrl: 'https://www.youtube.com/watch?v=72kpFGVJyH8',
      preferMode: 'auto',
    },
  };
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

let state = null;

function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.warn('[Store] Unable to persist to disk, continuing in memory:', err.message);
  }
}

export function initStore({ reset = false } = {}) {
  if (!reset && fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      state = JSON.parse(raw);
      if (!state.audioConfig?.youtubeUrl) {
        state.audioConfig = {
          ...createInitialData().audioConfig,
          ...state.audioConfig,
          youtubeUrl: 'https://www.youtube.com/watch?v=72kpFGVJyH8',
        };
        persist();
      }
      return state;
    } catch {
      // fall through to re-seed
    }
  }
  state = createInitialData();
  persist();
  return state;
}

export function getStore() {
  if (!state) {
    initStore();
  }
  return state;
}

export function saveStore() {
  persist();
}

export { makeId, nowIso };
