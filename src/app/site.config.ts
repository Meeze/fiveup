import type { ReplayReview, SocialPreview } from '../component/content';
import { withDemoContent } from './demo.content';

// Set to false and rebuild to use only the settings below.
export const demoMode = true;

export interface SiteConfig {
  readonly statsCaption?: string;
  readonly replay?: ReplayReview;
  readonly instagramPreview?: SocialPreview;
  readonly legalNotice?: string;
  readonly social: {
    youtube: string;
    patreon: string;
    twitch: string;
    x: string;
    instagram: string | null;
    discord: string;
    footerDiscord: string | null;
  };
  readonly stats: {
    playerMmr: string | null;
    position: string | null;
    youtubeSubscribers: number | null;
    twitchFollowers: number | null;
    peakMmr: number | null;
  };
  readonly rankHistory: string | null;
  readonly impressum: readonly string[];
  readonly creator: {
    name: string;
    email: string;
    discordServer: string;
    discordProfile: string;
  };
}

// Use full URLs. Set optional values to null to omit them from the page.
export const baseConfig: SiteConfig = {
  social: {
    youtube: 'https://www.youtube.com/@5updota',
    patreon: 'https://www.patreon.com/5updota',
    twitch: 'https://www.twitch.tv/5updota',
    x: 'https://twitter.com/5updota',
    instagram: null,
    discord: 'https://discord.gg/BCfaCNXFce',
    // Set to null to use the main invitation in the footer too.
    footerDiscord: 'https://discord.gg/u6j8m3MHA2',
  },
  stats: {
    // Rounded figure from the original bio, replaced when a verified peak is set.
    playerMmr: '10K',
    position: 'Pos 4',
    youtubeSubscribers: 7100,
    twitchFollowers: 1337,
    peakMmr: null,
  },
  rankHistory: 'I reached around rank 110 in 2020 with 9,900 MMR.',
  // One paragraph per entry. Both triggers are hidden until this has content.
  impressum: [],
  creator: {
    name: 'MxMedia',
    email: 'marvin.mxmedia@gmail.com',
    discordServer: 'https://discord.gg/mbq8AT5uMy',
    discordProfile: 'https://discordapp.com/users/144957275008794625',
  },
};

export const siteConfig = demoMode ? withDemoContent(baseConfig) : baseConfig;
