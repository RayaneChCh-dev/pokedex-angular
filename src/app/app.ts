import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { SplashScreenComponent } from './shared/components/splash-screen.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SplashScreenComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokedex-b3');

  constructor(private auth: AuthService, private router: Router) {}
  
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  goToCompare() {
    this.router.navigate(['/pokemon/compare']);
  }

  isLoggedIn() {
    return this.auth.isLoggedIn();
  }
}