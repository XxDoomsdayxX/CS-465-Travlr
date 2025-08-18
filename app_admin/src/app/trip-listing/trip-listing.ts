import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trips } from '../data/trips';
import { TripCard } from '../trip-card/trip-card';
import { Trip } from '../models/trips';
import { TripData } from '../services/trip-data';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListing implements OnInit {
  trips: Array<any> = trips;
  message: string = '';

  viewMode: 'cards' | 'list' = (localStorage.getItem('viewMode') as any) || 'cards';
  searchTerm = '';

  constructor(
    private tripData: TripData,
    private router: Router,
    private authenticationService: AuthenticationService
  ) {
    console.log('trip-listing constructor');
  }

  private getStuff(): void {
    this.tripData.getTrips()
      .subscribe({
        next: (value: any) => {
          this.trips = value;
          if (value.length > 0) {
            this.message = 'There are ' + value.length + ' trips available.'; 
          }
          else {
            this.message = 'There were no trips retireved from the database'; 
          }
          console.log(this.message);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      })
  }

  get filtered(): Trip[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.trips;
    return this.trips.filter(t => {
      const hay = `${t.code ?? ''} ${t.name ?? ''} ${t.length ?? ''} ${t.resort ?? ''} ${t.description ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  setView(mode: 'cards' | 'list') {
    this.viewMode = mode;
    localStorage.setItem('viewMode', mode);
  }

  addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  editTrip(trip: Trip): void {
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['/edit-trip']);
  }

  confirmDelete(trip: Trip): void {
    if (!this.isLoggedIn()) return;
    if (!confirm(`Delete trip "${trip.name}" (${trip.code})?`)) return;
    this.tripData.deleteTrip(trip.code).subscribe({
      next: () => this.trips = this.trips.filter(t => t.code !== trip.code),
      error: () => alert('Delete failed.')
    });
  }

  handleDeleted = (code: string) => {
    this.trips = this.trips.filter(t => t.code !== code);
  }

  public onTripDeleted(code: string): void {
    this.trips = (this.trips || []).filter((t: Trip) => t.code !== code);
    this.message = `Trip ${code} deleted.`;
  }

  public isLoggedIn() {
    return this.authenticationService.isLoggedIn();
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }
}
