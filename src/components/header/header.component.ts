
import { Component, ChangeDetectionStrategy, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onWindowScroll()'
  }
})
export class HeaderComponent {
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  private isBrowser: boolean;

  navLinks = [
    { path: '/', label: 'Overview' },
    { path: '/rooms', label: 'Rooms' },
    { path: '/reviews', label: 'Reviews' },
    { path: '/location', label: 'Location' },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  onWindowScroll(): void {
    if (this.isBrowser) {
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  toggleMenu(): void {
    this.isMenuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}