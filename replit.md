# AchieveX - JEE Mentorship Platform

## Overview

AchieveX is a comprehensive online mentorship platform designed specifically for JEE (Joint Entrance Examination) aspirants. The platform connects students with experienced mentors who have successfully cleared JEE and are currently studying in premier engineering institutions. The system provides personalized guidance, test analysis, progress tracking, and direct communication channels between students and mentors through a subscription-based model.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Real-time Communication**: WebSocket integration for live chat functionality

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with centralized route handling
- **Authentication**: Passport.js with local strategy and session-based auth
- **Session Management**: Express sessions with PostgreSQL session store
- **Real-time Features**: WebSocket server for instant messaging
- **Security**: Bcrypt for password hashing, CORS handling

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon Database serverless hosting
- **ORM**: Drizzle ORM with schema-first approach
- **Schema Management**: Drizzle Kit for migrations and schema updates
- **Session Storage**: PostgreSQL-backed session storage using connect-pg-simple

### Database Schema Design
The system uses a comprehensive relational schema including:
- **Users**: Student and mentor accounts with role-based access
- **Mentors**: Extended mentor profiles with college, branch, JEE rank, and specializations
- **Sessions**: Scheduled mentorship sessions with status tracking
- **Messages**: Real-time messaging system between users
- **Progress**: Student progress tracking with metrics and streaks
- **Test Analysis**: JEE test performance analysis and insights
- **Personalized Content**: Customized learning materials and recommendations
- **Subscriptions**: Stripe-integrated subscription management
- **Referrals**: Referral system for user acquisition

### Authentication and Authorization
- **Strategy**: Session-based authentication using Passport.js
- **User Roles**: Student, Mentor, and Admin roles with different access levels
- **Session Persistence**: Server-side session storage in PostgreSQL
- **Password Security**: Bcrypt hashing with salt rounds
- **Route Protection**: Middleware-based route protection for authenticated endpoints

### Payment Integration
- **Payment Processor**: Stripe integration for subscription management
- **Subscription Plans**: Class 11 and Class 12/Dropper subscription tiers
- **Payment Flow**: Stripe Elements for secure payment processing
- **Webhook Handling**: Stripe webhooks for subscription status updates
- **Referral Discounts**: Discount system tied to referral codes

### Real-time Features
- **WebSocket Server**: Custom WebSocket implementation for live chat
- **Message Broadcasting**: Real-time message delivery between users
- **Connection Management**: WebSocket connection handling and reconnection logic
- **Typing Indicators**: Real-time typing status updates

## External Dependencies

### Payment Services
- **Stripe**: Payment processing, subscription management, and webhook handling
- **Stripe React**: Frontend payment form components and secure payment collection

### Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management

### UI and Styling
- **Shadcn/ui**: Pre-built accessible component library
- **Radix UI**: Headless UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Type safety across frontend and backend
- **Replit Integration**: Development environment plugins and error handling

### Authentication and Security
- **Passport.js**: Authentication middleware with local strategy
- **Bcrypt**: Password hashing and verification
- **Express Session**: Session management with PostgreSQL storage

### Real-time Communication
- **WebSocket (ws)**: Real-time bidirectional communication
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation