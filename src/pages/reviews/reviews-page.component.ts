
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ReviewsComponent } from '../../components/reviews/reviews.component';

@Component({
  selector: 'app-reviews-page',
  standalone: true,
  imports: [ReviewsComponent],
  templateUrl: './reviews-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewsPageComponent {}
