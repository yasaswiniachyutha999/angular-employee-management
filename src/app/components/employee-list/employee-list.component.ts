import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="employee-list-container">
      <div class="header">
        <h1 class="page-title">
          <span class="title-icon">👥</span>
          Employee Directory
        </h1>
        <p class="subtitle">Manage your team members efficiently</p>
      </div>

      <div class="loading" *ngIf="loading">
        <div class="spinner"></div>
        <p>Loading employees...</p>
      </div>

      <div class="error-message" *ngIf="errorMessage">
        <span class="error-icon">⚠️</span>
        {{ errorMessage }}
      </div>

      <div class="stats-bar" *ngIf="!loading && employees.length > 0">
        <div class="stat-item">
          <span class="stat-value">{{ employees.length }}</span>
          <span class="stat-label">Total Employees</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ getDepartmentCount() }}</span>
          <span class="stat-label">Departments</span>
        </div>
      </div>

      <div class="table-wrapper" *ngIf="!loading && employees.length > 0">
        <table class="employee-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Position</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let employee of employees" class="employee-row">
              <td class="employee-info">
                <div class="avatar">{{ getInitials(employee) }}</div>
                <div class="name-email">
                  <span class="name">{{ employee.firstName }} {{ employee.lastName }}</span>
                  <span class="email">{{ employee.email }}</span>
                </div>
              </td>
              <td>
                <span class="department-badge">{{ employee.department }}</span>
              </td>
              <td>{{ employee.position }}</td>
              <td>{{ employee.phone }}</td>
              <td class="actions">
                <a [routerLink]="['/view', employee.id]" class="btn btn-view" title="View Details">
                  👁️
                </a>
                <a [routerLink]="['/edit', employee.id]" class="btn btn-edit" title="Edit">
                  ✏️
                </a>
                <button (click)="deleteEmployee(employee)" class="btn btn-delete" title="Delete">
                  🗑️
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" *ngIf="!loading && employees.length === 0 && !errorMessage">
        <span class="empty-icon">📭</span>
        <h2>No Employees Found</h2>
        <p>Get started by adding your first employee</p>
        <a routerLink="/add" class="btn-primary">Add Employee</a>
      </div>
    </div>
  `,
    styles: [`
    .employee-list-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 2rem;
    }

    .header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .page-title {
      font-size: 2.5rem;
      color: #1e3a5f;
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }

    .title-icon {
      font-size: 2.5rem;
    }

    .subtitle {
      color: #666;
      margin-top: 0.5rem;
      font-size: 1.1rem;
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
      padding: 1rem 1.5rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 2rem;
      box-shadow: 0 4px 15px rgba(198, 40, 40, 0.2);
    }

    .error-icon {
      font-size: 1.5rem;
    }

    .stats-bar {
      display: flex;
      gap: 2rem;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .stat-item {
      background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
      padding: 1.5rem 2.5rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(30, 58, 95, 0.1);
    }

    .stat-value {
      display: block;
      font-size: 2.5rem;
      font-weight: 700;
      color: #1e3a5f;
    }

    .stat-label {
      color: #666;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .table-wrapper {
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .employee-table {
      width: 100%;
      border-collapse: collapse;
    }

    .employee-table th {
      background: linear-gradient(135deg, #1e3a5f 0%, #0d2137 100%);
      color: white;
      padding: 1.25rem 1rem;
      text-align: left;
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 1px;
    }

    .employee-table td {
      padding: 1rem;
      border-bottom: 1px solid #eee;
      vertical-align: middle;
    }

    .employee-row {
      transition: all 0.3s ease;
    }

    .employee-row:hover {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      transform: scale(1.01);
    }

    .employee-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1rem;
      box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
    }

    .name-email {
      display: flex;
      flex-direction: column;
    }

    .name {
      font-weight: 600;
      color: #1e3a5f;
    }

    .email {
      font-size: 0.85rem;
      color: #888;
    }

    .department-badge {
      display: inline-block;
      padding: 0.35rem 0.75rem;
      background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
      color: #2e7d32;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .btn-view {
      background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
    }

    .btn-view:hover {
      background: linear-gradient(135deg, #bbdefb 0%, #90caf9 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
    }

    .btn-edit {
      background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
    }

    .btn-edit:hover {
      background: linear-gradient(135deg, #ffe0b2 0%, #ffcc80 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
    }

    .btn-delete {
      background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
    }

    .btn-delete:hover {
      background: linear-gradient(135deg, #ffcdd2 0%, #ef9a9a 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(244, 67, 54, 0.3);
    }

    .empty-state {
      text-align: center;
      padding: 4rem;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 16px;
    }

    .empty-icon {
      font-size: 5rem;
      display: block;
      margin-bottom: 1rem;
    }

    .empty-state h2 {
      color: #1e3a5f;
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: #666;
      margin-bottom: 1.5rem;
    }

    .btn-primary {
      display: inline-block;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
    }

    @media (max-width: 992px) {
      .employee-table th:nth-child(4),
      .employee-table td:nth-child(4) {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .employee-list-container {
        padding: 1rem;
      }

      .page-title {
        font-size: 1.75rem;
      }

      .stats-bar {
        flex-direction: column;
        gap: 1rem;
      }

      .stat-item {
        padding: 1rem 1.5rem;
      }

      .employee-table th,
      .employee-table td {
        padding: 0.75rem 0.5rem;
        font-size: 0.9rem;
      }

      .avatar {
        width: 40px;
        height: 40px;
        font-size: 0.9rem;
      }

      .employee-table th:nth-child(3),
      .employee-table td:nth-child(3) {
        display: none;
      }
    }
  `]
})
export class EmployeeListComponent implements OnInit {
    employees: Employee[] = [];
    loading = true;
    errorMessage = '';

    constructor(private employeeService: EmployeeService) { }

    ngOnInit(): void {
        this.loadEmployees();
    }

    loadEmployees(): void {
        this.loading = true;
        this.employeeService.getEmployees().subscribe({
            next: (data) => {
                this.employees = data;
                this.loading = false;
            },
            error: (err) => {
                this.errorMessage = 'Failed to load employees. Please ensure the API server is running.';
                this.loading = false;
                console.error('Error loading employees:', err);
            }
        });
    }

    getInitials(employee: Employee): string {
        return (employee.firstName[0] + employee.lastName[0]).toUpperCase();
    }

    getDepartmentCount(): number {
        return new Set(this.employees.map(e => e.department)).size;
    }

    deleteEmployee(employee: Employee): void {
        if (confirm(`Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`)) {
            this.employeeService.deleteEmployee(employee.id!).subscribe({
                next: () => {
                    this.employees = this.employees.filter(e => e.id !== employee.id);
                },
                error: (err) => {
                    this.errorMessage = 'Failed to delete employee. Please try again.';
                    console.error('Error deleting employee:', err);
                }
            });
        }
    }
}
