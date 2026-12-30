import { Component, input } from '@angular/core';
import type { IconName } from '../../content';

@Component({
  selector: 'app-icon',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  template: `<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <use [attr.href]="'assets/icons.svg#' + name()" />
  </svg>`,
  styles: `
    :host,
    svg {
      display: block;
      width: 1em;
      height: 1em;
      flex: none;
      pointer-events: none;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
