import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Booking } from '../../services/booking';

@Component({
  selector: 'app-tutor-dashboard',
  imports: [],
  templateUrl: './tutor-dashboard.html',
  styleUrl: './tutor-dashboard.scss',
})
export class TutorDashboard implements OnInit 
{
  private readonly bookingService = inject(Booking);
  private readonly router = inject(Router);

  bookings: any[] = [];
  tutorName = '';

  ngOnInit(): void {
    const role = localStorage.getItem('role');
    const token = localStorage.getItem('accessToken');

    if (!token || role !== 'TUTOR') {
      this.router.navigate(['/login']);
      return;
    }

    this.tutorName = localStorage.getItem('tutorName') || '';

    this.bookingService.getAll().subscribe({
      next: (data) => {
        this.bookings = data.filter((booking: any) => {
          return booking.tutorName?.trim() === this.tutorName.trim();
        });
      },
    });
  }

  acceptBooking(id: string): void {
  this.bookingService.update(id, {
    status: 'CONFIRMEE',
    refusalReason: null,
  }).subscribe({
    next: () => {
  alert('Réponse envoyée à l’étudiant');
  this.ngOnInit();
},
  });
}

refuseBooking(id: string): void {
  const reason = prompt('Motif du refus :');

  if (!reason) {
    return;
  }

  this.bookingService.update(id, {
    status: 'REFUSEE',
    refusalReason: reason,
  }).subscribe({
    next: () => {
  alert('Réponse envoyée à l’étudiant');
  this.ngOnInit();
},
  });
}


getBookingDate(booking: any): string {
  return new Date(booking.lessonDate).toLocaleDateString('fr-FR');
}
}