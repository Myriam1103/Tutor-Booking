import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';

@Component
({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})

export class Register 
{
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);

  firstname = '';
  lastname = '';
  email = '';
  password = '';
  readonly role = 'STUDENT';
  message = '';

  register() 
{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(this.email)) 
    {
      this.message = "L'adresse email n'est pas valide";
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*\d).{6,}$/;

    if (!passwordRegex.test(this.password)) 
    {
      this.message = 'Le mot de passe doit contenir au moins 6 caractères, une majuscule, un chiffre et un caractère spécial';
      return;
    }

      this.authService.register(
      this.firstname,
      this.lastname,
      this.email,
      this.password,
      this.role
      ).subscribe({
      next: () => 
      {
        this.message = 'Inscription réussie';
        this.router.navigate(['/login']);
      },
      error: () => 
      {
        this.message = 'Erreur lors de l’inscription';
      },
    });
  }

}