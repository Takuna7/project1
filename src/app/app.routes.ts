import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { HomeComponent } from './pages/home/home';
import { HotelsComponent } from './pages/hotels/hotels';
import { HotelDetailsComponent } from './pages/hotel-details/hotel-details';
import { ProfileComponent } from './pages/profile/profile';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'hotels', component: HotelsComponent, canActivate: [authGuard] },
  { path: 'hotels/:id', component: HotelDetailsComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
];
