
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { RoomsComponent } from '../../components/rooms/rooms.component';
import { ReviewsComponent } from '../../components/reviews/reviews.component';
import { LocationComponent } from '../../components/location/location.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, RoomsComponent, ReviewsComponent, LocationComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
