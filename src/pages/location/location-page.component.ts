
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { LocationComponent } from '../../components/location/location.component';

@Component({
  selector: 'app-location-page',
  standalone: true,
  imports: [LocationComponent],
  templateUrl: './location-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationPageComponent {}
