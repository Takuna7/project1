import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HotelService {
  hotels = [
    { id: 1, name: 'Luxury Hotel', city: 'Paris', price: 120 },
    { id: 2, name: 'Sea Resort', city: 'Maldives', price: 200 },
    { id: 3, name: 'Mountain Inn', city: 'Switzerland', price: 150 },
  ];

  getHotels() {
    return this.hotels;
  }

  getHotel(id: number) {
    return this.hotels.find(h => h.id === id);
  }
}
