# UI/UX Design Prompt for Smart Home Automation App

Use this prompt in **Figma AI**, **Stitch**, **Uizard**, or any AI design tool to generate mockups matching the implemented app.

---

## Global Design Prompt

> Design a mobile smart home automation app with a **clean, modern light theme**. The app uses a white (#FFFFFF) background with light gray (#F5F7FA) surfaces, blue (#4A90D9) as the primary accent, green (#34C759) for success/online states, orange (#FF9500) for warnings, and red (#FF3B30) for alerts. Use rounded cards (12-16px border radius) with subtle shadows, Ionicons for iconography, and a bottom tab navigation with 5 tabs: Dashboard, Devices, Cameras, Schedules, Settings. The overall feel should be professional, friendly, and accessible with generous whitespace and clear visual hierarchy.

---

## Screen-by-Screen Prompts

### Screen 1: Login Screen

> Design a mobile login screen for a smart home app. Light white background. Centered layout with:
> - A large circular blue icon container (80x80px) with a home icon at the top
> - App title "Smart Home" in bold 28px dark text
> - Subtitle "Control your home from anywhere" in gray
> - Two input fields with left-aligned icons: email (mail icon) and password (lock icon), both with light gray background (#F5F7FA) and rounded borders
> - A password visibility toggle (eye icon) on the right of the password field
> - A solid blue (#4A90D9) "Sign In" button, full width, 52px height, rounded
> - A bordered "Continue with Demo Mode" button with play icon and blue text
> - Footer text "Don't have an account? Sign Up" with blue link
> - No dark mode, keep everything bright and clean

### Screen 2: Sign Up Screen

> Design a mobile registration screen for a smart home app. Light white background. Centered layout with:
> - Title "Create Account" in bold 28px
> - Subtitle "Set up your smart home profile" in gray
> - Four input fields with icons: Full name (person icon), Email (mail icon), Password (lock icon), Confirm password (lock icon)
> - Each input: light gray background, rounded borders, icon on left
> - Password toggle eye icon on the right
> - Solid blue "Create Account" button, full width
> - Footer: "Already have an account? Sign In" in blue link
> - Clean, minimal, consistent with login screen styling

### Screen 3: Dashboard Screen

> Design a smart home dashboard mobile screen. Light gray (#F5F7FA) background. Content:
> - Header: "Welcome Home" bold title, "Everything is under control" subtitle, with a pill-shaped connection badge showing green dot + "Connected" on the right
> - Stats row: 3 equal cards showing Active devices count (green power icon), Online count (blue wifi icon), Alerts count (red bell icon). White cards with subtle shadow.
> - Temperature chart card: White card with "Temperature" label, current value "24.5°C" in red on the right, a smooth curved area line chart in red/pink below with labeled X axis (hours)
> - Humidity chart card: Same layout but in blue color, showing percentage
> - "Quick Controls" section: 2x2 grid of white cards. Each card has a large icon (bulb, snowflake, lock), device name, and ON/OFF status. Active cards have light blue background tint and blue border.
> - If motion is detected: a pink/red banner at bottom with walking icon, "Motion Detected" title and "Activity at front entrance" subtitle
> - Bottom tab bar: 5 tabs (home, grid, camera, clock, settings) with blue active state

### Screen 4: Devices Screen

> Design a device management screen for a smart home app. Light gray background.
> - Header: "Devices" bold title, subtitle "X of Y devices online"
> - Horizontal scrollable room filter chips: "All", "Living Room", "Bedroom", "Kitchen", "Entrance" etc. Active chip is solid blue with white text, inactive are white with gray border
> - Sections with icon + title: "Lighting" (bulb icon, orange), "HVAC" (snowflake, blue), "Security" (shield, green), "Sensors" (thermometer, red), "Cameras" (camera, blue)
> - Under each section: 2-column grid of device cards. Each card shows: icon in a rounded square container, online/offline dot indicator, device name, room name in gray, value if applicable (e.g. "24°C"), and ON/OFF status text (green when on, gray when off)
> - Active device cards have light blue tint background with blue border
> - Clean spacing between sections

### Screen 5: Cameras & Security Screen

> Design a security/cameras screen for a smart home app. Light gray background.
> - Header: "Security" bold title, "Cameras & Alerts" subtitle
> - Tab switcher: rounded segmented control with "Cameras" and "Alerts (2)" tabs. Active tab has gray background tint.
> - Camera feed cards (when Cameras tab active): Full-width white cards with:
>   - 160px tall gray preview area showing a camera icon centered. If online, show a red "LIVE" badge with pulsing dot. If offline, show "OFFLINE" text.
>   - Below: camera name (bold), location, last motion time with walking icon
>   - Green/gray dot for online status
> - Show 4 camera cards: "Front Door", "Backyard", "Garage" (offline), "Living Room"
> - Alerts tab: List of alert items with colored icon containers (orange for motion, red for intrusion), message text, time ago text, and blue unread dot for unread alerts

### Screen 6: Schedules Screen

> Design an automation schedules screen for a smart home app. Light gray background.
> - Header row: "Schedules" title + "Automation & Energy Saving" subtitle on left, blue circular "+" add button on right
> - Info banner: Light orange (#FFF8EE) card with lightning icon, "Energy Optimization" title, and description text about reducing energy usage
> - Schedule cards: White rounded cards with:
>   - Top row: schedule name (bold) + device name in gray, toggle switch on right
>   - Bottom row: time in large blue bold text with clock icon, and row of 7 small circular day indicators (M T W T F S S). Active days are blue circles with white text, inactive are gray
>   - Small red trash icon for delete
> - Show 3 example schedules: "Night Mode" (23:00, all days), "Morning Lights" (06:30, weekdays), "AC Schedule" (17:00, weekdays, disabled)

### Screen 7: Settings Screen

> Design a settings screen for a smart home app. Light gray background.
> - Title: "Settings" bold
> - Profile card: White card with avatar circle (blue background, person icon), user name, email, and green connection dot
> - Sections with uppercase gray labels: "Connection", "Notifications", "Energy", "About"
> - Each section is a white card with list items. Each item: colored icon in rounded square, title text, optional subtitle in gray, and either a chevron arrow or toggle switch on right
> - Connection section: MQTT Broker (wifi icon, blue), Devices (chip icon, green)
> - Notifications: Push Notifications (bell icon, orange, with toggle), Motion Alerts (walk icon, red, with toggle)
> - Energy: Energy Saving Mode (leaf icon, green, with toggle)
> - About: App Version "1.0.0" (info icon), Privacy Policy (document icon)
> - Red bordered "Sign Out" button at bottom with logout icon

---

## Design Specifications

### Colors
```
Primary:          #4A90D9 (Blue)
Primary Light:    #7AB3E8
Secondary:        #34C759 (Green)
Accent:           #FF9500 (Orange)
Danger:           #FF3B30 (Red)
Background:       #FFFFFF (White)
Surface:          #F5F7FA (Light Gray)
Text Primary:     #1A1A2E (Near Black)
Text Secondary:   #6B7280 (Gray)
Text Light:       #9CA3AF (Light Gray)
Border:           #E5E7EB
```

### Typography
```
Title:            28px, Bold (700)
Heading:          24px, Bold (700)
Subheading:       20px, Bold (700)
Body Large:       17px, Regular/Medium
Body:             15px, Regular
Caption:          13px, Medium (500)
Small:            11px, Medium (500)
```

### Spacing
```
xs: 4px | sm: 8px | md: 12px | lg: 16px | xl: 20px | xxl: 24px | xxxl: 32px
```

### Component Specifications
```
Card Border Radius:    16px
Button Border Radius:  12px
Input Height:          52px
Button Height:         52px
Tab Bar Height:        60px
Icon Size (cards):     24px
Icon Size (tabs):      24px
Shadow:                0px 2px 8px rgba(0,0,0,0.06)
```

### Navigation
```
Type: Bottom Tab Navigation (5 tabs)
Tabs: Dashboard | Devices | Cameras | Schedules | Settings
Icons: Ionicons (iOS style)
Active Color: #4A90D9
Inactive Color: #6B7280
```

### Device Types & Icons
```
Light:      bulb / bulb-outline
HVAC:       snow / snow-outline
Lock:       lock-closed / lock-open
Sensor:     thermometer
Camera:     videocam / videocam-outline
```

---

## User Flow

```
Login Screen
  ├── Sign In → Dashboard (Main Tabs)
  ├── Demo Mode → Dashboard (Main Tabs)
  └── Sign Up → Signup Screen → Dashboard (Main Tabs)

Main Tabs:
  ├── Dashboard (home)
  ├── Devices (grid)
  ├── Cameras (videocam)
  ├── Schedules (time)
  └── Settings (settings) → Sign Out → Login Screen
```

---

## Notes for Designers

1. **Theme:** Light/Bright only (no dark mode)
2. **Platform:** Mobile (iPhone & Android), portrait orientation
3. **Design Frame:** Use iPhone 14/15 frame (390x844px)
4. **Font:** System font (San Francisco for iOS, Roboto for Android)
5. **Icons:** Ionicons library (outline style for inactive, filled for active)
6. **Cards:** Always white with 1px #E5E7EB border and subtle shadow
7. **Active states:** Light blue tint (#F0F7FF) background with blue border
8. **Scrollable:** Dashboard, Devices, Cameras, and Settings screens are vertically scrollable
9. **Charts:** Smooth curved area charts with gradient fill (20% opacity start, 1% end)
10. **Accessibility:** Minimum 44px touch targets, sufficient color contrast
