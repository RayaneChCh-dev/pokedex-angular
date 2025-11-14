import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="error-code">404</div>
        <h1>Page non trouvée</h1>
        <p>Oups ! Il semble que cette page n'existe pas.</p>
        <div class="pokeball">
          <div class="pokeball-top"></div>
          <div class="pokeball-middle"></div>
          <div class="pokeball-bottom"></div>
        </div>
        <button class="btn-home" (click)="goHome()">
          <i class="material-icons">home</i>
          Retour à l'accueil
        </button>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .not-found-content {
      text-align: center;
      color: white;
    }

    .error-code {
      font-size: 120px;
      font-weight: bold;
      margin-bottom: 20px;
      text-shadow: 0 4px 8px rgba(0,0,0,0.2);
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    h1 {
      font-size: 36px;
      margin-bottom: 15px;
    }

    p {
      font-size: 18px;
      margin-bottom: 30px;
      opacity: 0.9;
    }

    .pokeball {
      width: 100px;
      height: 100px;
      margin: 30px auto;
      position: relative;
      animation: spin 3s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .pokeball-top {
      width: 100px;
      height: 50px;
      background: #f44336;
      border-radius: 100px 100px 0 0;
      position: relative;
    }

    .pokeball-middle {
      width: 100px;
      height: 10px;
      background: #333;
      position: relative;
    }

    .pokeball-middle::after {
      content: '';
      position: absolute;
      width: 30px;
      height: 30px;
      background: white;
      border: 5px solid #333;
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .pokeball-bottom {
      width: 100px;
      height: 50px;
      background: white;
      border-radius: 0 0 100px 100px;
    }

    .btn-home {
      background: white;
      color: #667eea;
      border: none;
      padding: 15px 30px;
      border-radius: 25px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.2s;
      margin-top: 30px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }

    .btn-home:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 8px rgba(0,0,0,0.3);
    }

    .btn-home i {
      font-size: 24px;
    }
  `]
})
export class NotFoundComponent {
  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/pokemon/all']);
  }
}