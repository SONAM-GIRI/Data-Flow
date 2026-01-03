# Dayflow - Human Resource Management System (HRMS)

**Dayflow** is a digital solution designed to streamline core HR operations, ensuring every workday is perfectly aligned.The system digitizes onboarding, attendance, and payroll workflows through a secure, role-based architecture.

---

## 🛠 Features

### 🔐 Authentication & Authorization
* **Secure Onboarding:** Sign up using Employee ID, Email, and Password.
* **Role-Based Access:** Distinct interfaces for **Admin/HR Officers** and **Employees**.
* **Security:** Mandatory email verification and security rules for passwords.

### 👤 Profile Management
* **Self-Service:** Employees can view job details, salary structures, and documents.
* **Controlled Editing:** Employees can update limited fields like address and phone; Admins have full editing rights.

### 🕒 Attendance Tracking
* **Timekeeping:** Daily and weekly views with check-in/check-out options.
* **Status Tracking:** Automated categorization of Present, Absent, Half-day, and Leave statuses.
* **Visibility:** Admins can monitor attendance records for the entire organization.

### 📅 Leave & Time-Off
* **Applications:** Employees apply for Paid, Sick, or Unpaid leave with custom date ranges and remarks.
* **Workflow:** Admin-side approval/rejection system with real-time record updates.

### 💰 Payroll Management
* **Transparency:** Employees have read-only access to their personal payroll data.
* **Management:** Admins can update salary structures and ensure overall payroll accuracy.

---

## 🏗 System Architecture

### User Permissions Matrix
| Feature | Admin / HR Officer | Employee |
| :--- | :--- | :--- |
| **Profile** | Full Access  | View-only (Limited Edit)  |
| **Attendance** | View All  | View Personal  |
| **Leave** | Approve/Reject | Apply  |
| **Payroll** | Manage All  | Read-only |

---

# Dayflow - Human Resource Management System

<p align="center">
  <img src="./Screenshot 2026-01-03 160032.png" alt="Dayflow Project Banner" width="100%">
  <br>
  <b>Every workday, perfectly aligned.</b>
</p>

[cite_start]Every workday, perfectly aligned. [cite: 2]

## 🏢 System Overview
Dayflow is designed to streamline core HR operations, ensuring every workday is perfectly aligned.

<p align="center">
  <img src="./Screenshot 2026-01-03 160932.png" alt="Architecture Daigram" width="100%">
  <br>
  <b>The system uses a 3-tier architecture to separate user interfaces from the core business logic and database, ensuring secure role-based data isolation.
</b>
</p>

### 🔑 Key Modules
* **Authentication:** Secure Sign In/Up with role-based access.
* **Attendance:** Daily/Weekly tracking with check-in/out.
* **Leave Management:** Full approval workflow for HR.
* **Payroll:** Visibility for employees and control for admins.

---

## 🚀 Future Roadmap
* Integrated email and system notification alerts.
* Analytics dashboards for generating salary slips and attendance reports.

---
*Powered by Dayflow HRMS - Every workday, perfectly aligned.*
