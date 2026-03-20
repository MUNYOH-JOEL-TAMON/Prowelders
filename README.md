# ProWelders Platform

A bilingual marketplace connecting clients with professional welding services.

## 🎯 Project Overview

**ProWelders Platform** is a full-stack web application that enables clients to discover, connect with, and hire professional welders. The platform features a modern, responsive design with bilingual support (English/French).

## 🛠 Technology Stack

### Frontend
- **Framework:** React 18+ with TypeScript (strict typing)
- **Styling:** TailwindCSS
- **State Management:** TBD (Context API / Redux / Zustand)
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Internationalization:** i18next / react-i18next

### Backend
- **Language:** PHP 8.x
- **Architecture:** RESTful API (Object-Oriented)
- **Database:** MySQL (PDO for secure connections)
- **Authentication:** JWT (JSON Web Tokens)
- **Standards:** PSR-12 coding standards

### Design System
- **Primary Color:** Orange (#FF8C00)
- **Secondary Colors:** White (#FFFFFF), Black (#000000)
- **Typography:** Fluid responsive sizing
- **Grid System:** Mobile-first responsive design

## 📱 Responsive Design Standards

### Breakpoints (TailwindCSS)
- **Mobile:** Default (< 768px)
- **Tablet:** `md:` (768px+)
- **Desktop:** `lg:` (1024px+)
- **Large Desktop:** `xl:` (1280px+)

### Layout Patterns
- **Grid System:** `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- **Flexbox:** `flex-col` → `md:flex-row`
- **Containers:** `max-w-7xl mx-auto px-4`
- **Typography:** `text-base lg:text-lg`

### Component Responsiveness

#### 1. Marketplace Grid
- Mobile: 1 column (large, tappable cards)
- Tablet: 2 columns
- Desktop: 4 columns
- Large Desktop: Sidebar filters + 3-column grid

#### 2. Navigation
- Mobile/Tablet: Hamburger menu
- Desktop: Horizontal mega-menu

#### 3. Language Toggle (EN | FR)
- Mobile: Inside hamburger menu or globe icon
- Desktop: Orange button (top-right, pinned)

#### 4. Welder Portfolio
- Mobile: Vertical scroll of images
- Desktop: Masonry grid or lightbox gallery

## 🔒 Security Standards

- **Authentication:** JWT tokens for API requests
- **Database:** PDO prepared statements (prevent SQL injection)
- **Input Validation:** Both client-side and server-side
- **Password Hashing:** bcrypt (PHP)
- **CORS:** Configured for frontend-backend communication

## 📋 Project Execution Plan

### Phase 1: Project Setup & Foundation
- [ ] Initialize React + TypeScript project
- [ ] Configure TailwindCSS with custom theme
- [ ] Set up PHP backend structure
- [ ] Create MySQL database schema
- [ ] Configure development environment

### Phase 2: Core Infrastructure
- [ ] Implement JWT authentication system
- [ ] Create base API structure (PHP)
- [ ] Set up internationalization (i18next)
- [ ] Build reusable UI components library
- [ ] Create language toggle component

### Phase 3: User Management
- [ ] User registration (Client & Welder)
- [ ] Login/Logout functionality
- [ ] Password reset flow
- [ ] User profile management
- [ ] Role-based access control

### Phase 4: Welder Features
- [ ] Welder profile creation/editing
- [ ] Portfolio management (image upload)
- [ ] Service offerings configuration
- [ ] Availability calendar
- [ ] Certification/credential uploads

### Phase 5: Marketplace Features
- [ ] Welder listing/search page
- [ ] Advanced filtering system
- [ ] Welder profile public view
- [ ] Rating and review system
- [ ] Favorite/bookmark welders

### Phase 6: Project Management
- [ ] Project posting (by clients)
- [ ] Project browsing (by welders)
- [ ] Bid/quote system
- [ ] Project status tracking
- [ ] Messaging system

### Phase 7: Polish & Deployment
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Accessibility audit (WCAG)
- [ ] Cross-browser testing
- [ ] Production deployment

## 📁 Project Structure

```
prowelders-platform/
├── frontend/                 # React TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript interfaces/types
│   │   ├── utils/           # Helper functions
│   │   ├── i18n/            # Translation files
│   │   └── App.tsx
│   ├── public/
│   └── package.json
│
├── backend/                  # PHP API
│   ├── src/
│   │   ├── Controllers/     # API controllers
│   │   ├── Models/          # Data models
│   │   ├── Middleware/      # Auth, CORS, etc.
│   │   ├── Utils/           # Helper classes
│   │   └── config/          # Configuration files
│   ├── public/
│   │   └── index.php        # Entry point
│   └── composer.json
│
├── database/
│   ├── migrations/          # Database migrations
│   └── seeds/               # Sample data
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PHP 8.x
- MySQL 8.x
- Composer

### Installation
```bash
# Clone repository
git clone [repository-url]

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
composer install

# Set up database
mysql -u root -p < database/schema.sql
```

### Development
```bash
# Start frontend (port 3000)
cd frontend
npm run dev

# Start PHP backend (port 8000)
cd backend
php -S localhost:8000 -t public
```

## 📝 Coding Standards

### TypeScript
- Use functional components only
- Define interfaces/types for all data structures
- No `any` type allowed
- Use strict TypeScript configuration

### PHP
- Follow PSR-12 coding standards
- Use PDO for all database operations
- Implement proper error handling
- Use type declarations

### CSS/TailwindCSS
- Mobile-first approach
- Use utility classes
- Follow Orange/White/Black theme
- Maintain consistent spacing

## 🌐 API Endpoints (Planned)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

### Welders
- `GET /api/welders` - List all welders
- `GET /api/welders/:id` - Get welder details
- `POST /api/welders` - Create welder profile
- `PUT /api/welders/:id` - Update welder profile
- `DELETE /api/welders/:id` - Delete welder profile

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## 📊 Current Status

**Project Status:** Phase 1 - Database Schema Complete  
**Last Updated:** March 20, 2026  
**Current Phase:** Phase 1 - Project Setup & Foundation

### ✅ Completed
- Database schema design (15 tables)
- Bilingual field support (EN/FR)
- Default welding specializations seeded

### 🔄 In Progress
- Awaiting database creation in phpMyAdmin

### ⏭️ Next Steps
- Create database using schema.sql in phpMyAdmin
- Initialize Laravel backend
- Set up React + Vite frontend

---

## 📞 Contact & Support

[To be added]

## 📄 License

[To be determined]
