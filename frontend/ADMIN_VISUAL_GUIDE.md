# Admin System - Visual User Guide

## 🎯 Getting Started

### Step 1: Login as Admin

```
┌─────────────────────────────────────┐
│         Login Page                  │
├─────────────────────────────────────┤
│                                     │
│  Email: amal@example.com            │
│  Password: password123              │
│                                     │
│              [Login]                │
└─────────────────────────────────────┘
```

### Step 2: See Admin Button

After login, you'll see an admin section in the header:

```
┌──────────────────────────────────────────────────────────┐
│  🚌 BharatTravels | Home | Search | Bookings | ... ⚙️ Admin │
│                                                   ▼ [Dropdown] │
├──────────────────────────────────────────────────────────┤
│                    Admin Dashboard                       │
│                    Manage Users                          │
└──────────────────────────────────────────────────────────┘
```

### Step 3: Choose What to Do

```
                    Admin Menu
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
    Dashboard       Users           Search
   (View Logs)     (Manage         (System)
                   Roles)
```

---

## 📊 Admin Dashboard (`/admin`)

### Overview

```
┌─────────────────────────────────────────────────────────┐
│               Admin Dashboard                           │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │  Total   │  │  Last    │  │ Action   │  │ Active │ │
│  │  Logs    │  │  24H     │  │ Types    │  │ Users  │ │
│  │   487    │  │   23     │  │   12     │  │   8    │ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  🔍 Search:  [____________]    Filter:  [All Actions▼] │
│                                         [All Users▼]   │
│              [Export JSON]  [Export CSV]               │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Logs Table                                             │
│  ┌───────────────┬────────────┬──────────┬───────────┐ │
│  │  Timestamp    │   Action   │   User   │ Details   │ │
│  ├───────────────┼────────────┼──────────┼───────────┤ │
│  │ Jan 29, 10:30│ ASSIGN_ROLE│ amal@... │ [View]    │ │
│  ├───────────────┼────────────┼──────────┼───────────┤ │
│  │ Jan 29, 09:15│ LOGIN      │ john@... │ [View]    │ │
│  ├───────────────┼────────────┼──────────┼───────────┤ │
│  │ Jan 28, 14:20│ EXPORT_LOGS│ amal@... │ [View]    │ │
│  └───────────────┴────────────┴──────────┴───────────┘ │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Features

**📈 Statistics Cards**
- Real-time counts
- Gradient backgrounds
- Updated as logs are added

**🔍 Search & Filter**
- Filter by action type
- Filter by user
- Full-text search
- Multiple filters at once

**📥 Export Data**
- JSON format (detailed)
- CSV format (spreadsheets)
- Filters are applied to export

**📋 Activity Log**
- Timestamp
- Action type (color-coded)
- User email
- Details (click to expand)

---

## 👥 User Management (`/admin/users`)

### Overview

```
┌─────────────────────────────────────────────────────────┐
│          User Role Management                           │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──── Assign New Role ────────────────────────────┐  │
│  │                                                 │  │
│  │  Email: [user@example.com__________________]    │  │
│  │  Role:  [User ▼]                               │  │
│  │  Note: Regular user access                     │  │
│  │                                                 │  │
│  │           [Assign Role]                        │  │
│  │                                                 │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Current Users and Roles                                │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ amal@example.com         [SUPER_ADMIN]          │  │
│  │ Full system access, can manage admins           │  │
│  │ [Your Account]                                   │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ john@example.com         [ADMIN]                │  │
│  │ Admin access to logs and user management        │  │
│  │ [Change to Admin ▼]  [Revoke Access]           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ operator@example.com     [OPERATOR]             │  │
│  │ Operator permissions for trips and bookings    │  │
│  │ [Change to Admin ▼]  [Revoke Access]           │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Role Permissions Guide                                 │
│                                                         │
│  ┌─────────────────┐  ┌─────────────────┐             │
│  │   SUPER_ADMIN   │  │      ADMIN      │             │
│  │ ✓ View all logs │  │ ✓ View logs     │             │
│  │ ✓ Assign roles  │  │ ✓ Manage users  │             │
│  │ ✓ Manage admins │  │ ✓ Export logs   │             │
│  │ ✓ Clear logs    │  │ ✗ No clear logs │             │
│  └─────────────────┘  └─────────────────┘             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Tasks

**Add New Admin User**
1. Enter email in "Assign New Role" form
2. Select "ADMIN" from dropdown
3. Click "Assign Role"
4. User becomes admin on next login

**Change User Role**
1. Find user in cards
2. Select new role from dropdown
3. Auto-updates immediately
4. Action is logged

**Remove Admin Access**
1. Find user in cards
2. Click "Revoke Access"
3. Confirm when prompted
4. User becomes regular user

---

## 🔑 Roles Explained

### SUPER_ADMIN (You are this)
```
┌──────────────────────────────┐
│       SUPER_ADMIN            │
├──────────────────────────────┤
│ ✓ Full system access         │
│ ✓ Manage other admins        │
│ ✓ View all logs              │
│ ✓ Clear log history          │
│ ✓ Export any data            │
│ ✓ Assign all role types      │
└──────────────────────────────┘
```

### ADMIN
```
┌──────────────────────────────┐
│         ADMIN                │
├──────────────────────────────┤
│ ✓ View admin logs            │
│ ✓ Manage bookings            │
│ ✓ Export logs                │
│ ✓ Assign user/operator roles │
│ ✗ Cannot clear logs          │
│ ✗ Cannot assign admin role   │
└──────────────────────────────┘
```

### OPERATOR
```
┌──────────────────────────────┐
│       OPERATOR               │
├──────────────────────────────┤
│ ✓ Manage trips               │
│ ✓ Manage bookings            │
│ ✓ View passengers            │
│ ✗ Cannot access admin logs   │
│ ✗ Cannot manage users        │
└──────────────────────────────┘
```

### USER (Regular)
```
┌──────────────────────────────┐
│          USER                │
├──────────────────────────────┤
│ ✓ Book trips                 │
│ ✓ View bookings              │
│ ✓ Search trips               │
│ ✓ Manage account             │
│ ✗ No admin access            │
│ ✗ No operator access         │
└──────────────────────────────┘
```

---

## 📋 Common Actions

### View Recent Activity
```
1. Go to Admin Dashboard
2. Look at top logs
3. Most recent first
4. Scroll to see more
5. Can search if needed
```

### Find Specific User's Actions
```
1. Go to Admin Dashboard
2. In Filter dropdown (Users)
3. Select user email
4. See only their actions
5. Click [View] for details
```

### Export Logs for Report
```
1. Go to Admin Dashboard
2. Apply filters if needed
3. Click [Export JSON]
4. Save file locally
5. Use for analysis
```

### Promote User to Admin
```
1. Go to User Management
2. Enter their email
3. Select "ADMIN" role
4. Click [Assign Role]
5. Done! They're now admin
```

### Remove Admin From User
```
1. Go to User Management
2. Find user in cards
3. Click [Revoke Access]
4. Confirm removal
5. They become regular user
```

---

## 🎨 Color Guide

### Action Colors
```
LOGIN          ► Blue      (#3b82f6)
LOGOUT         ► Gray      (#6b7280)
ASSIGN_ROLE    ► Green     (#10b981)
REVOKE_ROLE    ► Red       (#ef4444)
CREATE_BOOKING ► Purple    (#8b5cf6)
CANCEL_BOOKING ► Amber     (#f59e0b)
CLEAR_LOGS     ► Dark Red  (#dc2626)
EXPORT_LOGS    ► Cyan      (#0891b2)
```

### Role Badges
```
SUPER_ADMIN    ► Red       (#dc2626)
ADMIN          ► Blue      (#2563eb)
OPERATOR       ► Purple    (#7c3aed)
USER           ► Gray      (#6b7280)
```

### Status Colors
```
Success Alert  ► Green     (#d1fae5)
Error Alert    ► Red       (#fee2e2)
Info Link      ► Blue      (#dbeafe)
```

---

## 📱 Mobile View

### Admin Dashboard (Mobile)

```
┌─────────────────────────┐
│   Admin Dashboard       │
├─────────────────────────┤
│                         │
│  ┌─────────┐ ┌────────┐│
│  │  Total  │ │ Last   ││
│  │  Logs   │ │  24H   ││
│  │  487    │ │   23   ││
│  └─────────┘ └────────┘│
│                         │
│  ┌─────────┐ ┌────────┐│
│  │ Action  │ │ Active ││
│  │ Types   │ │ Users  ││
│  │   12    │ │   8    ││
│  └─────────┘ └────────┘│
│                         │
│  [Search...]           │
│  [Action ▼]            │
│  [Export JSON]         │
│  [Export CSV]          │
│                         │
│  Logs:                  │
│  ┌─────────────────────┐│
│  │ Jan 29, 10:30      ││
│  │ ASSIGN_ROLE        ││
│  │ amal@example.com   ││
│  │ [View]             ││
│  └─────────────────────┘│
│                         │
│  ┌─────────────────────┐│
│  │ Jan 29, 09:15      ││
│  │ LOGIN              ││
│  │ john@example.com   ││
│  │ [View]             ││
│  └─────────────────────┘│
│                         │
└─────────────────────────┘
```

---

## ⌨️ Keyboard Navigation

```
Tab     ► Move to next field
Shift+Tab ► Move to previous field
Enter   ► Click active button
Escape  ► Close details/modals
/       ► Focus search field
```

---

## 🔒 Security Notes

✅ **You Cannot:**
- Revoke your own admin role
- Delete another super admin
- Access logs you didn't create

✅ **What's Logged:**
- Who did what and when
- All role changes
- All exports
- Admin actions only

✅ **Best Practices:**
- Check logs regularly
- Export periodically
- Use strong passwords
- Grant minimal roles

---

## 🆘 Troubleshooting

**Q: Admin button not showing?**
- A: You may not be logged in as admin. Logout and login again.

**Q: Can't see other users' actions?**
- A: Only SUPER_ADMIN can see all logs. ADMIN can only see role actions.

**Q: Export button not working?**
- A: Check browser allows downloads. Try a different browser.

**Q: Role changes not showing?**
- A: Refresh the page (F5) to see updates.

**Q: Can't revoke my own role?**
- A: This is intentional for security. Use another super admin account.

---

## 📞 Help & Support

For issues:
1. Check [ADMIN_SYSTEM.md](./ADMIN_SYSTEM.md) for technical details
2. Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
3. Check browser console for errors (F12)
4. Try refreshing the page
5. Check localStorage: `localStorage.getItem('adminLogs')`

---

This guide covers all admin features. For more technical details, see the documentation files.
