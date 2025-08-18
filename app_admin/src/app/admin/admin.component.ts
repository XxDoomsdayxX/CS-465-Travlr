import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  constructor(private fb: FormBuilder) { }

  form = this.fb.group({
    groupName: [''],
    code: ['', Validators.required],
    destination: [''],
    nights: [3, Validators.min(0)],
    days: [3, Validators.min(0)],
    start: [''],
    resort: [''],
    perPerson: [0]
  });

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Admin form:', this.form.value);
  }
}
