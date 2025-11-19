# CodeQuest - Interactive Learning Platform

## Overview

CodeQuest is a bilingual (Arabic/English) interactive educational platform designed for programming quizzes and coding challenges. The application provides an engaging learning experience with gamification features including points, achievements, badges, and leaderboards. It supports multiple question types (multiple choice, true/false, open-ended, drag-and-drop ordering, fill-in-the-blank) and tracks user progress with detailed statistics.

The platform is designed as a Progressive Web App (PWA) with mobile-first responsive design, supporting both RTL (Arabic) and LTR (English) layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with functional components and hooks
- Vite as the build tool and development server
- Component-based architecture with reusable UI elements

**Styling Approach**
- Tailwind CSS for utility-first styling with custom theme extensions
- PostCSS with Autoprefixer for CSS processing
- Custom color palette with primary blue/purple gradient theme
- Dark mode support via CSS classes
- Custom animations (bounce-slow, ping-slow, pulse-slow)
- Separate font families: Cairo for Arabic (RTL), Inter for English (LTR)

**State Management**
- Local component state using React hooks (useState, useEffect)
- No global state management library (Redux/Zustand) - relies on props and local storage
- User preferences and progress stored in browser localStorage

**Internationalization (i18n)**
- i18next and react-i18next for translations
- Support for Arabic (RTL) and English (LTR)
- Dynamic direction switching (dir="rtl" / dir="ltr")
- Translation resources embedded in the application

**Animation & Interactions**
- Framer Motion for component animations and transitions
- @hello-pangea/dnd for drag-and-drop functionality (ordering questions)
- Custom sound effects using Web Audio API (beep synthesis)
- Touch-optimized interactions with tap highlight suppression

### Data Storage Solutions

**Client-Side Storage**
- localStorage for persistence of:
  - User progress (completed quizzes, points, level, achievements)
  - Quiz history with timestamps and scores
  - User preferences (theme, language, sound effects)
  - Streak tracking and last quiz date
- No backend database - fully client-side application
- JSON-based data structure for quizzes, achievements, and challenges

**Data Models**
- Quiz data with multiple question types and localized content
- Achievement system with unlock conditions
- Challenge system (daily/weekly) with time constraints
- User progress tracking with detailed statistics

### Authentication & Authorization

**Current Implementation**
- No authentication system implemented
- Single-user application with local data storage
- No user accounts or login functionality
- All data stored locally per device/browser

**Consideration**: The architecture is designed for a single-user experience. Multi-user support would require significant refactoring to include a backend authentication system.

### Progressive Web App (PWA) Features

**Manifest Configuration**
- Standalone display mode for app-like experience
- Portrait orientation lock
- Custom theme colors (#1e293b - dark slate)
- App icons with maskable support
- RTL direction as default
- Categorized as education/productivity app

**Mobile Optimization**
- Viewport meta tags with user-scaling disabled
- Apple mobile web app capabilities enabled
- Touch action controls and overscroll prevention
- Minimum touch target sizes (44x44px)
- Fixed positioning to prevent scroll issues on mobile

## External Dependencies

### UI & Animation Libraries
- **lucide-react** (v0.553.0): Icon library for consistent iconography
- **framer-motion** (v10.16.16): Animation library for smooth transitions and interactive elements
- **@hello-pangea/dnd** (v16.5.0): Drag-and-drop library for ordering-type questions

### Internationalization
- **i18next** (v23.7.6): Core internationalization framework
- **react-i18next** (v13.5.0): React bindings for i18next

### Development Tools
- **Vite** (v5.0.8): Fast build tool and development server
- **@vitejs/plugin-react** (v4.2.1): Official React plugin for Vite
- **Tailwind CSS** (v3.3.6): Utility-first CSS framework
- **PostCSS** (v8.4.32): CSS transformation tool
- **Autoprefixer** (v10.4.16): PostCSS plugin for vendor prefixes

### Font Resources
- **Google Fonts**: Cairo (Arabic), Inter (English) - loaded via CDN

### Deployment Platform
- **Netlify**: Hosting and deployment platform (mentioned in documentation)

### Browser APIs
- **Web Audio API**: For synthesizing sound effects (no external audio files)
- **localStorage API**: For client-side data persistence
- **Service Worker** (potential): For PWA offline capabilities (manifest present, implementation not visible in provided files)