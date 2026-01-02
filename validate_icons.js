import * as Icons from 'lucide-react';

const ICONS_TO_CHECK = [
    'Fan',
    'Lamp', // Used for Light
    'Snowflake',
    'Refrigerator',
    'Tv',
    'Waves', // Used for Washing Machine
    'ThermometerSun', // Used for Heater
    'Droplets', // Used for Geyser
    'Settings',
    'Check', // Used in ApplianceCard
    'ChevronLeft', 'ChevronRight', 'X', 'Calendar', // Used in CalendarLogger
    'Sun', 'Moon', 'Sunrise', // Used in WelcomeCard
    'CalendarCheck', // Used in StreakCard
    'AlertTriangle', 'RefreshCw' // Used in ErrorBoundary
];

console.log('Checking icons...');
const missing = [];
ICONS_TO_CHECK.forEach(icon => {
    if (!Icons[icon]) {
        console.error(`MISSING ICON: ${icon}`);
        missing.push(icon);
    } else {
        // console.log(`OK: ${icon}`);
    }
});

if (missing.length === 0) {
    console.log('All icons verified successfully.');
} else {
    console.log('Found missing icons:', missing);
    process.exit(1);
}
