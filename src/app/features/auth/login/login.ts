import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { getErrorMessage } from '../../../core/utils/http-error';


@Component({
  imports: [FormRoot, FormField, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService)
  private readonly router = inject(Router)

  private readonly model = signal({ email: '', password: '' })
  protected readonly error = signal<string | null>(null)

  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Mail is mandatory' })
    email(path.email, { message: 'Enter a valid email' })
    required(path.password, { message: 'Password is mandatory' })
    minLength(path.password, 6, { message: 'minimum 6 characters' }) 
  },
  {
    // Solo se ejecuta si el formulario es válido.
    submission: {
      action: async () => {
        this.error.set(null)
        try{
          await firstValueFrom(this.auth.login(this.model()))
          await this.router.navigate(['/'])
        } catch (err) {
          this.error.set(getErrorMessage(err))
        }
      }
    }
  }


)
}
