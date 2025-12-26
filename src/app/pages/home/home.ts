import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  hotels = [
    {
      name: 'Radisson Blu',
      price: '$125',
      off: '12%',
      rating: 'Very Good',
      reviews: '2,300',
      img: 'https://picsum.photos/id/10/300/200',
      vip: true
    },
    {
      name: 'Hilton Garden Inn',
      price: '$145',
      off: '5%',
      rating: 'Excellent',
      reviews: '1,500',
      img: 'https://picsum.photos/id/11/300/200',
      vip: false
    },
    {
      name: 'Marriott Hotel',
      price: '$180',
      off: '15%',
      rating: 'Superb',
      reviews: '4,000',
      img: 'https://picsum.photos/id/12/300/200',
      vip: true
    }
  ];
}
