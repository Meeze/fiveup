import type { SiteConfig } from './site.config';

// Local examples for the preview. Never invent external account URLs or invitations.
export function withDemoContent(site: SiteConfig): SiteConfig {
  return {
    ...site,
    social: { ...site.social, footerDiscord: null },
    stats: { ...site.stats, peakMmr: 10340, youtubeSubscribers: 24800, twitchFollowers: 12650 },
    statsCaption: 'Sample stats',
    instagramPreview: site.social.instagram
      ? undefined
      : {
          handle: '@5updota',
          bio: 'Position 4 • Replay reviews and Dota 2 guides',
          posts: [
            {
              image: 'assets/coaching.webp',
              title: 'Reading the lane',
              caption:
                'Watch the next creep wave before you rotate. Can your offlaner stay for it alone?',
            },
            {
              image: 'assets/stage-small.webp',
              title: 'Playing from fog',
              caption:
                'You can threaten a stun without showing on the wave. Let them guess where you are.',
            },
            {
              image: 'assets/5up.webp',
              title: 'Replay night',
              caption:
                'Bring one match and one decision you want to understand. We’ll start there.',
            },
          ],
        },
    impressum: [
      '5up Coaching\nAlex Beispiel\nMusterstraße 5\n12345 Musterstadt\nDeutschland',
      'Kontakt\nhallo@5up.example',
      'Verantwortlich für die Inhalte\nAlex Beispiel, Anschrift wie oben',
    ],
    legalNotice: 'Musterangaben für die Vorschau',
    replay: {
      label: 'Sample replay review',
      title: 'Tiny · Position 4',
      moments: [
        {
          time: '02:15',
          title: 'Protect the wave',
          note: 'Their support heads for the small camp. Interrupt the pull so your offlaner can farm near your tower.',
        },
        {
          time: '08:40',
          title: 'Set up the rotation',
          note: 'Your wave is under their tower. Leave through the trees and ping your mid before you show on the river.',
        },
        {
          time: '23:10',
          title: 'Choose the target',
          note: 'Pause before you blink. Their save is still available. Catch the support first so your team can finish the kill.',
        },
      ],
    },
  };
}
