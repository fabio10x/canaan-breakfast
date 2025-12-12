
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RoomsComponent } from '../../components/rooms/rooms.component';

@Component({
  selector: 'app-rooms-page',
  standalone: true,
  imports: [RoomsComponent],
  templateUrl: './rooms-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomsPageComponent {}
