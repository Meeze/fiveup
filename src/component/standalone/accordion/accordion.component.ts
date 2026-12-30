import { Component, input, signal } from '@angular/core';
import type { Question } from '../../content';

@Component({
  selector: 'app-accordion',
  standalone: true,
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
})
export class AccordionComponent {
  readonly item = input.required<Question>();
  readonly panelId = input.required<string>();
  readonly expanded = signal(false);

  toggle() {
    this.expanded.update((open) => !open);
  }
}
