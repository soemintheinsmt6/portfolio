import { deepFreeze } from './utils';
// App Store screens, cropped to the device — marketing frame removed.
import gck01 from '../assets/images/gck/01.jpg';
import gck02 from '../assets/images/gck/02.jpg';
import gck03 from '../assets/images/gck/03.jpg';
import gck04 from '../assets/images/gck/04.jpg';
import gck05 from '../assets/images/gck/05.jpg';
import mz01 from '../assets/images/megaz/01.jpg';
import mz02 from '../assets/images/megaz/02.jpg';
import mz03 from '../assets/images/megaz/03.jpg';
import mz04 from '../assets/images/megaz/04.jpg';
import mz05 from '../assets/images/megaz/05.jpg';
import tm01 from '../assets/images/tmovies/01.jpg';
import tm02 from '../assets/images/tmovies/02.jpg';
import tm03 from '../assets/images/tmovies/03.jpg';
import tm04 from '../assets/images/tmovies/04.jpg';
import sl01 from '../assets/images/slazh/01.jpg';
import sl02 from '../assets/images/slazh/02.jpg';
import sl03 from '../assets/images/slazh/03.jpg';
import sl04 from '../assets/images/slazh/04.jpg';
import sl05 from '../assets/images/slazh/05.jpg';
import fz01 from '../assets/images/fightzone/01.jpg';
import fz02 from '../assets/images/fightzone/02.jpg';
import fz03 from '../assets/images/fightzone/03.jpg';
import fz04 from '../assets/images/fightzone/04.jpg';
import fz05 from '../assets/images/fightzone/05.jpg';
import bt01 from '../assets/images/breakthrough/01.jpg';
import bt02 from '../assets/images/breakthrough/02.jpg';
import bt03 from '../assets/images/breakthrough/03.jpg';
import bt04 from '../assets/images/breakthrough/04.jpg';
import bt05 from '../assets/images/breakthrough/05.jpg';
import msm01 from '../assets/images/msm/01.jpg';
import msm02 from '../assets/images/msm/02.jpg';
import msm03 from '../assets/images/msm/03.jpg';
// Promo covers — each project's own artwork, kept at its own proportions, so
// `width`/`height` travel with the image to reserve its space before it loads.
// Each has a 1200px `small` copy for phones and the compact rows, where the
// full-size file would be four times more image than the screen can show.
import gckCover from '../assets/images/gck/cover.webp';
import gckCoverSm from '../assets/images/gck/cover-1200.webp';
import fzCover from '../assets/images/fightzone/cover.webp';
import fzCoverSm from '../assets/images/fightzone/cover-1200.webp';
import btCover from '../assets/images/breakthrough/cover.webp';
import btCoverSm from '../assets/images/breakthrough/cover-1200.webp';
import msmCover from '../assets/images/msm/cover.webp';
import msmCoverSm from '../assets/images/msm/cover-1200.webp';
import mzCover from '../assets/images/megaz/cover.webp';
import mzCoverSm from '../assets/images/megaz/cover-1200.webp';
import tmCover from '../assets/images/tmovies/cover.webp';
import tmCoverSm from '../assets/images/tmovies/cover-1200.webp';
import slCover from '../assets/images/slazh/cover.webp';
import slCoverSm from '../assets/images/slazh/cover-1200.webp';
import kwCover from '../assets/images/karaweik/cover.webp';
import kwCoverSm from '../assets/images/karaweik/cover-1200.webp';

// Ordered as the work reads on the page: flagship first, then by recency.
const PROJECTS = [
  {
    id: 'gck',
    title: 'GCK',
    description:
      'Production ERP unifying admin, shareholders, sales and warehouse into one role-based platform. Replaces fragmented spreadsheets with audited finance reporting, voucher pipelines and live inventory.',
    tech: ['Flutter', 'Clean Architecture', 'Role-based access', 'Finance reporting', 'Four platforms'],
    type: 'Cross-platform',
    platform: 'Cross-platform',
    year: '2026',
    link: 'https://apps.apple.com/us/app/gck/id6762456506',
    appStore: 'https://apps.apple.com/us/app/gck/id6762456506',
    playStore: 'https://play.google.com/store/apps/details?id=com.trading.gck',
    cover: { src: gckCover, small: gckCoverSm, width: 1920, height: 1080 },
    screens: [gck01, gck02, gck03, gck04, gck05],
    highlights: [
      'Role-based access',
      'Voucher & inventory management',
      'Payment, delivery & finance reporting',
      'Responsive mobile/tablet/desktop',
    ],
  },
  {
    id: 'fight-zone',
    title: 'Fight Zone',
    description:
      'A gym in the members’ pockets — class schedules, a technique video library and package purchases, kept current over WebSocket with push notifications, on phone and tablet.',
    tech: ['Flutter', 'Bloc', 'YouTube streaming', 'Native HTTP stacks', 'Widget tests'],
    type: 'Cross-platform',
    platform: 'iOS & Android',
    year: '2026',
    // Live on APKPure. Google Play is in closed testing (its listing 404s until
    // public)
    appStore: 'https://apps.apple.com/us/app/fight-zone-fitness/id6803832741',
    apkPure: 'https://apkpure.com/p/com.play.fight_zone',
    // playStore: 'https://play.google.com/store/apps/details?id=com.play.fight_zone',
    cover: { src: fzCover, small: fzCoverSm, width: 2400, height: 1350 },
    screens: [fz01, fz02, fz03, fz04, fz05],
    highlights: [
      'Class & technique video library',
      'Package and points purchase',
      'Push notifications',
      'Phone and tablet layouts',
    ],
  },
  {
    id: 'breakthrough',
    title: 'Breakthrough Myanmar',
    description:
      'Learning app for Breakthrough Leadership Academy — course discovery, progress tracking and a resource library, playing Vimeo and YouTube lessons and downloading them for offline study.',
    tech: ['Flutter', 'Bloc', 'Clean Architecture', 'Drift (SQLite)', 'Vimeo & YouTube players', 'Background audio'],
    type: 'Cross-platform',
    platform: 'iOS & Android',
    year: '2026',
    // Android applicationId is com.lms.breakthrough; add playStore once its
    // listing is public (it 404s until then).
    link: 'https://apps.apple.com/us/app/breakthrough-myanmar/id6814717971',
    appStore: 'https://apps.apple.com/us/app/breakthrough-myanmar/id6814717971',
    cover: { src: btCover, small: btCoverSm, width: 2400, height: 1350 },
    screens: [bt01, bt02, bt03, bt04, bt05],
    highlights: [
      'Course discovery & curriculum',
      'Lesson progress tracking',
      'Offline downloads',
      'Audio books with background playback',
      'Coaches & resource library',
    ],
  },
  {
    id: 'mobile-service-manager',
    title: 'Mobile Service Manager',
    description:
      'Desktop service management for mobile repair centres — job tracking, technician performance, revenue analytics and PDF/Excel exports.',
    tech: [
      'Flutter Desktop',
      'MVVM',
      'ObjectBox',
      'PDF & Excel export',
      'Revenue analytics',
      'GitHub Actions',
    ],
    type: 'Windows & macOS',
    platform: 'Windows & macOS',
    year: '2025',
    cover: { src: msmCover, small: msmCoverSm, width: 2400, height: 1350 },
    screens: [msm01, msm02, msm03],
    highlights: ['Service tracking', 'PDF/Excel exports', 'Revenue analytics', 'Technician performance'],
  },
  {
    id: 'tmovies',
    title: 'Tmovies',
    description:
      'Streaming app with offline downloads, picture-in-picture and a custom player — shipped to Android, iOS and Android TV from one codebase.',
    tech: ['Flutter', 'Method Channel', 'Offline downloads', 'Picture-in-Picture', 'Android TV'],
    type: 'Cross-platform',
    platform: 'Mobile & TV',
    year: '2024 — 2025',
    link: 'https://play.google.com/store/apps/details?id=com.thebillionaire.movie_server',
    playStore: 'https://play.google.com/store/apps/details?id=com.thebillionaire.movie_server',
    testFlight: 'https://testflight.apple.com/join/uqbpmpss',
    cover: { src: tmCover, small: tmCoverSm, width: 2048, height: 1000 },
    screens: [tm01, tm02, tm03, tm04],
    highlights: ['Offline downloads', 'PiP mode', 'Multi-platform', 'Custom player controls'],
  },
  {
    id: 'mega-z-erp',
    title: 'Mega Z ERP',
    description:
      'Four connected apps — HR, Kitchen, Waiter and Customer — held in sync over WebSocket so a live hospitality floor sees the same order at the same moment.',
    tech: [
      'Flutter',
      'Riverpod',
      'WebSocket sync',
      'Four connected apps',
      'Split-screen tablet',
      'Bitrise',
    ],
    type: 'Enterprise',
    platform: 'Enterprise',
    year: '2023 — Present',
    link: 'https://apps.apple.com/us/app/megaeasez-hr/id6758825547',
    appStore: 'https://apps.apple.com/us/app/megaeasez-hr/id6758825547',
    testFlight: 'https://testflight.apple.com/join/FBHY5gcp',
    cover: { src: mzCover, small: mzCoverSm, width: 2400, height: 1350 },
    screens: [mz01, mz02, mz03, mz04, mz05],
    highlights: ['Real-time sync', 'Multi-app system', 'Push notifications', 'Split-screen layout'],
  },
  {
    id: 'slazh',
    title: 'Slazh',
    description:
      'Fashion e-commerce for iOS — secure payments, Core Animation transitions and a cart that stays intact when the connection drops mid-checkout.',
    tech: ['Swift', 'Alamofire', 'Core Animation', 'Secure payments', 'SHA256', 'Realm'],
    type: 'iOS',
    platform: 'iOS',
    year: '2021 — 2023',
    link: 'https://apps.apple.com/us/app/slazh/id6447933375',
    appStore: 'https://apps.apple.com/us/app/slazh/id6447933375',
    playStore: 'https://play.google.com/store/apps/details?id=com.slazh.ecommerce',
    cover: { src: slCover, small: slCoverSm, width: 2400, height: 1054 },
    screens: [sl01, sl02, sl03, sl04, sl05],
    highlights: ['Secure payments', 'Custom animations', 'Seamless product listing', 'Offline/online cart'],
  },
  {
    id: 'karaweik',
    title: 'Karaweik',
    description:
      'Restaurant app for iOS — menu browsing, food ordering and healthy-eating articles, with the cart kept in SQLite between sessions.',
    tech: ['Swift', 'URLSession', 'SQLite cart', 'Firebase Auth', 'Delegate & Observer'],
    type: 'iOS',
    platform: 'iOS',
    year: '2019 — 2020',
    // The listing is temporarily down while the Apple Developer Program
    // membership is renewed — the URL is valid, it just 404s until then.
    // Uncomment both lines once the app is live again.
    // link: 'https://apps.apple.com/mm/app/karaweik/id1540412233',
    // appStore: 'https://apps.apple.com/mm/app/karaweik/id1540412233',
    cover: { src: kwCover, small: kwCoverSm, width: 2400, height: 1350 },
    highlights: [
      'Menu display & food ordering',
      'Cart persisted in SQLite',
      'Firebase auth & analytics',
      'Delegate and Observer patterns',
    ],
  },
];

export const projects = deepFreeze(
  PROJECTS.map((p) => ({
    ...p,
    tech: [...p.tech],
    highlights: [...(p.highlights || [])],
    screens: [...(p.screens || [])],
  }))
);

export default projects;
