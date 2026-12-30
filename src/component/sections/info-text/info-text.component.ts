import { Component, input } from '@angular/core';
import type { MediaBlock } from '../../content';
import { TextMediaComponent } from '../../standalone/text-media/text-media.component';

@Component({
  selector: 'app-info-text',
  standalone: true,
  imports: [TextMediaComponent],
  templateUrl: './info-text.component.html',
  styleUrl: './info-text.component.scss',
})
export class InfoTextComponent {
  readonly blocks = input.required<readonly MediaBlock[]>();
}
