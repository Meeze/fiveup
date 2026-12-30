import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import type { Stat } from '../../content';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-generic-counter',
  standalone: true,
  imports: [IconComponent, DecimalPipe],
  templateUrl: './generic-counter.component.html',
  styleUrl: './generic-counter.component.scss',
})
export class GenericCounterComponent {
  readonly stat = input.required<Stat>();
}
