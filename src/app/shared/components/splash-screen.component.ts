import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-splash-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (showSplash()) {
      <div class="splash-screen" [class.fade-out]="fadeOut()">
        <div class="splash-content">
          <div class="pokeball-loader">
            <div class="pokeball-loader-top"></div>
            <div class="pokeball-loader-middle"></div>
            <div class="pokeball-loader-bottom"></div>
          </div>
          <h1 class="splash-title">Pokédex</h1>
          <p class="splash-subtitle">Chargement...</p>
        </div>
      </div>
    }
  `,
  styles: [`
    .splash-screen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      animation: fadeIn 0.5s ease-in;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .splash-screen.fade-out {
      animation: fadeOut 0.5s ease-out forwards;
    }

    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }

    .splash-content {
      text-align: center;
      color: white;
    }

    .pokeball-loader {
      width: 120px;
      height: 120px;
      margin: 0 auto 30px;
      position: relative;
      animation: bounce 1.5s infinite ease-in-out;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      25% { transform: translateY(-20px) rotate(90deg); }
      50% { transform: translateY(0) rotate(180deg); }
      75% { transform: translateY(-20px) rotate(270deg); }
    }

    .pokeball-loader-top {
      width: 120px;
      height: 60px;
      background: #f44336;
      border-radius: 120px 120px 0 0;
      position: relative;
      box-shadow: inset 0 -5px 10px rgba(0,0,0,0.2);
    }

    .pokeball-loader-middle {
      width: 120px;
      height: 12px;
      background: #333;
      position: relative;
    }

    .pokeball-loader-middle::after {
      content: '';
      position: absolute;
      width: 36px;
      height: 36px;
      background: white;
      border: 6px solid #333;
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
    }

    .pokeball-loader-bottom {
      width: 120px;
      height: 60px;
      background: white;
      border-radius: 0 0 120px 120px;
      box-shadow: inset 0 5px 10px rgba(0,0,0,0.1);
    }

    .splash-title {
      font-size: 48px;
      font-weight: bold;
      margin-bottom: 10px;
      text-shadow: 0 4px 8px rgba(0,0,0,0.2);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .splash-subtitle {
      font-size: 18px;
      opacity: 0.9;
      animation: blink 1.5s infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 0.9; }
      50% { opacity: 0.5; }
    }
  `]
})
export class SplashScreenComponent implements OnInit {
  showSplash = signal(true);
  fadeOut = signal(false);

  ngOnInit() {
    // Show splash for 2.5 seconds
    setTimeout(() => {
      this.fadeOut.set(true);
      // Remove splash after fade out animation
      setTimeout(() => {
        this.showSplash.set(false);
      }, 500);
    }, 2500);
  }
}