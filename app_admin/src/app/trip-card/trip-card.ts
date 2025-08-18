import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trips';
import { AuthenticationService } from '../services/authentication.service';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css']
})
export class TripCard implements OnInit {
  @Input('trip') trip: any;
  @Output() deleted = new EventEmitter<string>();
  deleting = false;

  readonly imageBase = 'assets/images/';

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService,
    private tripData: TripData
  ) { }

  ngOnInit(): void { }

  imageUrl(name?: string): string {
    if (!name) return `${this.imageBase}placeholder.jpg`;
    if (/^https?:\/\//i.test(name)) return name;
    const file = name.split(/[\\/]/).pop() || name;
    return `${this.imageBase}${file}`;
  }

  onImgError(ev: Event) {
    (ev.target as HTMLImageElement).src = `${this.imageBase}placeholder.jpg`;
  }

  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['/edit-trip']);
  }

  public deleteTrip(): void {
    if (this.deleting) return;

    const label = this.trip?.name ?? this.trip?.code;
    if (!confirm(`Delete "${label}"? This cannot be undone.`)) return;

    this.deleting = true;
    this.tripData.deleteTrip(this.trip.code).subscribe({
      next: () => {
        this.deleting = false;
        this.deleted.emit(this.trip.code);
      },
      error: (err) => {
        this.deleting = false;
        alert('Delete failed. Please check API/JWT and try again.');
        console.error(err);
      }
    });
  }

  public onDelete(code: string) {
    this.deleted.emit(code);
  }

  public isLoggedIn() {
    return this.authenticationService.isLoggedIn();
  }

  public isNumber(v: any): boolean {
    return v !== null && v !== '' && !isNaN(Number(v));
  }
}
