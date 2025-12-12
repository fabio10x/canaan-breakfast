
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RoomsPageComponent } from './pages/rooms/rooms-page.component';
import { ReviewsPageComponent } from './pages/reviews/reviews-page.component';
import { LocationPageComponent } from './pages/location/location-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Canaan Breakfast - Overview' },
  { path: 'rooms', component: RoomsPageComponent, title: 'Our Rooms - Canaan Breakfast' },
  { path: 'reviews', component: ReviewsPageComponent, title: 'Guest Reviews - Canaan Breakfast' },
  { path: 'location', component: LocationPageComponent, title: 'Our Location - Canaan Breakfast' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
