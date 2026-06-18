import { Component, inject, OnInit } from '@angular/core';

import { Booking } from '../../services/booking';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit 
{
  private readonly bookingService = inject(Booking);
  private readonly router = inject(Router);

  bookings: any[] = [];

  firstname = '';
  lastname = '';

  ngOnInit(): void {

    const token = localStorage.getItem('accessToken');

    if (!token) 
    {
      this.router.navigate(['/login']);
      return;
    }

  this.firstname =
    localStorage.getItem('firstname') || '';

  this.lastname =
    localStorage.getItem('lastname') || '';

  this.bookingService.getAll().subscribe({
    next: (data) => {
      this.bookings = data;
    },

    error: (error) => {
      console.error(error);
    },
  });
}

logout(): void {
  localStorage.clear();
  this.router.navigate(['/login']);
}
}
