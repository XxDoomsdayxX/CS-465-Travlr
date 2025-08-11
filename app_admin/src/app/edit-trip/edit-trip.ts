import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trips';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  public editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message: string = ''; 

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripData: TripData
  ) { }

  ngOnInit(): void {

    // Retrieve stashed trip ID 
    const tripCode = localStorage.getItem("tripCode");
    if (!tripCode) {
      alert("Something wrong, couldn't find where I stashed tripCode!"); 
      this.router.navigate(['']);
      return;
    }

    console.log('EditTrip::ngOnInit');
    console.log('tripcode:' + tripCode);
    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    })

    this.tripData.getTrip(tripCode!).subscribe({
      next: (value: any) => {
        // normalize to the actual trip object
        const trip =
          Array.isArray(value) ? value[0] :
            (value?.data && Array.isArray(value.data) ? value.data[0] :
              (value?.trip ?? value));

        if (!trip) {
          this.message = 'No Trip Retrieved!';
          return;
        }

        // format date for <input type="date">
        const start = trip.start ? new Date(trip.start) : null;

        this.editForm.patchValue({
          code: trip.code,
          name: trip.name,
          length: trip.length,
          start: start && !isNaN(+start) ? start.toISOString().slice(0, 10) : '',
          resort: trip.resort,
          perPerson: trip.perPerson,
          image: trip.image,
          description: trip.description
        });

        this.trip = trip;
        this.message = 'Trip: ' + tripCode + ' retrieved';
      },
      error: (err: any) => console.log('Error:', err)
    });
  }

  public onSubmit() {
    this.submitted = true;

    if (this.editForm.valid) {
      this.tripData.updateTrip(this.editForm.value)
        .subscribe({ 
          next: (value: any) => {
            console.log(value);
            this.router.navigate(['']);
          },
          error: (error: any) => {
            console.log('Error: ' + error);
          }
        })
    }
  }

  // get the form short name to access the form fields 
  get f() { return this.editForm.controls; }
}
