# Database Schema - RentMojo

## 📊 Overview

This document outlines the complete database schema for the RentMojo employee rental platform. The schema is designed to support all core features including user management, company operations, employee profiles, rental management, payments, and analytics.

## 🗄️ Database Technology

- **Database**: PostgreSQL 14+
- **ORM**: Prisma
- **Migration Tool**: Prisma Migrate
- **Seeding**: Prisma Seed

## 📋 Table Structure

### Core Tables

#### 1. Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role USER_ROLE NOT NULL DEFAULT 'EMPLOYEE',
    status USER_STATUS NOT NULL DEFAULT 'PENDING',
    email_verified BOOLEAN DEFAULT FALSE,
    email_verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMP,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE USER_ROLE AS ENUM ('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_MANAGER', 'EMPLOYEE', 'CLIENT');
CREATE TYPE USER_STATUS AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED', 'DELETED');
```

#### 2. Companies Table
```sql
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    industry VARCHAR(100),
    size COMPANY_SIZE,
    website VARCHAR(255),
    logo_url VARCHAR(500),
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    phone VARCHAR(20),
    verification_status VERIFICATION_STATUS DEFAULT 'PENDING',
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE COMPANY_SIZE AS ENUM ('STARTUP', 'SMALL', 'MEDIUM', 'LARGE', 'ENTERPRISE');
CREATE TYPE VERIFICATION_STATUS AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');
```

#### 3. Employees Table
```sql
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    profile_picture_url VARCHAR(500),
    bio TEXT,
    date_of_birth DATE,
    phone VARCHAR(20),
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    linkedin_url VARCHAR(255),
    github_url VARCHAR(255),
    portfolio_url VARCHAR(255),
    experience_level EXPERIENCE_LEVEL,
    hourly_rate DECIMAL(10,2),
    daily_rate DECIMAL(10,2),
    monthly_rate DECIMAL(10,2),
    currency VARCHAR(3) DEFAULT 'USD',
    availability_status AVAILABILITY_STATUS DEFAULT 'AVAILABLE',
    profile_completion_percentage INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE EXPERIENCE_LEVEL AS ENUM ('JUNIOR', 'MID_LEVEL', 'SENIOR', 'LEAD', 'MANAGER');
CREATE TYPE AVAILABILITY_STATUS AS ENUM ('AVAILABLE', 'BUSY', 'UNAVAILABLE', 'ON_BENCH');
```

#### 4. Skills Table
```sql
CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(100),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 5. Employee Skills Table
```sql
CREATE TABLE employee_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
    proficiency_level PROFICIENCY_LEVEL DEFAULT 'INTERMEDIATE',
    years_of_experience INTEGER,
    is_verified BOOLEAN DEFAULT FALSE,
    verified_by UUID REFERENCES users(id),
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(employee_id, skill_id)
);
```

**Enums**:
```sql
CREATE TYPE PROFICIENCY_LEVEL AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT');
```

#### 6. Work Experience Table
```sql
CREATE TABLE work_experience (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    is_current BOOLEAN DEFAULT FALSE,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 7. Education Table
```sql
CREATE TABLE education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    institution VARCHAR(255) NOT NULL,
    degree VARCHAR(255) NOT NULL,
    field_of_study VARCHAR(255),
    start_date DATE,
    end_date DATE,
    grade VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 8. Certifications Table
```sql
CREATE TABLE certifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    issuing_organization VARCHAR(255),
    issue_date DATE,
    expiry_date DATE,
    credential_id VARCHAR(255),
    credential_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Rental Management Tables

#### 9. Rental Requests Table
```sql
CREATE TABLE rental_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    project_title VARCHAR(255) NOT NULL,
    project_description TEXT,
    required_skills TEXT[],
    duration_weeks INTEGER,
    start_date DATE,
    end_date DATE,
    budget_min DECIMAL(10,2),
    budget_max DECIMAL(10,2),
    location_type LOCATION_TYPE DEFAULT 'REMOTE',
    location_details VARCHAR(255),
    special_requirements TEXT,
    status RENTAL_STATUS DEFAULT 'PENDING',
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE LOCATION_TYPE AS ENUM ('REMOTE', 'ONSITE', 'HYBRID');
CREATE TYPE RENTAL_STATUS AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
```

#### 10. Contracts Table
```sql
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rental_request_id UUID REFERENCES rental_requests(id) ON DELETE CASCADE,
    contract_number VARCHAR(50) UNIQUE NOT NULL,
    terms_and_conditions TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    hourly_rate DECIMAL(10,2),
    total_amount DECIMAL(10,2),
    currency VARCHAR(3) DEFAULT 'USD',
    payment_terms VARCHAR(255),
    status CONTRACT_STATUS DEFAULT 'DRAFT',
    signed_by_client BOOLEAN DEFAULT FALSE,
    signed_by_employee BOOLEAN DEFAULT FALSE,
    signed_by_company BOOLEAN DEFAULT FALSE,
    client_signature_date TIMESTAMP,
    employee_signature_date TIMESTAMP,
    company_signature_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE CONTRACT_STATUS AS ENUM ('DRAFT', 'PENDING_SIGNATURE', 'ACTIVE', 'COMPLETED', 'TERMINATED');
```

### Payment Tables

#### 11. Payments Table
```sql
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
    payment_number VARCHAR(50) UNIQUE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_method PAYMENT_METHOD,
    payment_status PAYMENT_STATUS DEFAULT 'PENDING',
    stripe_payment_intent_id VARCHAR(255),
    stripe_charge_id VARCHAR(255),
    description TEXT,
    due_date DATE,
    paid_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE PAYMENT_METHOD AS ENUM ('CREDIT_CARD', 'BANK_TRANSFER', 'PAYPAL', 'STRIPE');
CREATE TYPE PAYMENT_STATUS AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED');
```

#### 12. Invoices Table
```sql
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID REFERENCES payments(id) ON DELETE CASCADE,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0,
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status INVOICE_STATUS DEFAULT 'DRAFT',
    due_date DATE,
    issued_date DATE,
    paid_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE INVOICE_STATUS AS ENUM ('DRAFT', 'SENT', 'PAID', 'OVERDUE', 'CANCELLED');
```

### Communication Tables

#### 13. Messages Table
```sql
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
    recipient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    rental_request_id UUID REFERENCES rental_requests(id) ON DELETE SET NULL,
    subject VARCHAR(255),
    content TEXT NOT NULL,
    message_type MESSAGE_TYPE DEFAULT 'TEXT',
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE MESSAGE_TYPE AS ENUM ('TEXT', 'FILE', 'SYSTEM');
```

#### 14. Notifications Table
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type NOTIFICATION_TYPE,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    action_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Enums**:
```sql
CREATE TYPE NOTIFICATION_TYPE AS ENUM ('RENTAL_REQUEST', 'PAYMENT', 'CONTRACT', 'SYSTEM', 'MESSAGE');
```

### Review & Rating Tables

#### 15. Reviews Table
```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
    reviewer_id UUID REFERENCES users(id) ON DELETE CASCADE,
    reviewed_id UUID REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Analytics Tables

#### 16. Analytics Events Table
```sql
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type VARCHAR(100) NOT NULL,
    event_data JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 17. Bench Utilization Table
```sql
CREATE TABLE bench_utilization (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    hours_worked DECIMAL(5,2) DEFAULT 0,
    hours_billed DECIMAL(5,2) DEFAULT 0,
    revenue_generated DECIMAL(10,2) DEFAULT 0,
    cost_saved DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(company_id, employee_id, date)
);
```

## 🔗 Relationships

### One-to-One Relationships
- `users` ↔ `companies` (via user_id)
- `users` ↔ `employees` (via user_id)
- `rental_requests` ↔ `contracts` (via rental_request_id)
- `payments` ↔ `invoices` (via payment_id)

### One-to-Many Relationships
- `companies` → `employees`
- `companies` → `rental_requests` (as client)
- `employees` → `work_experience`
- `employees` → `education`
- `employees` → `certifications`
- `employees` → `employee_skills`
- `rental_requests` → `contracts`
- `contracts` → `payments`
- `users` → `messages` (as sender/recipient)
- `users` → `notifications`
- `users` → `reviews` (as reviewer/reviewed)

### Many-to-Many Relationships
- `employees` ↔ `skills` (via employee_skills table)

## 📊 Indexes

### Performance Indexes
```sql
-- Users table
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

-- Companies table
CREATE INDEX idx_companies_user_id ON companies(user_id);
CREATE INDEX idx_companies_verification_status ON companies(verification_status);

-- Employees table
CREATE INDEX idx_employees_user_id ON employees(user_id);
CREATE INDEX idx_employees_company_id ON employees(company_id);
CREATE INDEX idx_employees_availability_status ON employees(availability_status);
CREATE INDEX idx_employees_experience_level ON employees(experience_level);

-- Skills table
CREATE INDEX idx_skills_name ON skills(name);
CREATE INDEX idx_skills_category ON skills(category);

-- Employee Skills table
CREATE INDEX idx_employee_skills_employee_id ON employee_skills(employee_id);
CREATE INDEX idx_employee_skills_skill_id ON employee_skills(skill_id);

-- Rental Requests table
CREATE INDEX idx_rental_requests_client_company_id ON rental_requests(client_company_id);
CREATE INDEX idx_rental_requests_employee_id ON rental_requests(employee_id);
CREATE INDEX idx_rental_requests_status ON rental_requests(status);
CREATE INDEX idx_rental_requests_start_date ON rental_requests(start_date);

-- Contracts table
CREATE INDEX idx_contracts_rental_request_id ON contracts(rental_request_id);
CREATE INDEX idx_contracts_status ON contracts(status);

-- Payments table
CREATE INDEX idx_payments_contract_id ON payments(contract_id);
CREATE INDEX idx_payments_status ON payments(payment_status);
CREATE INDEX idx_payments_due_date ON payments(due_date);

-- Messages table
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_recipient_id ON messages(recipient_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);

-- Reviews table
CREATE INDEX idx_reviews_contract_id ON reviews(contract_id);
CREATE INDEX idx_reviews_reviewer_id ON reviews(reviewer_id);
CREATE INDEX idx_reviews_reviewed_id ON reviews(reviewed_id);
```

## 🔒 Security Considerations

### Data Encryption
- Passwords are hashed using bcrypt
- Sensitive data (SSN, tax info) encrypted at rest
- API keys and tokens encrypted

### Access Control
- Row-level security for company data
- User can only access their own data
- Company admins can only access their company data

### Audit Trail
- All critical operations logged
- User activity tracking
- Data change history

## 📈 Performance Optimizations

### Query Optimization
- Proper indexing strategy
- Query result caching
- Database connection pooling
- Read replicas for analytics

### Data Archiving
- Old messages archived after 2 years
- Completed contracts archived after 5 years
- Analytics data compressed after 1 year

## 🔄 Migration Strategy

### Version Control
- All schema changes versioned
- Rollback procedures documented
- Data migration scripts tested

### Zero-Downtime Deployments
- Schema changes applied during maintenance windows
- Data migrations run in batches
- Feature flags for gradual rollouts

---

**Schema Version**: 1.0  
**Last Updated**: [Current Date]  
**Next Review**: [Next Month Date] 