export type IconName =
  | 'arrow'
  | 'left'
  | 'right'
  | 'zoom'
  | 'play'
  | 'pause'
  | 'swords'
  | 'rank'
  | 'youtube'
  | 'twitch'
  | 'discord'
  | 'instagram'
  | 'patreon'
  | 'x';

export interface Link {
  readonly label: string;
  readonly href: string;
}
export interface ButtonLink extends Link {
  readonly type: 'primary' | 'secondary';
  readonly icon?: IconName;
}
export interface SocialLink extends Link {
  readonly icon: IconName;
}
export interface Stat {
  readonly label: string;
  readonly value: number | string;
  readonly icon: IconName;
  readonly href?: string;
}
export interface Question {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}
export interface MediaBlock {
  readonly image: { readonly src: string; readonly width: number; readonly height: number };
  readonly layout: 'portrait' | 'thumbnail';
  readonly title: string;
  readonly description: string;
  readonly button: ButtonLink;
}
export interface Slide {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly description?: string;
}
export interface StageContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly emphasis: string;
  readonly description: string;
  readonly image: string;
  readonly mobileImage: string;
  readonly buttons: readonly ButtonLink[];
}

export interface ReplayReview {
  readonly label: string;
  readonly title: string;
  readonly moments: readonly {
    readonly time: string;
    readonly title: string;
    readonly note: string;
  }[];
}
export interface SocialPreview {
  readonly handle: string;
  readonly bio: string;
  readonly posts: readonly {
    readonly image: string;
    readonly title: string;
    readonly caption: string;
  }[];
}
