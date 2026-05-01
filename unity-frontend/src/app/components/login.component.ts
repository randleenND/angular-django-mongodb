import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  template: `
    <div class="login-shell">

      <div class="login-card">

        <!-- Brand Header -->
        <div class="brand">
          <span class="brand-icon">🌐</span>
          <h1 class="brand-name">Unity Relief</h1>
          <p class="brand-sub">Coordinating Society Assistance in Critical Times</p>
        </div>

        <div class="divider"></div>

        <p class="section-label">SECURE DASHBOARD ACCESS</p>

        <!-- Form -->
        <form (ngSubmit)="onLogin()" #loginForm="ngForm">

          <div class="input-group">
            <label>Email Address</label>
            <div class="input-wrap">
              <span class="material-icons input-icon">mail_outline</span>
              <input
                type="email"
                name="email"
                [(ngModel)]="loginData.email"
                required
                placeholder="name@unityrelief.org"
              />
            </div>
          </div>

          <div class="input-group">
            <label>Password</label>
            <div class="input-wrap">
              <span class="material-icons input-icon">lock_outline</span>
              <input
                type="password"
                name="password"
                [(ngModel)]="loginData.password"
                required
                placeholder="••••••••"
              />
            </div>
          </div>

          <div *ngIf="errorMessage" class="error-msg">
            <span class="material-icons error-icon">error_outline</span>
            {{ errorMessage }}
          </div>

          <button type="submit" [disabled]="!loginForm.valid || isLoading" class="submit-btn">
            <span class="material-icons btn-icon">login</span>
            {{ isLoading ? 'Signing in…' : 'Login to System' }}
          </button>

        </form>

      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    :host {
      display: block;
      font-family: 'DM Sans', sans-serif;
    }

    /* ── Shell ── */
    .login-shell {
      min-height: 100vh;
      background: #f0f4f8;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }

    /* ── Card ── */
    .login-card {
      background: #e8f4fd;
      border: 1.5px solid #bbdefb;
      border-radius: 20px;
      padding: 40px 36px 36px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 4px 24px rgba(30, 90, 160, 0.1);
    }

    /* ── Brand ── */
    .brand {
      text-align: center;
      margin-bottom: 20px;
    }

    .brand-icon { font-size: 2rem; display: block; margin-bottom: 8px; }

    .brand-name {
      font-size: 1.9rem;
      font-weight: 700;
      color: #1a237e;
      letter-spacing: -0.4px;
    }

    .brand-sub {
      font-size: 0.85rem;
      color: #607d8b;
      margin-top: 4px;
      line-height: 1.4;
    }

    /* ── Divider ── */
    .divider {
      height: 2px;
      background: linear-gradient(90deg, #4caf50, #81c784, transparent);
      border-radius: 2px;
      margin: 0 0 18px;
    }

    /* ── Section Label ── */
    .section-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #90a4ae;
      margin-bottom: 22px;
      text-align: center;
    }

    /* ── Inputs ── */
    .input-group {
      margin-bottom: 18px;
    }

    label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      color: #1a237e;
      margin-bottom: 7px;
    }

    .input-wrap {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #90a4ae;
      font-size: 20px;
      pointer-events: none;
    }

    input {
      width: 100%;
      padding: 11px 14px 11px 42px;
      border: 1.5px solid #bbdefb;
      border-radius: 10px;
      font-size: 0.95rem;
      font-family: 'DM Sans', sans-serif;
      background: rgba(255, 255, 255, 0.7);
      color: #1a237e;
      outline: none;
      transition: border-color 0.2s, background 0.2s;
    }

    input::placeholder { color: #b0bec5; }

    input:focus {
      border-color: #4caf50;
      background: #fff;
    }

    /* ── Error ── */
    .error-msg {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(229, 57, 53, 0.1);
      border: 1px solid #ffcdd2;
      color: #c62828;
      padding: 10px 14px;
      border-radius: 10px;
      font-size: 0.875rem;
      margin-bottom: 16px;
    }

    .error-icon { font-size: 18px; flex-shrink: 0; }

    /* ── Submit Button ── */
    .submit-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 12px 16px;
      background: #1e88e5;
      color: #fff;
      border: none;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 6px;
      transition: background 0.18s, transform 0.12s;
    }

    .submit-btn:hover:not(:disabled) {
      background: #1565c0;
      transform: scale(1.02);
    }

    .submit-btn:disabled {
      background: #b0bec5;
      cursor: not-allowed;
      transform: none;
    }

    .btn-icon { font-size: 20px; }

    /* ── Material Icons ── */
    .material-icons {
      font-family: 'Material Icons' !important;
      font-weight: normal;
      font-style: normal;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
    }

    @media (max-width: 480px) {
      .login-card { padding: 32px 20px 28px; }
      .brand-name { font-size: 1.6rem; }
    }
  `]
})
export class LoginComponent {
  loginData = { email: '', password: '' };
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private http: HttpClient, private router: Router) { }

  onLogin() {
    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      username: this.loginData.email,
      password: this.loginData.password
    };

    this.http.post('http://127.0.0.1:8000/api/login/', payload).subscribe({
      next: (res: any) => {
        localStorage.setItem('access', res.access);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error("UnityRelief Login Error:", err);
        this.errorMessage = "Login failed. Please check your credentials.";
        this.isLoading = false;
      }
    });
  }
}