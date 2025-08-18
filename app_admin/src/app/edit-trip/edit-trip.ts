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
    let tripCode = localStorage.getItem("tripCode");
    if (!tripCode) {
      alert("Something wrong, couldn't find where I stashed tripCode!"); 
      this.router.navigate(['']);
      return;
    }

    console.log('EditTripComponent::ngOnInit');
    console.log('tripcode:' + tripCode);

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      nights: [0, [Validators.required, Validators.min(0)]],
      days: [0, [Validators.required, Validators.min(0)]],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    })

    this.tripData.getTrip(tripCode).subscribe({
      next: (value: any) => {
        this.trip = value;
        const trip = value[0];
        this.editForm.patchValue(trip);

        const m = (trip?.length || '').match(/(\d+)\s*nights?\s*\/\s*(\d+)\s*days?/i);
        if (m) {
          this.editForm.patchValue({ nights: +m[1], days: +m[2] });
        }
      },
      error: (error: any) => console.log('Error: ' + error)
    });
  } 

  public onSubmit() {
    const n = Number(this.editForm.value.nights) || 0;
    const d = Number(this.editForm.value.days) || 0;
    this.editForm.patchValue({ length: `${n} nights / ${d} days` });

    this.submitted = true;
    if (this.editForm.valid) {
      this.tripData.updateTrip(this.editForm.value).subscribe({
        next: () => this.router.navigate(['']),
        error: (error: any) => console.log('Error: ' + error)
      });
    }
  }

  public showPicker(input: HTMLInputElement) {
    const anyInput = input as any;
    if (anyInput.showPicker) { anyInput.showPicker(); } else { input.focus(); }
  }
  get f() { return this.editForm.controls; }
}
