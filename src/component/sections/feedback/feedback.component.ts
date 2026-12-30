import { Component, input } from '@angular/core';
import type { Slide } from '../../content';
import { GalleryComponent } from '../../standalone/gallery/gallery.component';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [GalleryComponent],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss',
})
export class FeedbackComponent {
  readonly heading = input('Player results');
  readonly slides = input.required<readonly Slide[]>();
}
