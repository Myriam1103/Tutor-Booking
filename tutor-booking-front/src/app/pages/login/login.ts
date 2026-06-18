import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);

  role = 'STUDENT';

  email = '';
  password = '';
  tutorName = '';

  message = '';

  tutors = [
    'Ahmed Benali',
    'Sarah Dupont',
    'Nicolas Martin',
    'Karim El Amrani',
    'Julie Bernard',
    'Laura Simon',
    'Yassine Haddad',
    'Emma Johnson',
    'Thomas Brown',
    'Sophie Lambert',
    'Mehdi Rahmani',
  ];

  login() {
    if (this.role === 'TUTOR') {
      this.loginTutor();
      return;
    }

    this.loginStudent();
  }

  loginStudent() {
    localStorage.clear();
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.message = 'Connexion réussie';

        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('firstname', response.user.firstname);
        localStorage.setItem('lastname', response.user.lastname);
        localStorage.setItem('role', 'STUDENT');

        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        this.message = 'Erreur de connexion';
        console.error('Erreur de connexion', error);
      },
    });
  }

  loginTutor() {
    localStorage.clear();
    if (!this.tutorName) {
      this.message = 'Veuillez choisir un tuteur';
      return;
    }

    if (this.password !== 'tuteur123') {
      this.message = 'Mot de passe tuteur incorrect';
      return;
    }

    const parts = this.tutorName.split(' ');

    localStorage.setItem('accessToken', 'tutor-token');
    localStorage.setItem('firstname', parts[0]);
    localStorage.setItem('lastname', parts.slice(1).join(' '));
    localStorage.setItem('role', 'TUTOR');
    localStorage.setItem('tutorName', this.tutorName);

    this.router.navigate(['/tutor-dashboard']);
  }
}