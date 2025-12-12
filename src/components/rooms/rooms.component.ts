
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

interface Room {
  imageUrl: string;
  title: string;
  description: string;
  price: number;
}

interface Provider {
  name: string;
  price: number;
  features: string[];
}

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, ScrollAnimationDirective]
})
export class RoomsComponent {
  rooms: Room[] = [
    {
      imageUrl: 'https://images.trvl-media.com/lodging/112000000/111580000/111574200/111574142/46d29868.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      title: 'Deluxe Double Bed',
      description: 'A spacious and elegant room featuring a comfortable double bed, modern amenities, and a stunning city view.',
      price: 15852,
    },
    {
      imageUrl: 'https://images.trvl-media.com/lodging/112000000/111580000/111574200/111574142/c8e3ee10.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      title: 'Superior King Suite',
      description: 'Indulge in luxury with our King Suite, offering a separate living area, premium furnishings, and exclusive access to our lounge.',
      price: 19500,
    },
    {
      imageUrl: 'https://images.trvl-media.com/lodging/112000000/111580000/111574200/111574142/14e29782.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      title: 'Standard Twin Room',
      description: 'Perfect for friends or colleagues, this room provides two comfortable twin beds and all the essential amenities for a pleasant stay.',
      price: 14200,
    },
  ];

  providers: Provider[] = [
    { name: 'Expedia.com', price: 15852, features: ['Save with free membership', 'Earn points on stay', 'Free cancellation until Dec 13', 'Free Wi-Fi', 'Free parking'] },
    { name: 'Bluepillow.com', price: 15852, features: ['Free cancellation until Dec 13'] },
    { name: 'Hotels.com', price: 15852, features: ['Free cancellation until Dec 13', 'Free Wi-Fi', 'Free parking'] },
  ];
}
