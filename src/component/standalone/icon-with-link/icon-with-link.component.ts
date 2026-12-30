import { Component, input } from '@angular/core';
import type { SocialLink } from '../../content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-icon-with-link',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './icon-with-link.component.html',
  styleUrl: './icon-with-link.component.scss',
})
export class IconWithLinkComponent {
  readonly link = input.required<SocialLink>();
}
