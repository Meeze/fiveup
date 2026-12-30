import { Component, input } from '@angular/core';
import type { Question } from '../../content';
import { AccordionComponent } from '../../standalone/accordion/accordion.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [AccordionComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  readonly heading = input('Frequently asked questions');
  readonly image = input<string>();
  readonly questions = input.required<readonly Question[]>();
  readonly idPrefix = input.required<string>();
}
