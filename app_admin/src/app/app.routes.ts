import { Routes } from '@angular/router';
import { AddTrip } from './add-trip/add-trip';
import { TripListing } from './trip-listing/trip-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { TravelComponent } from './travel/travel.component';
import { AdminComponent } from './admin/admin.component';
import { BlankComponent } from './blank/blank.component';


export const routes: Routes = [
  { path: 'travel', component: TravelComponent },
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip', component: EditTrip },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'blank', component: BlankComponent },
  { path: '', component: TripListing, pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },

  // catch-all: ANY unknown link goes to Blank
  { path: '**', component: BlankComponent }
];
