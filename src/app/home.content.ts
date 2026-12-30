import type {
  ButtonLink,
  Link,
  MediaBlock,
  Question,
  Slide,
  StageContent,
  SocialLink,
  Stat,
} from '../component/content';
import type { SiteConfig } from './site.config';

export function createHomeContent({
  social,
  stats: counts,
  statsCaption,
  replay,
  instagramPreview,
  legalNotice,
  rankHistory,
  impressum,
  creator,
}: SiteConfig) {
  const discord: SocialLink = { label: 'Discord', href: social.discord, icon: 'discord' };
  const socialLinks: readonly SocialLink[] = [
    { label: 'YouTube', href: social.youtube, icon: 'youtube' },
    { label: 'Twitch', href: social.twitch, icon: 'twitch' },
    { ...discord, href: social.footerDiscord ?? social.discord },
    { label: 'Patreon', href: social.patreon, icon: 'patreon' },
    { label: 'X', href: social.x, icon: 'x' },
    ...(social.instagram
      ? [{ label: 'Instagram', href: social.instagram, icon: 'instagram' as const }]
      : []),
  ];
  const coaching: ButtonLink = { label: 'Get coaching', href: social.patreon, type: 'primary' };
  const guides: ButtonLink = {
    label: 'Watch guides',
    href: social.youtube.replace(/\/$/, '') + '/videos',
    icon: 'play',
    type: 'secondary',
  };
  const stage: StageContent = {
    eyebrow: '5up  /  Pro player & coach',
    title: 'Dota 2',
    emphasis: 'Coaching',
    description:
      'I’m 5up, a former support player for B8 and Team Bald. I’ll help you climb with one-on-one replay reviews and free video guides.',
    image: 'assets/stage.webp',
    mobileImage: 'assets/stage-small.webp',
    buttons: [coaching, guides],
  };
  const navigation: readonly Link[] = [
    { label: 'Home', href: '#home' },
    { label: 'Coaching', href: '#info' },
    { label: 'Results', href: '#results' },
    { label: 'FAQ', href: '#faq' },
  ];
  const media: readonly MediaBlock[] = [
    {
      image: { src: 'assets/coaching.webp', width: 554, height: 663 },
      layout: 'portrait',
      title: '1-on-1 coaching',
      description:
        'Bring a replay. We’ll compare your rotations and team fights with pro games and plan what to practice next.',
      button: { ...coaching, label: 'View on Patreon' },
    },
    {
      image: { src: 'assets/yt.webp', width: 336, height: 188 },
      layout: 'thumbnail',
      title: 'Free video guides',
      description:
        'Learn when to pull, roam or stay in lane. I break down support decisions in guides and replay reviews.',
      button: { ...guides, label: 'Explore YouTube' },
    },
  ];
  const questions: Question[] = [...commonQuestions];
  if (rankHistory?.trim())
    questions.unshift({ id: 'rank', question: 'What was your highest rank?', answer: rankHistory });
  return {
    socialLinks,
    statsCaption,
    replay,
    instagramPreview: social.instagram ? undefined : instagramPreview,
    legalNotice,
    discord,
    stage,
    stats: createStats(counts, social),
    navigation,
    media,
    feedback,
    questions,
    creator,
    legalText: impressum.filter((line) => line.trim()),
  };
}

function createStats(counts: SiteConfig['stats'], social: SiteConfig['social']): readonly Stat[] {
  const stats: Stat[] = [];
  if (counts.peakMmr !== null)
    stats.push({ label: 'Peak MMR', value: counts.peakMmr, icon: 'rank' });
  else if (counts.playerMmr)
    stats.push({ label: 'Player MMR', value: counts.playerMmr, icon: 'rank' });
  if (counts.position) stats.push({ label: 'Main role', value: counts.position, icon: 'swords' });
  if (counts.youtubeSubscribers !== null)
    stats.push({
      label: 'YouTube subscribers',
      value: counts.youtubeSubscribers,
      icon: 'youtube',
      href: social.youtube,
    });
  if (counts.twitchFollowers !== null)
    stats.push({
      label: 'Twitch followers',
      value: counts.twitchFollowers,
      icon: 'twitch',
      href: social.twitch,
    });
  return stats;
}
const feedback: readonly Slide[] = [
  {
    src: 'assets/feedback/feedback1.webp',
    alt: 'Fred thanks 5up after reaching Immortal in Dota 2.',
    title: 'Fred reached Immortal',
    description: '“finished the tutorial thanks to you bro, thanks!”',
  },
  {
    src: 'assets/feedback/feedback2.webp',
    alt: 'Richnfg thanks their coach and shares an Immortal rank notification.',
    title: 'Richnfg hit Immortal',
    description: '“ty coach”',
  },
  {
    src: 'assets/feedback/feedback3.webp',
    alt: 'Bradley shares eight wins, seven on Tiny, and thanks 5up for the video.',
    title: 'Eight wins, seven on Tiny',
    description: '“thank you for the vid @5updota”',
  },
];
const commonQuestions: readonly Question[] = [
  {
    id: 'teams',
    question: 'Who did you play with?',
    answer: 'I played with Dendi on B8 and with Gorgc on Team Bald.',
  },
  {
    id: 'origin',
    question: 'Where are you from?',
    answer: 'I’m half Tunisian and half German. I was born in Germany and still live here.',
  },
  {
    id: 'heroes',
    question: 'Which heroes do you main?',
    answer: 'I play position four. My main heroes are Tiny, Rubick, Mirana and Clockwerk.',
  },
  {
    id: 'coaching',
    question: 'How does a coaching session work?',
    answer:
      'We can focus on whatever you want to improve. I usually watch one or two of your replays, then compare them with replays from pro players or my own games to show you what you could do differently.',
  },
  {
    id: 'outside-dota',
    question: 'What do you do besides Dota?',
    answer: 'I’m training in e-commerce while building a community and creating Dota 2 content.',
  },
  {
    id: 'support',
    question: 'How can we support you?',
    answer:
      'Watching my YouTube videos or Twitch streams already helps. If you want to support me further and learn more about the game, you can subscribe on Patreon.',
  },
];
