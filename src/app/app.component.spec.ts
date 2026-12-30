import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { createHomeContent } from './home.content';
import { withDemoContent } from './demo.content';
import { baseConfig, siteConfig } from './site.config';

async function render() {
  TestBed.configureTestingModule({ deferBlockBehavior: DeferBlockBehavior.Manual });
  const fixture = TestBed.createComponent(AppComponent);
  fixture.detectChanges();
  for (const block of await fixture.getDeferBlocks()) {
    await block.render(DeferBlockState.Complete);
  }
  const root: HTMLElement = fixture.nativeElement;
  return { fixture, root };
}

describe('Home page', () => {
  it('uses unique ids and real fragment targets', async () => {
    const { root } = await render();
    const ids = Array.from(root.querySelectorAll('[id]'), (element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(ids).toContain(link.hash.slice(1));
    }
  });

  it('keeps each answer and its expanded state in sync', async () => {
    const { root, fixture } = await render();
    const buttons = root.querySelectorAll<HTMLButtonElement>('app-accordion button');
    const first = buttons[0];
    const answer = root.querySelector<HTMLElement>('#' + first.getAttribute('aria-controls'));
    expect(answer?.hidden).toBe(true);
    first.click();
    fixture.detectChanges();
    expect(first.getAttribute('aria-expanded')).toBe('true');
    expect(answer?.hidden).toBe(false);
    expect(buttons[1].getAttribute('aria-expanded')).toBe('false');
    first.click();
    fixture.detectChanges();
    expect(answer?.hidden).toBe(true);
  });

  it('wraps the gallery in both directions', async () => {
    const { root, fixture } = await render();
    const image = root.querySelector<HTMLImageElement>('.preview img');
    const first = image?.src;
    root.querySelector<HTMLButtonElement>('.gallery button[aria-label="Previous image"]')?.click();
    fixture.detectChanges();
    expect(image?.src).toContain('feedback3.webp');
    root.querySelector<HTMLButtonElement>('.gallery button[aria-label="Next image"]')?.click();
    fixture.detectChanges();
    expect(image?.src).toBe(first);
  });
});

describe('Site settings', () => {
  it('omits empty links, stats, and legal text, and falls back to the main invite', () => {
    const page = createHomeContent({
      ...siteConfig,
      social: { ...siteConfig.social, instagram: null, footerDiscord: null },
      stats: {
        playerMmr: null,
        position: null,
        youtubeSubscribers: null,
        twitchFollowers: null,
        peakMmr: null,
      },
      rankHistory: null,
      impressum: ['  '],
    });
    expect(page.socialLinks.some((link) => link.label === 'Instagram')).toBe(false);
    expect(page.socialLinks.find((link) => link.label === 'Discord')?.href).toBe(
      siteConfig.social.discord,
    );
    expect(page.stats).toHaveLength(0);
    expect(page.questions.some((item) => item.id === 'rank')).toBe(false);
    expect(page.legalText).toHaveLength(0);
  });

  it('renders configured destinations, zero counts, and legal paragraphs', () => {
    const page = createHomeContent({
      ...siteConfig,
      social: {
        ...siteConfig.social,
        instagram: 'https://example.com/account',
        footerDiscord: 'https://example.com/invite',
      },
      stats: {
        playerMmr: '10K',
        position: null,
        youtubeSubscribers: 0,
        twitchFollowers: null,
        peakMmr: 9999,
      },
      impressum: ['Example', 'Contact'],
    });
    expect(page.socialLinks.map((link) => link.href)).toContain('https://example.com/account');
    expect(page.socialLinks.map((link) => link.href)).toContain('https://example.com/invite');
    expect(page.stats.map((stat) => stat.value)).toEqual([9999, 0]);
    expect(page.legalText).toEqual(['Example', 'Contact']);
  });
});

it('uses the same destinations for the hero and detailed offers', () => {
  const page = createHomeContent({
    ...siteConfig,
    social: { ...siteConfig.social, youtube: 'https://example.com/channel/' },
  });
  expect(page.stage.buttons.map((b) => b.href)).toEqual([
    siteConfig.social.patreon,
    'https://example.com/channel/videos',
  ]);
  expect(page.media.map((m) => m.button.href)).toEqual(page.stage.buttons.map((b) => b.href));
});

it('keeps sample values isolated and prefers an existing Instagram link', () => {
  const original = structuredClone(baseConfig);
  const noInstagram = { ...baseConfig, social: { ...baseConfig.social, instagram: null } };
  const demo = createHomeContent(withDemoContent(noInstagram));
  expect(demo.instagramPreview?.posts).toHaveLength(3);
  expect(demo.replay?.moments).toHaveLength(3);
  expect(demo.statsCaption).toBeTruthy();
  expect(demo.legalNotice).toBeTruthy();
  const linked = createHomeContent(
    withDemoContent({
      ...baseConfig,
      social: { ...baseConfig.social, instagram: 'https://example.com/profile' },
    }),
  );
  expect(linked.instagramPreview).toBeUndefined();
  expect(linked.socialLinks.find((link) => link.icon === 'instagram')?.href).toBe(
    'https://example.com/profile',
  );
  expect(baseConfig).toEqual(original);
});
