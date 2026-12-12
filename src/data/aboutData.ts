// Copy from the approved SRHP website text ("Page 2: About"). Edit here, no component changes needed.
import portrait from '../img/cropped-Director-2.png';
import ritaPhoto from '../img/team/rita-patel-placeholder.svg';
import shravanPhoto from '../img/team/shravan-tiwari.webp';

export const INTRO =
  'Operating out of Evans, Georgia, SRHP Films is an American independent film production studio dedicated to making world-class art-house thrillers for global distribution. We exist to prove that independent filmmaking, when driven by discipline, sharp storytelling, and distinctive directorial vision, belongs on screens around the world.';

export const INTRO_SHORT = 'An American independent studio making world-class art-house thrillers for global distribution.';

export const HOW_WE_WORK =
  'Every project at SRHP Films is built on a lean, focused independent structure. By keeping production agile and rooted in the American South, we put resources where they belong: on the screen, in the performances, and in the atmosphere.';

export const PIPELINE = [
  { step: 'Development', where: 'Principal Photography in Georgia', note: 'Agile production, rooted in the American South.' },
  { step: 'Festival Premieres', where: 'Recognition on the circuit', note: 'Backed by festival recognition and market presence.' },
  { step: 'Worldwide Release', where: 'Theatrical, SVOD & AVOD', note: 'Every frame held to international theatrical and streaming standards.' },
];

export const LEADERS = [
  {
    name: 'Sandip Patel', role: 'Founder & Producer', photo: portrait, focus: '50% 18%',
    bio: "Leads SRHP Films' production slate, financing, and international distribution partnerships, guiding projects from early development through global theatrical, SVOD, and AVOD release.",
  },
  {
    name: 'Rita Patel', role: 'Producer', photo: ritaPhoto, focus: '50% 30%',
    bio: "Oversees production operations and creative execution across the studio's slate, ensuring each feature maintains both artistic integrity and independent fiscal discipline.",
  },
  {
    name: 'Shravan Tiwari', role: 'Writer & Director', photo: shravanPhoto, focus: '50% 22%',
    bio: "The creative voice behind the studio's thriller slate, including Holy Ghost, Holy Father, Grace, and Sundown Town, bringing a restrained, atmospheric, character-first sensibility to genre filmmaking.",
  },
];

export const GLOBAL_COPY =
  'While our studio is anchored in Georgia, our footprint is expanding internationally, with a UK office opening soon to support European distribution and co-productions. Our features have reached viewers across 39+ countries and major platforms including Amazon Prime Video and Tubi, backed by festival recognition and strategic worldwide distribution partnerships.';

export const LOCATIONS = [
  { label: 'Studio', value: 'Evans, Georgia', note: 'Headquarters' },
  { label: 'Office', value: 'United Kingdom', note: 'Opening soon' },
  { label: 'Audience', value: '39+ Countries', note: 'Prime Video · Tubi' },
];

export const STATS = [
  { value: '39+', label: 'Countries reached' },
  { value: '9', label: 'Festival honours for Holy Father' },
  { value: '7', label: 'Titles on the slate' },
];

/** Founder block on the home page. Paste Sandip Patel's Instagram profile URL below to show the button. */
export const FOUNDER = {
  name: 'Sandip Patel',
  role: 'Founder & Producer',
  instagram: '', // e.g. 'https://www.instagram.com/your_handle/'
  lead: 'Independent films, built to travel.',
  text: [
    'Sandip Patel founded SRHP Films in Evans, Georgia, with one aim: to make art-house thrillers that stand beside the best independent cinema in the world.',
    'He leads the studio’s slate, financing and international distribution partnerships, guiding each project from early development to worldwide theatrical, SVOD and AVOD release. In 2026 he took Holy Father and Sundown Town to Cannes.',
  ],
};
