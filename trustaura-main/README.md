# TrustAura - Thalassemia Management App

## Project Structure

The application has been segregated into modular components for better organization and maintainability.

```
TrustAura/
├── index.html                 # Main HTML file (entry point)
├── css/
│   └── styles.css            # All CSS styles
└── js/
    ├── database.js           # Local storage database management
    ├── auth.js              # Authentication & login
    ├── utils.js             # Utility functions
    ├── home.js              # Home screen (dashboard)
    ├── donors.js            # Blood donors/IRCS blood banks
    ├── medicines.js         # Medicine reminders
    ├── transfusion.js       # Blood transfusion tracking
    ├── hemoglobin.js        # Hemoglobin tracking with charts
    ├── appointments.js      # Doctor appointments
    └── profile.js           # User profile & identity card
```

## Features

### 1. **Authentication** (auth.js)
- Login screen with email/password
- Sign up screen with thalassemia type selection
- Session management
- Form validation

### 2. **Dashboard/Home Screen** (utils.js)
- Greeting card with patient stats
- Quick actions grid
- Emergency support button
- Medicine count and transfusion days tracking

### 3. **Blood Donors** (donors.js)
- IRCS Blood Banks database
- Search by state
- Contact information (phone, email)
- Direct call and email links

### 4. **Medicine Reminders** (medicines.js)
- Add medicines with dose and frequency
- Time-based reminders
- View all medicines

### 5. **Transfusion Tracker** (transfusion.js)
- Log blood transfusions
- Track units, date, blood type, hospital
- View transfusion history

### 6. **Hemoglobin Tracking** (hemoglobin.js)
- Log hemoglobin readings
- Visual chart using Chart.js
- Track readings over time
- Profile page chart view

### 7. **Appointments** (appointments.js)
- Book doctor appointments
- Track appointment status
- View scheduled appointments

### 8. **Profile** (profile.js)
- Upload profile photo
- Edit personal information
- Digital identity card
- Hemoglobin chart in profile

### 9. **Database** (database.js)
- Local storage-based database
- IRCS Blood Banks dataset
- Medicine records
- Transfusion history
- Hemoglobin readings
- Appointments

## How to Run

1. **Extract/Save Files**: Ensure all files are in the correct folder structure
2. **Open in Browser**: Open `index.html` in any modern web browser
3. **No Server Required**: Everything runs locally in the browser
4. **Test Login**: 
   - Create a test account with any email (e.g., test@example.com)
   - Password: any 6+ character password
   - Select thalassemia type

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern responsive styling with CSS variables
- **Vanilla JavaScript**: No frameworks, pure JS
- **Chart.js**: Data visualization
- **LocalStorage**: Client-side data persistence
- **Mobile-first**: Responsive design for all devices

## Data Storage

All data is stored in browser's **localStorage**:
- `thalCareDB`: Main database (medicines, transfusions, hemoglobin, appointments)
- `authEmail`: Current user email
- `authName`: Current user name
- `authToken`: Session token
- `thalCareProfile`: User profile data
- `thalCareProfilePhoto`: User profile photo (base64)

## Features Highlights

✅ Completely offline - works without internet
✅ Responsive design - works on mobile, tablet, desktop
✅ No installation required - just open HTML file
✅ Data privacy - all data stored locally, nothing sent to servers
✅ Beautiful UI - modern design with smooth animations
✅ Patient-centric - built specifically for thalassemia management
✅ Charts & Analytics - visualize health trends

## File Sizes Optimized

- CSS is minified for faster loading
- JavaScript is modular and efficient
- No unnecessary dependencies or libraries

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Future Enhancements

- Backend integration for cloud sync
- Push notifications for reminders
- Export data as PDF
- Multi-user support
- Dark mode
- Offline PWA support

---

**Created for**: Thalassemia patient care and management
**License**: Open Source
