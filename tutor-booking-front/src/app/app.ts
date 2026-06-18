import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tutor-booking-front');

  private readonly router = inject(Router);

  goToDashboard(): void {
    const role = localStorage.getItem('role');

    if (role === 'TUTOR') {
      this.router.navigate(['/tutor-dashboard']);
      return;
    }

    this.router.navigate(['/dashboard']);
  }

  get role(): string {
  return localStorage.getItem('role') || '';
}
}