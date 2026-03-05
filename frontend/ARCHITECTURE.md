# Admin System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     BharatTravels App                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              App.jsx (Root Component)                │ │
│  └───────────────────────────────────────────────────────┘ │
│         │                                    │              │
│         ▼                                    ▼              │
│  ┌──────────────────┐          ┌──────────────────────┐   │
│  │   AuthProvider   │          │   AdminProvider      │   │
│  │  (User Auth)     │          │  (Roles & Logs)      │   │
│  └──────────────────┘          └──────────────────────┘   │
│         │                                    │              │
│         └────────────────┬───────────────────┘              │
│                          ▼                                  │
│                   ┌──────────────┐                         │
│                   │    Layout    │                         │
│                   │  Component   │                         │
│                   └──────────────┘                         │
│                          │                                  │
│         ┌────────────────┼────────────────┐               │
│         ▼                ▼                ▼               │
│    ┌──────────┐     ┌──────────┐    ┌──────────────┐     │
│    │ Home     │     │ Search   │    │ Admin        │     │
│    │ Page     │     │ Trips    │    │ Dashboard    │     │
│    └──────────┘     └──────────┘    │ (/admin)     │     │
│         │                ▼          │              │     │
│    ┌──────────┐    ┌──────────┐    │ Features:    │     │
│    │ Bookings │    │ Booking  │    │ • Logs       │     │
│    │ Page     │    │ Page     │    │ • Stats      │     │
│    └──────────┘    └──────────┘    │ • Export     │     │
│                        │            │ • Filter     │     │
│                   ┌────┴─────┐      └──────────────┘     │
│                   ▼          ▼                            │
│              ┌─────────┐ ┌──────────────┐               │
│              │ Stops   │ │ Admin Users  │               │
│              │ Page    │ │ (/admin/...) │               │
│              └─────────┘ │              │               │
│                          │ Features:    │               │
│                          │ • Assign     │               │
│                          │ • Update     │               │
│                          │ • Revoke     │               │
│                          │ • Guide      │               │
│                          └──────────────┘               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Context Hierarchy

```
┌────────────────────────────────────┐
│          Root (App.jsx)            │
└────────────────────────────────────┘
         │
    ┌────┴─────┬────────────┐
    ▼          ▼            ▼
┌──────────┐ ┌────────────┐ ┌───────────────┐
│   Auth   │ │   Admin    │ │   Booking     │
│Provider  │ │  Provider  │ │   Provider    │
└──────────┘ └────────────┘ └───────────────┘
    │            │                 │
    ▼            ▼                 ▼
  useAuth()   useAdmin()        useBooking()
```

## Admin System Components Flow

```
                    ┌─────────────────┐
                    │   User Login    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  AuthContext    │
                    │  (sets user)    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ AdminContext    │
                    │ (gets role)     │
                    └────────┬────────┘
                      │      │      │
        ┌─────────────┘      │      └──────────────┐
        ▼                    ▼                     ▼
    ┌────────┐          ┌────────┐          ┌──────────┐
    │ Header │          │ Routes │          │  Pages   │
    │(shows  │          │(protect)           │(use      │
    │admin   │          │                    │ admin)   │
    │links)  │          │                    │          │
    └────────┘          └────────┘          └──────────┘
```

## Data Flow - Logging an Action

```
Admin User Action
       │
       ▼
┌──────────────────────┐
│ Component            │
│ calls logAdminAction │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ AdminContext         │
│ logAdminAction()     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ adminLogService      │
│ createLogEntry()     │
└──────────┬───────────┘
           │
           ▼
    ┌──────────────┐
    │ Log Entry    │
    │ {            │
    │  id,         │
    │  timestamp,  │
    │  action,     │
    │  details,    │
    │  userId      │
    │ }            │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │ Update State │
    │ (adminLogs)  │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │ Save to      │
    │ localStorage │
    └──────────────┘
```

## Role-Based Access Control Flow

```
                ┌────────────────┐
                │  User visits   │
                │  /admin route  │
                └────────┬───────┘
                         │
                         ▼
            ┌─────────────────────────┐
            │ AdminProtectedRoute     │
            │ Component               │
            └────────┬────────────────┘
                     │
                ┌────┴────┐
                ▼         ▼
        ┌──────────┐  ┌──────────┐
        │Logged in?│  │Has Role? │
        └────┬─────┘  └─────┬────┘
             │              │
        ┌────┴─────┐    ┌───┴────┐
        ▼          ▼    ▼        ▼
    ┌────────┐ ┌────────┐  ┌────────┐ ┌────────┐
    │ YES    │ │  NO    │  │ YES    │ │  NO    │
    └───┬────┘ └───┬────┘  └───┬────┘ └───┬────┘
        │          │           │          │
        ▼          ▼           ▼          ▼
    Allow     Redirect    Allow      Redirect
    Access    to Login    Access     to Home
```

## Database Structure (localStorage)

```
┌─────────────────────────────────────────────────────────┐
│                    localStorage                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Key: "adminLogs"                                        │
│ Value: [                                                │
│   {                                                     │
│     "id": "log_123456_abc",                             │
│     "timestamp": "2025-01-29T10:30:00Z",                │
│     "action": "ASSIGN_ROLE",                            │
│     "details": {...},                                   │
│     "userId": "amal@example.com",                       │
│     "ipAddress": "localhost",                           │
│     "userAgent": "Mozilla/5.0..."                       │
│   },                                                    │
│   ...more logs                                          │
│ ]                                                       │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Key: "userRoles"                                        │
│ Value: {                                                │
│   "amal@example.com": "super_admin",                    │
│   "john@example.com": "admin",                          │
│   "operator@example.com": "operator",                   │
│   "user@example.com": "user"                            │
│ }                                                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Component Dependency Graph

```
┌─────────────────────────────────────────────────────────────┐
│                      App.jsx                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Dependencies:                                              │
│  ├── AdminContext (Provider)                               │
│  ├── AuthContext (Provider)                                │
│  ├── BookingContext (Provider)                             │
│  ├── AdminProtectedRoute                                   │
│  ├── Layout                                                │
│  ├── AdminPage                                             │
│  └── AdminUsers                                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
         │
    ┌────┴─────────────────┬──────────────────┐
    ▼                      ▼                  ▼
┌─────────────┐    ┌──────────────┐    ┌──────────────┐
│AdminPage    │    │AdminUsers    │    │Header        │
├─────────────┤    ├──────────────┤    ├──────────────┤
│Dependencies:│    │Dependencies: │    │Dependencies: │
│├ useAdmin   │    │├ useAdmin    │    │├ useAuth     │
│├ useAuth    │    │├ useAuth     │    │├ useAdmin    │
│├ CSS        │    │├ CSS         │    │└ useLocation │
│└ Services   │    │└ Hooks       │    └──────────────┘
└─────────────┘    └──────────────┘
```

## Hooks Usage Map

```
┌──────────────────────────────────────────────────────────┐
│           Hooks Provided by Contexts                     │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ useAuth()                useAdmin()                      │
│ ├─ user                  ├─ adminLogs                    │
│ ├─ isAuthenticated       ├─ userRoles                    │
│ ├─ loading               ├─ logAdminAction()             │
│ ├─ login()               ├─ getUserRole()                │
│ ├─ logout()              ├─ hasRole()                    │
│ ├─ register()            ├─ assignRole()                 │
│ └─ [methods]             ├─ revokeRole()                 │
│                          ├─ getAllUsersWithRoles()       │
│                          ├─ clearLogs()                  │
│                          ├─ exportLogs()                 │
│                          ├─ ROLES                        │
│                          └─ [methods]                    │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

## Service Functions Hierarchy

```
┌─────────────────────────────────────┐
│     adminLogService (utils)         │
├─────────────────────────────────────┤
│                                     │
│ ├─ createLogEntry()                 │
│ │  └─ Returns: Log object            │
│ │                                    │
│ ├─ formatLog()                       │
│ │  └─ Returns: Formatted log        │
│ │                                    │
│ ├─ filterLogs()                      │
│ │  └─ Returns: Filtered array       │
│ │                                    │
│ ├─ searchLogs()                      │
│ │  └─ Returns: Search results       │
│ │                                    │
│ └─ getStatistics()                   │
│    └─ Returns: Stats object         │
│                                     │
└─────────────────────────────────────┘
```

## Role Hierarchy

```
                    ┌──────────────┐
                    │ SUPER_ADMIN  │ (amal@example.com)
                    │              │ Full System Access
                    └────┬─────────┘
                         │
                         ▼
                    ┌──────────────┐
                    │   ADMIN      │
                    │              │
                    │ Admin Tools  │
                    │ + User Mgmt  │
                    └────┬─────────┘
                         │
                         ▼
                    ┌──────────────┐
                    │ OPERATOR     │
                    │              │
                    │ Trip & Book  │
                    │ Management   │
                    └────┬─────────┘
                         │
                         ▼
                    ┌──────────────┐
                    │    USER      │
                    │              │
                    │ Book Trips   │
                    │ View Account │
                    └──────────────┘
```

## Request Flow - View Logs

```
User navigates to /admin
        │
        ▼
┌─────────────────────┐
│AdminProtectedRoute  │
│Checks role          │
└────────┬────────────┘
         │ ✓ Is Admin
         ▼
    ┌──────────────┐
    │ AdminPage    │
    │ renders      │
    └────┬─────────┘
         │
         ▼
    ┌──────────────────────┐
    │ AdminContext        │
    │ Provides:           │
    │ - adminLogs         │
    │ - filter methods    │
    │ - export methods    │
    └────┬────────────────┘
         │
         ▼
    ┌──────────────────────┐
    │ Display Logs Table   │
    │ - Search input       │
    │ - Filter dropdowns   │
    │ - Export buttons     │
    │ - Stats cards        │
    └──────────────────────┘
```

## Export Flow

```
User clicks "Export JSON"
        │
        ▼
┌────────────────────┐
│ handleExportJSON() │
└────────┬───────────┘
         │
         ▼
┌─────────────────────────────────┐
│adminLogService.exportLogs('json')│
└────────┬────────────────────────┘
         │
         ▼
┌────────────────────┐
│ Serialize JSON     │
└────────┬───────────┘
         │
         ▼
┌────────────────────────┐
│ Create download link   │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│ Trigger browser        │
│ download dialog        │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│ Log export action      │
│ to adminLogs           │
└────────────────────────┘
```

## File Organization

```
src/
├── context/
│   ├── AuthContext.jsx
│   └── AdminContext.jsx              ← Admin system state
├── components/
│   ├── common/
│   │   └── Header.jsx                ← Shows admin menu
│   ├── AdminProtectedRoute.jsx        ← Route protection
│   └── ... other components
├── pages/
│   ├── AdminPage.jsx                 ← Dashboard & logs
│   ├── AdminPage.css
│   ├── AdminUsers.jsx                ← User management
│   ├── AdminUsers.css
│   └── ... other pages
└── utils/
    └── adminLogService.js            ← Logging utilities
```

---

This architecture ensures:
- ✅ Clean separation of concerns
- ✅ Centralized state management
- ✅ Protected routes and access control
- ✅ Scalable logging system
- ✅ Reusable utilities
- ✅ Responsive UI components
