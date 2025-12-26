import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HotelService } from '../../core/services/hotel';

@Component({
  standalone: true,
  selector: 'app-hotels',
  imports: [CommonModule, RouterModule],
  templateUrl: './hotels.html',
  styleUrls: ['./hotels.css']
})
export class HotelsComponent {
  hotels: any[] = [];

  constructor(private hotelService: HotelService) {
    this.hotels = this.hotelService.getHotels();
  }
}
