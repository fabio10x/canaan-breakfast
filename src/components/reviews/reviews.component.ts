
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollAnimationDirective]
})
export class ReviewsComponent {
  reviews: Review[] = [
    {
      author: 'John D.',
      rating: 5,
      text: 'Absolutely phenomenal stay! The breakfast lived up to the name - best I have had in ages. The room was pristine and the staff were incredibly welcoming. Highly recommend!',
      date: 'December 10, 2023'
    },
    {
      author: 'Abeba G.',
      rating: 5,
      text: 'A hidden gem in Addis Ababa. From the moment I checked in, I felt at home. The attention to detail is remarkable. I will definitely be coming back on my next visit.',
      date: 'November 28, 2023'
    }
  ];

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
