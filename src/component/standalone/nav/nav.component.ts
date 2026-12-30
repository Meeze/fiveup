import { afterRenderEffect, Component, DOCUMENT, inject, input, signal } from '@angular/core';
import type { Link, SocialLink } from '../../content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent {
  readonly links = input.required<readonly Link[]>();
  readonly community = input.required<SocialLink>();
  readonly active = signal<string | undefined>(undefined);
  private readonly document = inject(DOCUMENT);

  constructor() {
    // Observe the fragment targets without changing their markup or updating on every scroll event.
    afterRenderEffect((cleanup) => {
      if (typeof IntersectionObserver === 'undefined') return;
      const sections = this.links()
        .map((link) => this.document.getElementById(link.href.slice(1)))
        .filter((section) => section !== null)
        .reverse();
      const visible = new Set<Element>();
      const update: IntersectionObserverCallback = (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const current = sections.find((section) => visible.has(section));
        this.active.set(current ? '#' + current.id : undefined);
      };
      const observer = new IntersectionObserver(update, { rootMargin: '0px 0px -65% 0px' });
      for (const section of sections) observer.observe(section);
      cleanup(() => observer.disconnect());
    });
  }
}
