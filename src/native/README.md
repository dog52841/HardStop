# Native App Blocking Module

This directory contains the native Android module for app blocking functionality.

## Requirements

App blocking requires three Android permissions:

1. **Usage Stats Permission** - To detect when apps are launched
2. **Accessibility Service** - To monitor foreground apps in real-time
3. **Display Over Apps** - To show the blocking overlay

## Setup (Development Build)

When you're ready to build a development version (not Expo Go):

### 1. Run Prebuild
```bash
npx expo prebuild
```

### 2. Add to AndroidManifest.xml
The following will be automatically added via config plugin:

```xml
<!-- Permissions -->
<uses-permission android:name="android.permission.PACKAGE_USAGE_STATS" tools:ignore="ProtectedPermissions" />
<uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />

<!-- Accessibility Service -->
<service
    android:name=".blocking.AppBlockerAccessibilityService"
    android:label="HardStop Blocker"
    android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE"
    android:exported="false">
    <intent-filter>
        <action android:name="android.accessibilityservice.AccessibilityService" />
    </intent-filter>
    <meta-data
        android:name="android.accessibilityservice"
        android:resource="@xml/accessibility_service_config" />
</service>
```

### 3. Create Accessibility Config
Create `android/app/src/main/res/xml/accessibility_service_config.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<accessibility-service xmlns:android="http://schemas.android.com/apk/res/android"
    android:accessibilityEventTypes="typeWindowStateChanged"
    android:accessibilityFeedbackType="feedbackGeneric"
    android:accessibilityFlags="flagDefault"
    android:canRetrieveWindowContent="false"
    android:notificationTimeout="100"
    android:packageNames=""
    android:description="@string/accessibility_service_description" />
```

### 4. Add Strings
Add to `android/app/src/main/res/values/strings.xml`:

```xml
<string name="accessibility_service_description">
    HardStop needs this permission to detect when you open blocked apps and show the blocking screen.
</string>
```

## How It Works

1. **AccessibilityService** monitors all window changes
2. When a blocked app moves to foreground, it sends an event
3. The React Native bridge receives this event
4. FrictionOverlay is shown over the app
5. User must complete friction task (wait/breathe/justify) to proceed
6. If dismissed, the blocked app is sent to background

## Testing Without Native Module

In Expo Go, the app uses simulated blocking:
- Mock data shows realistic stats
- Clicking "Open anyway" triggers the FrictionOverlay
- All friction mechanics (delay, breathing, justification) work
- Stats are tracked locally

## Building for Production

```bash
# Generate native projects
npx expo prebuild

# Build Android APK
cd android && ./gradlew assembleRelease

# Or use EAS Build
eas build --platform android
```
