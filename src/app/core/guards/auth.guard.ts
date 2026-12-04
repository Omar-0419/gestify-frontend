import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'
import { AuthService } from '../services/auth.service'

export const authGuard: CanActivateFn = () => {
    const auth = inject(AuthService)
    return auth.isLoggedIn() || inject(Router).createUrlTree(['/login'])
}

export const guestGuard: CanActivateFn = () => {
    const auth = inject(AuthService)
    return !auth.isLoggedIn() || inject(Router).createUrlTree(['/'])
}

export const adminGuard: CanActivateFn = () => {
    const auth = inject(AuthService)
    return auth.isAdmin() || inject(Router).createUrlTree(['/'])
}
