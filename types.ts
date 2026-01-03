
export enum UserRole {
  ADMIN = 'ADMIN',
  EMPLOYEE = 'EMPLOYEE'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  HALF_DAY = 'HALF_DAY',
  LEAVE = 'LEAVE'
}

export enum LeaveType {
  PAID = 'PAID',
  SICK = 'SICK',
  UNPAID = 'UNPAID'
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum OnboardingTaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED'
}

export interface OnboardingTask {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: OnboardingTaskStatus;
  dueDate: string;
  category: 'DOCUMENT' | 'TRAINING' | 'SETUP';
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: 'PUBLIC' | 'COMPANY';
}

export interface User {
  id: string;
  employeeId: string;
  email: string;
  name: string;
  role: UserRole;
  address: string;
  phone: string;
  profilePic: string;
  department: string;
  joinDate: string;
  baseSalary: number;
  password?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Attendance {
  id: string;
  userId: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  status: AttendanceStatus;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  adminComment?: string;
  userName?: string; // For admin view
}

export interface Payroll {
  id: string;
  userId: string;
  month: string;
  year: number;
  baseSalary: number;
  bonus: number;
  deductions: number;
  netPay: number;
  status: 'PAID' | 'PENDING';
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  attendance: Attendance[];
  leaves: LeaveRequest[];
  payrolls: Payroll[];
  onboardingTasks: OnboardingTask[];
  holidays: Holiday[];
}
