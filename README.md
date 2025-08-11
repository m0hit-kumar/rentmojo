# RentMojo - Employee Rental Platform

## 🚀 Project Overview

RentMojo is a comprehensive employee rental platform that enables companies to efficiently manage their workforce by renting out bench employees to other organizations while providing a marketplace for companies to find temporary talent for their projects.

## 🎯 Core Concept

The platform addresses the challenge of workforce optimization by allowing companies to:
- **Rent out bench employees** to other companies for temporary projects
- **Find skilled employees** for short-term project needs
- **Track resource utilization** and cost savings
- **Manage employee profiles** and hiring processes

## 🏗️ Current Technology Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with Tailwind
- **State Management**: React hooks + Context API (planned)
- **Routing**: Next.js App Router

### Development Tools
- **Package Manager**: npm
- **Linting**: ESLint with Next.js config
- **Type Checking**: TypeScript
- **Build Tool**: Next.js with Turbopack

### Planned Backend (Future)
- **API**: Next.js API Routes or separate Node.js/Express server
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js or JWT
- **File Storage**: AWS S3 or similar
- **Email Service**: SendGrid or AWS SES

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (comes with Node.js)
- Git

### Installation & Setup

1. **Clone the repository** (if not already done):
```bash
git clone <your-repository-url>
cd rentmojo
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## 📁 Project Structure

```
rentmojo/
├── src/
│   └── app/                    # Next.js App Router
│       ├── page.tsx           # Home page
│       ├── layout.tsx         # Root layout
│       ├── globals.css        # Global styles
│       └── favicon.ico        # Site icon
├── public/                    # Static assets
├── docs/                      # Project documentation
│   ├── DEVELOPMENT_TRACKER.md
│   ├── FEATURE_SPECIFICATIONS.md
│   ├── DATABASE_SCHEMA.md
│   └── PROJECT_ROADMAP.md
├── package.json               # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── README.md                 # This file
```

## 🎯 Current Status

**Phase**: Project Setup & Initial Development  
**Progress**: Foundation setup complete, ready for feature development

### ✅ Completed
- [x] Next.js 15 project setup with TypeScript
- [x] Tailwind CSS v4 integration
- [x] ESLint configuration
- [x] Basic project structure
- [x] Documentation framework

### 🚧 In Progress
- [ ] Authentication system setup
- [ ] Database schema implementation
- [ ] Core UI components
- [ ] User registration flows

### 📋 Next Steps
1. Set up authentication (NextAuth.js)
2. Implement database schema (Prisma + PostgreSQL)
3. Create core UI components
4. Build user registration flows
5. Implement employee management features

## 🔧 Development Workflow

### 1. Start Development
```bash
npm run dev
```

### 2. Make Changes
- Edit files in `src/app/` directory
- Changes will automatically reload in the browser
- Use TypeScript for type safety

### 3. Build for Production
```bash
npm run build
npm run start
```

### 4. Code Quality
```bash
npm run lint
```

## 📚 Documentation

- [Development Tracker](./docs/DEVELOPMENT_TRACKER.md) - Track progress on features
- [Feature Specifications](./docs/FEATURE_SPECIFICATIONS.md) - Detailed feature requirements
- [Database Schema](./docs/DATABASE_SCHEMA.md) - Complete database design
- [Project Roadmap](./docs/PROJECT_ROADMAP.md) - Development timeline and milestones

## 🎨 UI/UX Guidelines

### Design System
- **Colors**: Use Tailwind CSS color palette
- **Typography**: System fonts with Tailwind typography
- **Components**: Build reusable components in `src/components/`
- **Responsive**: Mobile-first design approach

### Code Style
- Use TypeScript for all components
- Follow ESLint rules
- Use Tailwind CSS for styling
- Write clean, readable code

## 🔄 Development Phases

### Phase 1: Foundation (Current)
- [x] Project setup and architecture
- [ ] Database design and setup
- [ ] Basic authentication
- [ ] Company registration
- [ ] Employee profile creation

### Phase 2: Core Features (Next)
- [ ] Employee management
- [ ] Search functionality
- [ ] Basic rental system
- [ ] Dashboard development
- [ ] Profile management

### Phase 3: Advanced Features
- [ ] Analytics and reporting
- [ ] Payment integration
- [ ] Communication system
- [ ] Advanced search filters
- [ ] Rating system

### Phase 4: Polish & Launch
- [ ] UI/UX improvements
- [ ] Performance optimization
- [ ] Security audit
- [ ] Testing and bug fixes
- [ ] Deployment preparation

## 🚨 Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port
npm run dev -- -p 3001
```

**TypeScript errors:**
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

**Build errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run linting: `npm run lint`
4. Test your changes
5. Submit a pull request

## 📞 Support

For development questions:
- Check the documentation in `docs/` folder
- Review Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Check Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

**RentMojo** - Optimizing workforce utilization through intelligent employee rental platform.

*Built with Next.js 15, TypeScript, and Tailwind CSS*
