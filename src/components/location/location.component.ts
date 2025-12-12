
import { Component, ChangeDetectionStrategy, SecurityContext } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollAnimationDirective]
})
export class LocationComponent {
  mapUrl: SafeResourceUrl;
  
  constructor(private sanitizer: DomSanitizer) {
    const unsafeMapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.672199839953!2d38.77196231526431!3d8.99943569354087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f3427d1973%3A0x1d20a72c69c6f272!2sAFRO%20GROOVE%20Cafe%2C%20Restaurant%20and%20Lounge!5e0!3m2!1sen!2sus!4v1678886400000';
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(unsafeMapUrl);
  }
}
