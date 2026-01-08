import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <nav class="navbar">
      <div class="navbar-container">
        <a routerLink="/" class="navbar-brand">
          <span class="brand-icon">👥</span>
          <span class="brand-text">Employee Manager</span>
        </a>
        <ul class="navbar-nav">
          <li class="nav-item">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">
              <span class="nav-icon">📋</span>
              Employees
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/add" routerLinkActive="active" class="nav-link add-btn">
              <span class="nav-icon">➕</span>
              Add Employee
            </a>
          </li>
        </ul>
      </div>
    </nav>
  `,
    styles: [`
    .navbar {
      background: linear-gradient(135deg, #1e3a5f 0%, #0d2137 100%);
      padding: 1rem 2rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .navbar-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
      color: white;
      font-size: 1.5rem;
      font-weight: 700;
      transition: transform 0.3s ease;
    }

    .navbar-brand:hover {
      transform: scale(1.02);
    }

    .brand-icon {
      font-size: 2rem;
    }

    .brand-text {
      background: linear-gradient(90deg, #fff, #64b5f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .navbar-nav {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 1rem;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      text-decoration: none;
      color: rgba(255, 255, 255, 0.85);
      border-radius: 8px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .nav-link:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      transform: translateY(-2px);
    }

    .nav-link.active {
      background: rgba(100, 181, 246, 0.2);
      color: #64b5f6;
    }

    .add-btn {
      background: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
      color: white !important;
    }

    .add-btn:hover {
      background: linear-gradient(135deg, #66bb6a 0%, #388e3c 100%);
      box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
    }

    .nav-icon {
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .navbar {
        padding: 1rem;
      }

      .navbar-container {
        flex-direction: column;
        gap: 1rem;
      }

      .navbar-brand {
        font-size: 1.25rem;
      }

      .brand-icon {
        font-size: 1.5rem;
      }

      .nav-link {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
      }
    }
  `]
})
export class NavbarComponent { }
