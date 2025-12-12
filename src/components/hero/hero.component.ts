
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, ScrollAnimationDirective, RouterLink]
})
export class HeroComponent {
  heroImageUrl = 'https://images.trvl-media.com/lodging/112000000/111580000/111574200/111574142/48c1fdbd.jpg?impolicy=resizecrop&rw=1200&ra=fit';
}
