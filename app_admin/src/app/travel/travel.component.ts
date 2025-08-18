import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Trip } from '../models/trips';
import { TripData } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication.service';

type Tab = 'All' | 'Beaches' | 'Cruises' | 'Mountains';

@Component({
  selector: 'app-travel',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './travel.component.html',
  styleUrl: './travel.component.css',
  providers: [TripData]
})
export class TravelComponent implements OnInit {
  trips: Trip[] = [];
  message = '';

  activeTab: Tab = 'All';
  searchTerm = '';

  pageIndex = 0;
  pageSize = 10;

  constructor(
    private tripData: TripData,
    private router: Router,
    private auth: AuthenticationService
  ) { }

  get showActions(): boolean {
    return this.auth.isLoggedIn();
  }

  public isLoggedIn(): boolean {
    return this.showActions;
  }

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (value: any) => {
        this.trips = Array.isArray(value) ? value : [];
        this.message = this.trips.length
          ? `There are ${this.trips.length} trips available.`
          : 'There were no trips retrieved from the database';
      },
      error: (err) => console.log('Error:', err)
    });
  }

  /* -------- tab helpers -------- */
  private categoryOf(t: Trip): Tab {
    const s = `${t.name ?? ''} ${t.resort ?? ''} ${t.description ?? ''}`.toLowerCase();
    if (/(beach|bay|cove|lagoon|reef|sands)/.test(s)) return 'Beaches';
    if (/(cruise|boat|island hop|voyage|liner)/.test(s)) return 'Cruises';
    return 'Mountains';
  }

  setTab(tab: Tab) {
    this.activeTab = tab;
    this.pageIndex = 0;
  }

  /* -------- counts for tabs (fixes your NG9 error) -------- */
  get countAll(): number {
    return this.trips.length;
  }
  get countBeaches(): number {
    return this.trips.filter(t => this.categoryOf(t) === 'Beaches').length;
  }
  get countCruises(): number {
    return this.trips.filter(t => this.categoryOf(t) === 'Cruises').length;
  }
  get countMountains(): number {
    return this.trips.filter(t => this.categoryOf(t) === 'Mountains').length;
  }

  /* -------- filter + search -------- */
  get filtered(): Trip[] {
    const q = this.searchTerm.trim().toLowerCase();
    return this.trips.filter(t => {
      const inTab = this.activeTab === 'All' ? true : this.categoryOf(t) === this.activeTab;
      if (!q) return inTab;
      const hay = `${t.code ?? ''} ${t.name ?? ''} ${t.length ?? ''} ${t.start ?? ''} ${t.resort ?? ''} ${t.description ?? ''}`.toLowerCase();
      return inTab && hay.includes(q);
    });
  }

  /* -------- paging -------- */
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }
  get paged(): Trip[] {
    const start = this.pageIndex * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }
  prev() { if (this.pageIndex > 0) this.pageIndex--; }
  next() { if (this.pageIndex + 1 < this.totalPages) this.pageIndex++; }

  /* -------- actions -------- */
  addTrip(): void {
    this.router.navigate(['add-trip']);
  }
  editTrip(trip: Trip): void {
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['/edit-trip']);
  }
  confirmDelete(trip: Trip): void {
    if (!this.showActions) return;
    if (!confirm(`Delete trip "${trip.name}" (${trip.code})?`)) return;
    this.tripData.deleteTrip(trip.code).subscribe({
      next: () => {
        this.trips = this.trips.filter(x => x.code !== trip.code);
        if (this.pageIndex >= this.totalPages) {
          this.pageIndex = Math.max(0, this.totalPages - 1);
        }
      },
      error: () => alert('Delete failed.')
    });
  }
  trackByCode = (_: number, t: Trip) => t.code;
}
