# 🚌 Transport Management - Admin Guide

## Overview

The Transport Management feature allows admins to:
- ✅ Add new stations/stops
- ✅ Stop/deactivate stations
- ✅ Delete stations
- ✅ Add new bus trips
- ✅ Edit bus timings and details
- ✅ Delete bus trips
- ✅ View all stations and trips
- ✅ Search trips by route, operator, etc.

---

## Accessing Transport Management

### From Admin Menu
1. Look for the ⚙️ **Admin** button in header
2. Click it to see dropdown menu
3. Select **🚌 Transport Management**
4. Or navigate directly to `/admin/transport`

### User Requirements
- Must be logged in as **ADMIN** or **SUPER_ADMIN**
- Regular users cannot access this page

---

## Station Management

### Adding a New Station

1. **Go to Stations Tab**
   - Click "Stations" tab at the top

2. **Fill in Station Details**
   - **Station Code**: 3-letter code (e.g., DEL, BOM)
   - **Station Name**: Full station name (e.g., New Delhi)

3. **Click "Add Station"**
   - Station appears in the list below
   - Message confirms success

### Stopping a Station

When you "Stop" a station:
- It becomes inactive
- Users can still see it but can't book
- Station appears faded in the list
- Button changes to "Activate"

**To Stop a Station:**
1. Find station in list
2. Click "Stop" button
3. Status changes to 🔴 Inactive

### Activating a Station

1. Find inactive station in list
2. Click "Activate" button
3. Station becomes active again (🟢 Active)

### Deleting a Station

⚠️ **Warning**: This cannot be undone!

1. Find station in list
2. Click trash icon 🗑️
3. Confirm deletion
4. Station is removed permanently

---

## Bus Timing Management

### Adding a New Bus Trip

1. **Go to Bus Timings Tab**
   - Click "Bus Timings" tab

2. **Fill in Required Fields**
   - **From Station**: Select departure point
   - **To Station**: Select arrival point
   - **Departure Time**: e.g., "04:30 PM"
   - **Arrival Time**: e.g., "08:35 AM"

3. **Fill Optional Details**
   - **Operator**: Bus company name
   - **Price**: Ticket price in ₹
   - **Seats Available**: Number of seats
   - **Bus Class**: Sleeper, Seater, Premium, Standard
   - **Bus Type**: e.g., "AC Sleeper"
   - **Boarding Point**: Pickup location

4. **Click "Add Trip"**
   - Trip appears in the table below
   - Automatically logged in admin logs

### Editing Bus Timings

1. **Find the Trip**
   - Search if needed
   - Look in the trips table

2. **Click Edit Icon** ✏️
   - Form populates with trip details
   - Title changes to "Edit Bus Timing"

3. **Update Details**
   - Modify any field
   - Change times, operator, price, etc.

4. **Click "Update Trip"**
   - Changes are saved
   - Table updates
   - Action is logged

5. **To Cancel**
   - Click "Cancel" button
   - Returns to add new trip form

### Deleting a Bus Trip

1. **Find the Trip**
   - Use search to find it

2. **Click Delete Icon** 🗑️
   - Confirm deletion when prompted

3. **Trip is Removed**
   - Permanently deleted
   - Action is logged

---

## Searching and Filtering

### Search Bus Trips

**Search By:**
- Route: "DEL-BOM"
- Operator name: "Ashok Travels"
- Any field in the trip

**How to Search:**
1. Go to Bus Timings tab
2. Type in search box
3. Results update instantly

---

## Statistics Dashboard

At the top of Transport Management, see:
- **Total Stations**: All stations (active + inactive)
- **Active**: 🟢 Stations currently operating
- **Inactive**: 🔴 Stopped stations
- **Bus Trips**: Total trips in system

---

## Data Persistence

All changes are saved to **localStorage**:
- Stations list
- Bus trips list
- All changes persist after page refresh

---

## Admin Logging

Every action is automatically logged:

### Logged Actions:
- `ADD_STATION` - New station added
- `STOP_STATION` - Station deactivated
- `ADD_STATION` - Station reactivated
- `DELETE_STATION` - Station deleted
- `ADD_BUS_TRIP` - New trip added
- `EDIT_BUS_TIMING` - Trip timing updated
- `DELETE_BUS_TRIP` - Trip deleted

**View Logs:**
1. Go to Admin Dashboard
2. Filter by action type
3. See who made changes and when

---

## Common Tasks

### Task 1: Add a New Route

```
1. Add both stations (if needed)
   - From station
   - To station

2. Add the bus trip
   - Fill all details
   - Set timing
   - Set price

3. Verify
   - See trip in table
   - Search to confirm
```

### Task 2: Update Bus Timing

```
1. Search for the trip
2. Click edit icon
3. Change departure/arrival time
4. Click update
5. Done!
```

### Task 3: Stop a Station for Maintenance

```
1. Find station in list
2. Click "Stop" button
3. Station becomes inactive
4. Users see but can't book
```

### Task 4: Deactivate Old Routes

```
1. Search for trips on that route
2. Delete one by one
3. Or stop the station (affects all trips)
```

---

## Form Fields Explained

### Station Fields
- **Code**: 3-letter identifier (required)
- **Name**: Full station name (required)

### Trip Fields (Required)
- **From Station**: Departure point
- **To Station**: Arrival point
- **Departure Time**: Start time
- **Arrival Time**: End time

### Trip Fields (Optional)
- **Operator**: Bus company
- **Price**: Ticket cost in rupees
- **Seats Available**: Available seats
- **Bus Class**: Type of seating
- **Bus Type**: AC/Non-AC, Sleeper/Seater
- **Boarding Point**: Specific pickup location

---

## Tips & Best Practices

### ✅ Do's
- ✅ Use standard time format (HH:MM AM/PM)
- ✅ Use 3-letter codes for stations
- ✅ Keep operator names consistent
- ✅ Update timings when routes change
- ✅ Regularly check logs for changes

### ❌ Don'ts
- ❌ Don't delete active routes suddenly
- ❌ Don't use confusing station codes
- ❌ Don't enter invalid times
- ❌ Don't leave required fields empty
- ❌ Don't forget to update prices

---

## Troubleshooting

### Q: Changes not appearing?
**A:** Refresh the page (F5). Data is stored in localStorage.

### Q: Can't add trip - getting error?
**A:** Check:
- From and To stations are different
- All required fields are filled
- Time format is correct

### Q: Station won't delete?
**A:** Confirm the deletion in the popup. It's permanent!

### Q: Can't find a trip?
**A:** Use search by operator name or route.

### Q: Changes disappeared?
**A:** 
- Check if browser localStorage is enabled
- Check if you have enough storage space
- Try opening in different browser

---

## Statistics

### Track Your Data
- View total stations count
- See active vs inactive
- Count total bus trips
- Monitor changes in logs

### Export for Reports
1. Go to Admin Dashboard
2. Export logs to CSV
3. Import to Excel for analysis

---

## Security Features

### Protected Access
- Only admins can access
- Regular users cannot see transport management
- All changes logged with user info

### Audit Trail
- Every action recorded
- Timestamp included
- User who made change identified

---

## Related Pages

- **Admin Dashboard** (`/admin`) - View and export all logs
- **User Management** (`/admin/users`) - Manage admin roles
- **Transport Management** (`/admin/transport`) - **This page**

---

## Support

### For Issues:
1. Check form validation errors (red borders)
2. Ensure all required fields are filled
3. Check admin logs for action history
4. Review this guide for procedures

### For Technical Help:
- Check browser console (F12)
- Look at admin logs for patterns
- Review localStorage data

---

## Example Workflows

### Workflow 1: New Route Launch
```
1. Add "From" station (if new)
2. Add "To" station (if new)
3. Add first trip
4. Add return trip (opposite direction)
5. Set prices and timings
6. Verify in list
7. Check logs
```

### Workflow 2: Update All Timings for a Route
```
1. Search for route (e.g., "DEL-BOM")
2. Edit first trip - update timing
3. Edit second trip - update timing
4. Repeat for all
5. Verify changes in list
```

### Workflow 3: Seasonal Route Management
```
Summer:
1. Add peak season routes
2. Increase seat availability
3. Monitor logs

Winter:
1. Reduce operations
2. Stop some routes
3. Update prices if needed
```

---

## Key Metrics to Track

- **Total Stations**: Should grow over time
- **Active Routes**: Key indicator of operations
- **Trip Frequency**: How many daily routes
- **Changes per Day**: Admin activity level

---

## Summary

The Transport Management feature gives admins full control over:
- 🏢 Station network
- 🚌 Bus operations
- ⏰ Timing management
- 💰 Pricing
- 📊 Operations tracking

Use it to manage your bus booking platform's entire transport operations!

---

**Last Updated**: January 29, 2026  
**Feature Status**: ✅ Active  
**Admin Required**: ADMIN or SUPER_ADMIN
