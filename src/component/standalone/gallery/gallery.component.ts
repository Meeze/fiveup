import {
  afterNextRender,
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { Slide } from '../../content';
import { DialogComponent } from '../dialog/dialog.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  host: { '(document:visibilitychange)': 'syncTabVisibility()' },
  imports: [IconComponent, DialogComponent, NgTemplateOutlet],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  readonly slides = input.required<readonly Slide[]>();
  readonly index = linkedSignal<readonly Slide[], number>({
    source: this.slides,
    computation: (slides, previous) =>
      Math.max(0, Math.min(previous?.value ?? 0, slides.length - 1)),
  });
  readonly current = computed(() => this.slides()[this.index()]);
  readonly paused = signal(true);
  readonly hovered = signal(false);
  readonly viewing = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly preview = viewChild<ElementRef<HTMLButtonElement>>('preview');
  private readonly visible = signal(false);
  private readonly tabActive = signal(false);
  readonly playing = computed(
    () =>
      this.slides().length > 1 &&
      this.visible() &&
      this.tabActive() &&
      !this.paused() &&
      !this.hovered() &&
      !this.viewing(),
  );
  private touchStart?: Touch;

  constructor() {
    const destroy = inject(DestroyRef);
    // Browser-only setup. The static page always starts with a paused preview.
    afterNextRender(() => {
      this.syncTabVisibility();
      const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      this.paused.set(motion?.matches ?? false);
      const stopForReducedMotion = () => {
        if (motion.matches) this.paused.set(true);
      };
      motion?.addEventListener('change', stopForReducedMotion);
      destroy.onDestroy(() => motion?.removeEventListener('change', stopForReducedMotion));
    });

    afterRenderEffect((cleanup) => {
      const preview = this.preview();
      if (!preview) {
        this.visible.set(false);
        return;
      }

      if (typeof IntersectionObserver === 'undefined') {
        this.visible.set(true);
        return;
      }
      const observer = new IntersectionObserver(([entry]) =>
        this.visible.set(entry.isIntersecting),
      );
      observer.observe(preview.nativeElement);
      cleanup(() => observer.disconnect());
    });

    effect((cleanup) => {
      if (!this.playing()) return;
      const timer = setInterval(
        () => this.index.update((i) => (i + 1) % this.slides().length),
        6000,
      );
      cleanup(() => clearInterval(timer));
    });
  }

  syncTabVisibility() {
    this.tabActive.set(!this.document.hidden);
  }

  togglePlayback() {
    this.hovered.set(false);
    this.paused.update((paused) => !paused);
  }

  move(step: number) {
    this.paused.set(true);
    const count = this.slides().length;
    if (count) this.index.update((i) => (i + step + count) % count);
  }

  startSwipe(event: TouchEvent) {
    this.touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
  }

  cancelSwipe() {
    this.touchStart = undefined;
  }

  endSwipe(event: TouchEvent) {
    const start = this.touchStart;
    const end = event.changedTouches[0];
    this.cancelSwipe();
    if (!start || !end || start.identifier !== end.identifier) return;
    const distance = end.clientX - start.clientX;
    if (Math.abs(distance) > Math.max(50, Math.abs(end.clientY - start.clientY))) {
      this.move(distance < 0 ? 1 : -1);
    }
  }
}
