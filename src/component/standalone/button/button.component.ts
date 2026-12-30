import { Component, input } from '@angular/core';
import type { ButtonLink } from '../../content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly button = input.required<ButtonLink>();
}
