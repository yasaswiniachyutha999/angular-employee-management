import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    template: `
    <div class="form-container">
      <div class="form-card">
        <div class="form-header">
          <h1 class="form-title">
            <span class="title-icon">{{ isEditMode ? '✏️' : '➕' }}</span>
            {{ isEditMode ? 'Edit Employee' : 'Add New Employee' }}
          </h1>
          <p class="form-subtitle">{{ isEditMode ? 'Update employee information' : 'Fill in the details to add a new team member' }}</p>
        </div>

        <div class="loading" *ngIf="loading">
          <div class="spinner"></div>
          <p>Loading employee data...</p>
        </div>

        <form *ngIf="!loading" (ngSubmit)="onSubmit()" #employeeForm="ngForm" class="employee-form">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                [(ngModel)]="employee.firstName"
                required
                minlength="2"
                #firstName="ngModel"
                [class.invalid]="firstName.invalid && firstName.touched"
                placeholder="Enter first name"
              />
              <span class="error-text" *ngIf="firstName.invalid && firstName.touched">
                First name is required (min 2 characters)
              </span>
            </div>

            <div class="form-group">
              <label for="lastName">Last Name *</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                [(ngModel)]="employee.lastName"
                required
                minlength="2"
                #lastName="ngModel"
                [class.invalid]="lastName.invalid && lastName.touched"
                placeholder="Enter last name"
              />
              <span class="error-text" *ngIf="lastName.invalid && lastName.touched">
                Last name is required (min 2 characters)
              </span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="employee.email"
                required
                email
                #emailField="ngModel"
                [class.invalid]="emailField.invalid && emailField.touched"
                placeholder="email@company.com"
              />
              <span class="error-text" *ngIf="emailField.invalid && emailField.touched">
                Please enter a valid email address
              </span>
            </div>

            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                [(ngModel)]="employee.phone"
                required
                #phone="ngModel"
                [class.invalid]="phone.invalid && phone.touched"
                placeholder="555-0100"
              />
              <span class="error-text" *ngIf="phone.invalid && phone.touched">
                Phone number is required
              </span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="department">Department *</label>
              <select
                id="department"
                name="department"
                [(ngModel)]="employee.department"
                required
                #department="ngModel"
                [class.invalid]="department.invalid && department.touched"
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="Sales">Sales</option>
                <option value="Operations">Operations</option>
                <option value="IT">IT</option>
              </select>
              <span class="error-text" *ngIf="department.invalid && department.touched">
                Please select a department
              </span>
            </div>

            <div class="form-group">
              <label for="position">Position *</label>
              <input
                type="text"
                id="position"
                name="position"
                [(ngModel)]="employee.position"
                required
                #position="ngModel"
                [class.invalid]="position.invalid && position.touched"
                placeholder="e.g. Software Developer"
              />
              <span class="error-text" *ngIf="position.invalid && position.touched">
                Position is required
              </span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="salary">Salary *</label>
              <input
                type="number"
                id="salary"
                name="salary"
                [(ngModel)]="employee.salary"
                required
                min="0"
                #salary="ngModel"
                [class.invalid]="salary.invalid && salary.touched"
                placeholder="e.g. 75000"
              />
              <span class="error-text" *ngIf="salary.invalid && salary.touched">
                Please enter a valid salary
              </span>
            </div>

            <div class="form-group">
              <label for="hireDate">Hire Date *</label>
              <input
                type="date"
                id="hireDate"
                name="hireDate"
                [(ngModel)]="employee.hireDate"
                required
                #hireDate="ngModel"
                [class.invalid]="hireDate.invalid && hireDate.touched"
              />
              <span class="error-text" *ngIf="hireDate.invalid && hireDate.touched">
                Hire date is required
              </span>
            </div>
          </div>

          <div class="error-message" *ngIf="errorMessage">
            <span class="error-icon">⚠️</span>
            {{ errorMessage }}
          </div>

          <div class="form-actions">
            <a routerLink="/" class="btn-cancel">Cancel</a>
            <button type="submit" class="btn-submit" [disabled]="employeeForm.invalid || submitting">
              <span class="btn-icon">{{ submitting ? '⏳' : (isEditMode ? '💾' : '➕') }}</span>
              {{ submitting ? 'Saving...' : (isEditMode ? 'Update Employee' : 'Add Employee') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .form-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }

    .form-card {
      background: white;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .form-header {
      background: linear-gradient(135deg, #1e3a5f 0%, #0d2137 100%);
      color: white;
      padding: 2rem;
      text-align: center;
    }

    .form-title {
      font-size: 2rem;
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }

    .title-icon {
      font-size: 2rem;
    }

    .form-subtitle {
      margin: 0.5rem 0 0;
      opacity: 0.8;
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

    .employee-form {
      padding: 2rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: 600;
      color: #1e3a5f;
      margin-bottom: 0.5rem;
      font-size: 0.95rem;
    }

    .form-group input,
    .form-group select {
      padding: 0.875rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: #fafafa;
    }

    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #1e3a5f;
      background: white;
      box-shadow: 0 0 0 4px rgba(30, 58, 95, 0.1);
    }

    .form-group input.invalid,
    .form-group select.invalid {
      border-color: #f44336;
      background: #fff5f5;
    }

    .form-group input::placeholder {
      color: #aaa;
    }

    .error-text {
      color: #f44336;
      font-size: 0.85rem;
      margin-top: 0.35rem;
    }

    .error-message {
      background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
      color: #c62828;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .error-icon {
      font-size: 1.5rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid #eee;
    }

    .btn-cancel {
      padding: 1rem 2rem;
      background: #f5f5f5;
      color: #666;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-cancel:hover {
      background: #e0e0e0;
    }

    .btn-submit {
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
    }

    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
    }

    .btn-submit:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-icon {
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .form-container {
        padding: 1rem;
      }

      .form-row {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .form-header {
        padding: 1.5rem;
      }

      .form-title {
        font-size: 1.5rem;
      }

      .employee-form {
        padding: 1.5rem;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn-cancel,
      .btn-submit {
        text-align: center;
        justify-content: center;
      }
    }
  `]
})
export class EmployeeFormComponent implements OnInit {
    employee: Employee = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        position: '',
        salary: 0,
        hireDate: ''
    };

    isEditMode = false;
    loading = false;
    submitting = false;
    errorMessage = '';

    constructor(
        private employeeService: EmployeeService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.loading = true;
            this.employeeService.getEmployee(+id).subscribe({
                next: (data) => {
                    this.employee = data;
                    this.loading = false;
                },
                error: (err) => {
                    this.errorMessage = 'Failed to load employee data.';
                    this.loading = false;
                    console.error('Error loading employee:', err);
                }
            });
        }
    }

    onSubmit(): void {
        this.submitting = true;
        this.errorMessage = '';

        const operation = this.isEditMode
            ? this.employeeService.updateEmployee(this.employee)
            : this.employeeService.addEmployee(this.employee);

        operation.subscribe({
            next: () => {
                this.router.navigate(['/']);
            },
            error: (err) => {
                this.errorMessage = `Failed to ${this.isEditMode ? 'update' : 'add'} employee. Please try again.`;
                this.submitting = false;
                console.error('Error saving employee:', err);
            }
        });
    }
}
