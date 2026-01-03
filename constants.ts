
import { UserRole, User, Holiday } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    email: 'admin@dayflow.com',
    name: 'Sarah Chen',
    role: UserRole.ADMIN,
    address: '123 Tech Park, San Francisco',
    phone: '+1 555-0101',
    profilePic: 'https://picsum.photos/seed/sarah/200',
    department: 'Human Resources',
    joinDate: '2022-01-15',
    baseSalary: 120000,
    status: 'ACTIVE'
  },
  {
    id: '2',
    employeeId: 'EMP102',
    email: 'john@dayflow.com',
    name: 'John Doe',
    role: UserRole.EMPLOYEE,
    address: '456 Garden Ave, Palo Alto',
    phone: '+1 555-0102',
    profilePic: 'https://picsum.photos/seed/john/200',
    department: 'Engineering',
    joinDate: '2023-03-10',
    baseSalary: 95000,
    status: 'ACTIVE'
  }
];

export const INITIAL_HOLIDAYS: Holiday[] = [
  { id: 'h1', name: 'New Year Day', date: '2024-01-01', type: 'PUBLIC' },
  { id: 'h2', name: 'Independence Day', date: '2024-07-04', type: 'PUBLIC' },
  { id: 'h3', name: 'Founder\'s Day', date: '2024-10-15', type: 'COMPANY' }
];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
