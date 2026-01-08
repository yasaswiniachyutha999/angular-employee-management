import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="detail-container">
      <div class="loading" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading employee details...</p>
      </div>

      <div class="error-message" *ngIf="errorMessage">
        <span class="error-icon">⚠️</span>
        {{ errorMessage }}
        <a routerLink="/" class="back-link">Back to List</a>
      </div>

      <div class="detail-card" *ngIf="!loading && employee && !errorMessage">
        <div class="card-header">
          <div class="avatar">{{ getInitials() }}</div>
          <div class="employee-name">
            <h1>{{ employee.firstName }} {{ employee.lastName }}</h1>
            <p class="position">{{ employee.position }}</p>
          </div>
        </div>

        <div class="card-body">
          <div class="info-section">
            <h2 class="section-title">
              <span class="section-icon">📋</span>
              Personal Information
            </h2>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">📧 Email</span>
                <span class="info-value">{{ employee.email }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">📱 Phone</span>
                <span class="info-value">{{ employee.phone }}</span>
              </div>
            </div>
          </div>

          <div class="info-section">
            <h2 class="section-title">
              <span class="section-icon">💼</span>
              Employment Details
            </h2>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">🏢 Department</span>
                <span class="info-value department-badge">{{ employee.department }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">👔 Position</span>
                <span class="info-value">{{ employee.position }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">💰 Salary</span>
                <span class="info-value salary">\${{ employee.salary | number }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">📅 Hire Date</span>
                <span class="info-value">{{ employee.hireDate | date:'longDate' }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="card-actions">
          <a routerLink="/" class="btn btn-back">
            <span class="btn-icon">←</span>
            Back to List
          </a>
          <a [routerLink]="['/edit', employee.id]" class="btn btn-edit">
            <span class="btn-icon">✏️</span>
            Edit Employee
          </a>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .detail-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }

    .loading {
      text-align: center;
      padding: 4rem;
      color: #666;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #e0e0e0;
      border-top-color: #1e3a5f;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error-message {
      background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
      color: #c62828;
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(198, 40, 40, 0.2);
    }

    .error-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 1rem;
    }

    .back-link {
      display: inline-block;
      margin-top: 1rem;
      color: #1e3a5f;
      text-decoration: none;
      font-weight: 600;
    }

    .detail-card {
      background: white;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .card-header {
      background: linear-gradient(135deg, #1e3a5f 0%, #0d2137 100%);
      color: white;
      padding: 2.5rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.5rem;
      font-weight: 700;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .employee-name h1 {
      margin: 0;
      font-size: 2rem;
    }

    .employee-name .position {
      margin: 0.5rem 0 0;
      opacity: 0.8;
      font-size: 1.1rem;
    }

    .card-body {
      padding: 2rem;
    }

    .info-section {
      margin-bottom: 2rem;
    }

    .info-section:last-child {
      margin-bottom: 0;
    }

    .section-title {
      font-size: 1.25rem;
      color: #1e3a5f;
      margin: 0 0 1.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding-bottom: 0.75rem;
      border-bottom: 2px solid #e0e0e0;
    }

    .section-icon {
      font-size: 1.25rem;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.25rem;
    }

    .info-item {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      padding: 1.25rem;
      border-radius: 12px;
    }

    .info-label {
      display: block;
      font-size: 0.85rem;
      color: #666;
      margin-bottom: 0.5rem;
    }

    .info-value {
      display: block;
      font-size: 1.1rem;
      font-weight: 600;
      color: #1e3a5f;
    }

    .department-badge {
      display: inline-block;
      padding: 0.35rem 0.75rem;
      background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
      color: #2e7d32;
      border-radius: 20px;
    }

    .salary {
      color: #2e7d32;
      font-size: 1.25rem;
    }

    .card-actions {
      display: flex;
      justify-content: space-between;
      padding: 1.5rem 2rem;
      background: #f8f9fa;
      border-top: 1px solid #eee;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.875rem 1.5rem;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-back {
      background: white;
      color: #666;
      border: 2px solid #e0e0e0;
    }

    .btn-back:hover {
      background: #f5f5f5;
      border-color: #bbb;
    }

    .btn-edit {
      background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
      color: white;
    }

    .btn-edit:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
    }

    .btn-icon {
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .detail-container {
        padding: 1rem;
      }

      .card-header {
        flex-direction: column;
        text-align: center;
        padding: 2rem 1.5rem;
      }

      .avatar {
        width: 80px;
        height: 80px;
        font-size: 2rem;
      }

      .employee-name h1 {
        font-size: 1.5rem;
      }

      .card-body {
        padding: 1.5rem;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }

      .card-actions {
        flex-direction: column;
        gap: 1rem;
        padding: 1.5rem;
      }

      .btn {
        justify-content: center;
      }
    }
  `]
})
export class EmployeeDetailComponent implements OnInit {
    employee: Employee | null = null;
    loading = true;
    errorMessage = '';

    constructor(
        private employeeService: EmployeeService,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.employeeService.getEmployee(+id).subscribe({
                next: (data) => {
                    this.employee = data;
                    this.loading = false;
                },
                error: (err) => {
                    this.errorMessage = 'Employee not found or failed to load.';
                    this.loading = false;
                    console.error('Error loading employee:', err);
                }
            });
        }
    }

    getInitials(): string {
        if (this.employee) {
            return (this.employee.firstName[0] + this.employee.lastName[0]).toUpperCase();
        }
        return '';
    }
}
