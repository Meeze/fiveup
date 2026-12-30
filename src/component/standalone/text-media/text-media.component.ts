import { Component, input } from '@angular/core';
import type { MediaBlock } from '../../content';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-text-media',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './text-media.component.html',
  styleUrl: './text-media.component.scss',
})
export class TextMediaComponent {
  readonly media = input.required<MediaBlock>();
}
