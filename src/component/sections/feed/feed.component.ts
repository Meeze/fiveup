import { Component, input } from '@angular/core';
import type { SocialLink } from '../../content';
import { IconWithLinkComponent } from '../../standalone/icon-with-link/icon-with-link.component';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [IconWithLinkComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.scss',
})
export class FeedComponent {
  readonly links = input.required<readonly SocialLink[]>();
}
