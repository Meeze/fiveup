import { Component, input } from '@angular/core';
import type { ReplayReview } from '../../content';

@Component({
  selector: 'app-replay-review',
  standalone: true,
  templateUrl: './replay-review.component.html',
  styleUrl: './replay-review.component.scss',
})
export class ReplayReviewComponent {
  readonly review = input.required<ReplayReview>();
}
