import { Component, input } from '@angular/core';
import type { Stat } from '../../content';
import { GenericCounterComponent } from '../../standalone/generic-counter/generic-counter.component';

@Component({
  selector: 'app-social-counter',
  standalone: true,
  imports: [GenericCounterComponent],
  templateUrl: './social-counter.component.html',
  styleUrl: './social-counter.component.scss',
})
export class SocialCounterComponent {
  readonly caption = input<string>();
  readonly heading = input('Player and community stats');
  readonly stats = input.required<readonly Stat[]>();
}
