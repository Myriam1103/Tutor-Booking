import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Booking } from '../../services/booking';

@Component
({
  selector: 'app-bookings',
  imports: [FormsModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.scss',
})

export class Bookings implements OnInit 
{

  availableTimes = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',];

  get availableTimeSlots(): string[] 
  {
    if (!this.subject || !this.tutorName || !this.lessonDate) 
    {
      return [];
    }

  return this.availableTimes.filter((time) => {
    return !this.bookings.some((booking) => {
      console.log(
        'Comparaison',
        booking.subject,
        this.subject,
        booking.tutorName,
        this.tutorName,
        this.getBookingDate(booking),
        this.lessonDate,
        booking.lessonTime,
        time
      );

      return (
        booking.subject === this.subject &&
        booking.tutorName === this.tutorName &&
        this.getBookingDate(booking) === this.lessonDate &&
        booking.lessonTime === time
      );
    });
  });
}

  tutorsBySubject: any = 
  {
  Maths: ['Ahmed Benali', 'Sarah Dupont', 'Nicolas Martin'],
  Physique: ['Karim El Amrani', 'Julie Bernard'],
  Chimie: ['Laura Simon', 'Yassine Haddad'],
  Anglais: ['Emma Johnson', 'Thomas Brown'],
  Comptabilité: ['Sophie Lambert', 'Mehdi Rahmani'],
  };

get availableTutors(): string[] {
  return this.subject ? this.tutorsBySubject[this.subject] : [];
}
  private readonly bookingService = inject(Booking);
  private readonly router = inject(Router);

  bookings: any[] = [];

  studentName = '';
  tutorName = '';
  subject = '';
  lessonDate = '';
  message = '';
  lessonTime = '';

  ngOnInit(): void 
  {
    const token = localStorage.getItem('accessToken');

    const role = localStorage.getItem('role');

    if (role === 'TUTOR') 
    {
      this.router.navigate(['/tutor-dashboard']);
      return;
    }

    if (!token) 
    {
      this.router.navigate(['/login']);
      return;
    }

    this.studentName =`${localStorage.getItem('firstname') || ''} ${localStorage.getItem('lastname') || ''}`;
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getAll().subscribe({
      next: (data) => {
        this.bookings = data;
      },
      error: () => {
        this.message = 'Erreur lors du chargement des réservations';
      },
    });
  }

  createBooking(): void 
  {

    const selectedDateTime = new Date(`${this.lessonDate}T${this.lessonTime}`);

  if (selectedDateTime < new Date()) 
  {
    this.message = 'Impossible de réserver une date passée';
    return;
  }

  const alreadyUsed = this.bookings.some((booking) => 
  {
    return (booking.subject === this.subject && booking.tutorName === this.tutorName && this.getBookingDate(booking) === this.lessonDate && booking.lessonTime === this.lessonTime);
  });

  if (alreadyUsed) 
  {
    this.message = 'Ce créneau est déjà réservé';
    return;
  }
  const payload = 
  {
    studentName: this.studentName,
    tutorName: this.tutorName,
    subject: this.subject,
    lessonDate: this.lessonDate,
    lessonTime: this.lessonTime,
  };

  this.bookingService.create(payload).subscribe({
    next: () => {
      this.message = 'Réservation créée avec succès';

      this.tutorName = '';
      this.subject = '';
      this.lessonDate = '';
      this.lessonTime = '';

      this.loadBookings();
      this.router.navigate(['/dashboard']); // pour être dirigé direct vers le dashboard car j'ai un beug je dois cliquer 2 fois
    },

    error: (error) => {
  this.message =
    error?.error?.message || 'Erreur lors de la création de la réservation';
},
  });

}

deleteBooking(id: string): void {
  const confirmed = confirm('Êtes-vous sûr de vouloir supprimer cette réservation ?');

  if (!confirmed) {
    return;
  }

  this.bookingService.delete(id).subscribe({
    next: () => {
      this.message = 'Réservation supprimée avec succès';
      this.loadBookings();
    },
    error: () => {
      this.message = 'Erreur lors de la suppression';
    },
  });
}

                                                            // Date de réservation 
getBookingDate(booking: any): string {
  if (typeof booking.lessonDate === 'string') {
    return booking.lessonDate.substring(0, 10);
  }

  return new Date(booking.lessonDate).toISOString().substring(0, 10);
}


}
