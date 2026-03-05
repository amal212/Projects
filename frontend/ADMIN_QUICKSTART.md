# Admin System Quick Start Guide

## What Was Added?

A complete admin panel and role management system for BharatTravels with:
- ✅ Admin logging system
- ✅ Role-based access control
- ✅ User role management
- ✅ Protected admin routes

## Quick Start

### 1. **Login as Admin**
```
Email: amal@example.com
Password: password123
```

### 2. **Access Admin Panel**
Once logged in, you'll see an "Admin" button in the header (Settings icon).

### 3. **Navigate to Admin Features**

#### Admin Dashboard (`/admin`)
- View all system activity logs
- Filter by action or user
- Search logs
- Export to JSON or CSV
- View statistics

#### User Management (`/admin/users`)
- Assign roles to users
- Update existing roles
- Revoke admin access
- See role descriptions and permissions

## Available Roles

| Role | Permissions | Access |
|------|-------------|--------|
| **SUPER_ADMIN** | Full access, manage admins | Admin panel, all features |
| **ADMIN** | Admin tools, user mgmt | Admin panel, logs |
| **OPERATOR** | Trip & booking management | Limited |
| **USER** | Book trips, view bookings | Main app only |

## Common Tasks

### Assign a Role to a New User

1. Go to **Admin → User Management**
2. Enter email and select role
3. Click "Assign Role"
4. User will be logged and system updated

### View Admin Logs

1. Go to **Admin Dashboard**
2. Use filters to narrow down logs
3. Click "View" on any log to see details
4. Export using JSON/CSV buttons

### Change User Role

1. Find user in User Management
2. Select new role from dropdown
3. Changes apply immediately
4. Action is logged

### Revoke Admin Access

1. Find user in User Management
2. Click "Revoke Access"
3. Confirm when prompted
4. User will become regular user

## File Structure

```
src/
├── context/
│   └── AdminContext.jsx          (Role & logging state)
├── components/
│   ├── AdminProtectedRoute.jsx   (Route protection)
│   └── common/
│       └── Header.jsx             (Updated with admin menu)
├── pages/
│   ├── AdminPage.jsx              (Logs dashboard)
│   ├── AdminPage.css
│   ├── AdminUsers.jsx             (User management)
│   └── AdminUsers.css
└── utils/
    └── adminLogService.js         (Logging utilities)
```

## Key Features

### 1. Automatic Logging
Every admin action is automatically logged with:
- Timestamp
- User performing action
- Action type
- Details of what changed

### 2. Protected Routes
Admin pages are protected - only admin users can access them.
Others are redirected to home page.

### 3. Searchable Logs
Search across all logs using keywords.
Filter by action type or user.

### 4. Export Options
Download logs as:
- **JSON** - For data analysis
- **CSV** - For Excel/spreadsheets

### 5. Role-Based Display
Admin menu only shows for admin users.
Regular users won't see admin features.

## LocalStorage Usage

Admin data is stored in browser localStorage:

```javascript
localStorage.getItem('adminLogs')    // Array of all logs
localStorage.getItem('userRoles')    // User roles mapping
```

## API Reference

### useAdmin Hook

```jsx
const {
  adminLogs,                          // All logs array
  userRoles,                          // Email → role mapping
  logAdminAction(action, details),    // Log an action
  getUserRole(email),                 // Get user's role
  hasRole(email, role),              // Check permission
  assignRole(email, role, by),       // Assign role
  revokeRole(email, by),             // Remove admin
  getAllUsersWithRoles(),            // Get all users
  ROLES                              // Role constants
} = useAdmin();
```

## Testing Scenarios

### Scenario 1: Create Second Admin
1. Login as amal@example.com
2. Go to User Management
3. Enter new email, select ADMIN
4. Click "Assign Role"
5. That user is now an admin (on next login)

### Scenario 2: Track User Activity
1. Go to Admin Dashboard
2. Filter by specific user email
3. See all their actions
4. Export for records

### Scenario 3: Audit Log
1. Admin Dashboard shows all system activity
2. Search for specific action type
3. View timeline of events
4. Export for compliance

## Troubleshooting

**Q: I don't see the Admin button**
- A: You may not be logged in as an admin. Use amal@example.com

**Q: Logs are empty**
- A: Admin logs only track admin actions, not all user activity

**Q: Role changes don't appear**
- A: Refresh the page to see changes

**Q: Can't revoke my own role**
- A: Intentional security feature - prevents accidental lockout

## Default Credentials

```
Email: amal@example.com
Password: password123
Role: SUPER_ADMIN
```

## Next Steps

1. **Explore the admin panel** - Get familiar with logs
2. **Create more admin users** - Add team members
3. **Review logs regularly** - Monitor system activity
4. **Export logs periodically** - Backup activity records

## More Information

See [ADMIN_SYSTEM.md](./ADMIN_SYSTEM.md) for detailed documentation including:
- Architecture overview
- Code examples
- Data structures
- Security considerations
- Future enhancements
