# Admin System & Role Management Documentation

## Overview

The admin system provides comprehensive logging, role-based access control (RBAC), and user management capabilities for the BharatTravels application.

## Features

### 1. **Role-Based Access Control (RBAC)**
Four roles with different permission levels:

- **SUPER_ADMIN**: Full system access, can manage other admins
- **ADMIN**: Admin access to logs and user management
- **OPERATOR**: Can manage trips and bookings
- **USER**: Regular user access

### 2. **Admin Logging System**
- Automatic logging of all admin actions
- Timestamps and user tracking
- Searchable and filterable logs
- Export to JSON/CSV formats

### 3. **User Management**
- Assign roles to users
- Revoke admin access
- Update user permissions
- View all users with their roles

## Architecture

### Context & State Management

#### **AdminContext** (`src/context/AdminContext.jsx`)
Manages the admin state and provides methods for:
- Role assignment and revocation
- Logging admin actions
- Checking user permissions
- Exporting logs

```jsx
const { 
  adminLogs,           // Array of all admin logs
  userRoles,           // Object mapping emails to roles
  logAdminAction,      // Function to log actions
  getUserRole,         // Get user's role
  hasRole,            // Check if user has role
  assignRole,         // Assign role to user
  revokeRole,         // Revoke admin privileges
  getAllUsersWithRoles, // Get all users with roles
  ROLES               // Role constants
} = useAdmin();
```

#### **AuthContext** (existing, enhanced)
Enhanced with role integration:
- User objects now include role information
- Role is determined from AdminContext on login

### Services

#### **adminLogService** (`src/utils/adminLogService.js`)
Utility functions for log management:

```javascript
adminLogService.createLogEntry(action, details, userId)
adminLogService.formatLog(log)
adminLogService.filterLogs(logs, filters)
adminLogService.searchLogs(logs, query)
adminLogService.getStatistics(logs)
```

## Components

### 1. **AdminProtectedRoute** (`src/components/AdminProtectedRoute.jsx`)
Route wrapper that checks user role before allowing access:

```jsx
<Route path="/admin" 
  element={
    <AdminProtectedRoute requiredRole="admin">
      <AdminPage />
    </AdminProtectedRoute>
  } 
/>
```

### 2. **AdminPage** (`src/pages/AdminPage.jsx`)
Dashboard showing:
- **Statistics**: Total logs, last 24h logs, action types, active users
- **Activity Log**: Filterable table with all admin actions
- **Export Options**: Download logs as JSON or CSV
- **Statistics Tab**: Breakdown by action type and user

Features:
- Real-time filtering by action and user
- Search functionality across logs
- Detailed view of each log entry
- Action color-coding for quick identification

### 3. **AdminUsers** (`src/pages/AdminUsers.jsx`)
User management interface featuring:
- **Assign Roles**: Form to assign roles to new users
- **User Cards**: Visual display of all users with roles
- **Role Management**: Update or revoke user roles
- **Role Guide**: Reference for all permissions
- **Confirmation Dialogs**: Safety checks for destructive actions

### 4. **Header Updates** (`src/components/common/Header.jsx`)
- Admin menu for logged-in admin users
- Admin Dashboard and User Management links
- Settings icon for quick identification

## Usage

### Getting User Role

```jsx
import { useAuth } from './context/AuthContext';
import { useAdmin } from './context/AdminContext';

function MyComponent() {
  const { user } = useAuth();
  const { getUserRole, ROLES } = useAdmin();

  const userRole = getUserRole(user.email);
  const isAdmin = userRole === ROLES.ADMIN || userRole === ROLES.SUPER_ADMIN;

  return <div>{isAdmin ? 'Admin User' : 'Regular User'}</div>;
}
```

### Logging Admin Actions

```jsx
import { useAdmin } from './context/AdminContext';
import { useAuth } from './context/AuthContext';

function ManageUsers() {
  const { logAdminAction } = useAdmin();
  const { user } = useAuth();

  const handleUserUpdate = (userId, changes) => {
    // Perform the action...
    
    // Log it
    logAdminAction('UPDATE_USER', {
      userId,
      changes
    }, user?.email);
  };

  return <button onClick={() => handleUserUpdate(1, {})}>Update</button>;
}
```

### Assigning Roles

```jsx
const { assignRole } = useAdmin();
const { user } = useAuth();

assignRole('newuser@example.com', ROLES.ADMIN, user?.email);
// This automatically logs the action
```

### Checking Permissions

```jsx
const { hasRole, ROLES } = useAdmin();
const { user } = useAuth();

if (hasRole(user.email, ROLES.SUPER_ADMIN)) {
  // Show super admin features
}
```

## Data Persistence

All admin data is stored in localStorage:

- **adminLogs**: Complete history of admin actions
- **userRoles**: Mapping of email addresses to roles

Data is automatically synced when AdminContext initializes.

## Default Setup

When the application first loads:
- User `amal@example.com` is set as SUPER_ADMIN
- Other users default to USER role
- Empty admin logs array

To change the default admin user, modify `AdminContext.jsx`:

```jsx
const defaultRoles = {
    'amal@example.com': ROLES.SUPER_ADMIN
};
```

## Routes

```
/admin                  - Admin Dashboard (logs)
/admin/users           - User Management
```

Both routes are protected and require admin role.

## Log Entry Structure

```javascript
{
  id: 'log_1234567890_xyz123',
  timestamp: '2025-01-29T10:30:45.123Z',
  action: 'ASSIGN_ROLE',
  details: {
    targetUser: 'user@example.com',
    role: 'admin',
    previousRole: 'user'
  },
  userId: 'amal@example.com',
  ipAddress: 'localhost',
  userAgent: 'Mozilla/5.0...'
}
```

### Common Log Actions

- `LOGIN` - User login
- `LOGOUT` - User logout
- `ASSIGN_ROLE` - Role assigned to user
- `REVOKE_ROLE` - Admin privileges removed
- `CREATE_BOOKING` - Booking created
- `CANCEL_BOOKING` - Booking cancelled
- `UPDATE_USER` - User information updated
- `CLEAR_LOGS` - Admin logs cleared
- `EXPORT_LOGS` - Logs exported

## Security Considerations

1. **Protected Routes**: Admin pages only accessible to admin/super_admin users
2. **Self-Protection**: Users cannot revoke their own roles
3. **Logged Actions**: All admin actions are automatically logged
4. **Role Hierarchy**: Super admin can manage other admins; admins cannot

## Future Enhancements

- [ ] Database integration instead of localStorage
- [ ] Real IP address tracking
- [ ] Session management
- [ ] Role-based API endpoints
- [ ] Email notifications for role changes
- [ ] Activity alerts for suspicious actions
- [ ] Advanced filtering and date range selection
- [ ] Audit trail with user action tracking
- [ ] Two-factor authentication for admins

## Testing Default Admin Account

1. Login with: `amal@example.com` / `password123`
2. Access admin panel from header
3. Navigate to `/admin` for logs or `/admin/users` for user management

## Troubleshooting

**Admin panel not showing:**
- Ensure you're logged in with an admin role
- Check localStorage for userRoles
- Clear browser cache and refresh

**Logs not appearing:**
- Check if logs are in localStorage
- Verify actions are being triggered
- Open DevTools console for errors

**Role changes not taking effect:**
- Refresh the page
- Check AdminContext is wrapped in App
- Verify user email matches exactly

## Files Created/Modified

### Created:
- `src/context/AdminContext.jsx`
- `src/utils/adminLogService.js`
- `src/pages/AdminPage.jsx`
- `src/pages/AdminPage.css`
- `src/pages/AdminUsers.jsx`
- `src/pages/AdminUsers.css`
- `src/components/AdminProtectedRoute.jsx`

### Modified:
- `src/App.jsx` - Added AdminProvider and admin routes
- `src/components/common/Header.jsx` - Added admin menu links
