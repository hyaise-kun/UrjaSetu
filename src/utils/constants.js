// Appliance Definitions with Icons and Intensity Mappings
export const APPLIANCES = {
    fan: {
        id: 'fan',
        name: 'Fan',
        icon: 'Fan', // Lucide icon name
        wattage: 75, // Watts
        intensity: {
            short: { label: 'Short', minutes: 30 },
            normal: { label: 'Normal', minutes: 120 }, // 2 hrs
            heavy: { label: 'Heavy', minutes: 360 }, // 6 hrs
        }
    },
    light: {
        id: 'light',
        name: 'Light',
        icon: 'Lamp',
        wattage: 20, // Watts (LED avg)
        intensity: {
            short: { label: 'Short', minutes: 15 },
            normal: { label: 'Normal', minutes: 60 }, // 1 hr
            heavy: { label: 'Heavy', minutes: 240 }, // 4 hrs
        }
    },
    ac: {
        id: 'ac',
        name: 'AC',
        icon: 'Snowflake',
        wattage: 1500, // Watts (1.5 ton estimate)
        intensity: {
            short: { label: 'Short', minutes: 60 }, // 1 hr
            normal: { label: 'Normal', minutes: 240 }, // 4 hrs
            heavy: { label: 'Heavy', minutes: 480 }, // 8 hrs
        }
    },
    fridge: {
        id: 'fridge',
        name: 'Fridge',
        icon: 'Refrigerator',
        wattage: 150, // Watts (Running avg)
        intensity: {
            short: { label: 'On', minutes: 1440 }, // Always on
            normal: { label: 'On', minutes: 1440 },
            heavy: { label: 'On', minutes: 1440 },
        }
    },
    tv: {
        id: 'tv',
        name: 'TV',
        icon: 'Tv',
        wattage: 100, // Watts
        intensity: {
            short: { label: 'Short', minutes: 60 },
            normal: { label: 'Normal', minutes: 180 }, // 3 hrs
            heavy: { label: 'Heavy', minutes: 360 }, // 6 hrs
        }
    },
    washing_machine: {
        id: 'washing_machine',
        name: 'Washing Machine',
        icon: 'Waves', // Closest to laundry
        wattage: 500, // Watts
        intensity: {
            short: { label: 'Quick', minutes: 30 },
            normal: { label: 'Normal', minutes: 60 },
            heavy: { label: 'Heavy', minutes: 120 },
        }
    },
    heater: {
        id: 'heater',
        name: 'Heater',
        icon: 'ThermometerSun',
        wattage: 1500, // Watts
        intensity: {
            short: { label: 'Short', minutes: 60 },
            normal: { label: 'Normal', minutes: 240 },
            heavy: { label: 'Heavy', minutes: 480 },
        }
    },
    geyser: {
        id: 'geyser',
        name: 'Geyser',
        icon: 'Droplets',
        wattage: 2000, // Watts
        intensity: {
            short: { label: 'Quick', minutes: 15 },
            normal: { label: 'Normal', minutes: 30 },
            heavy: { label: 'Heavy', minutes: 60 },
        }
    },
    custom: {
        id: 'custom',
        name: 'Custom',
        icon: 'Settings',
        wattage: 100, // Default wattage
        intensity: {
            short: { label: 'Short', minutes: 30 },
            normal: { label: 'Normal', minutes: 120 },
            heavy: { label: 'Heavy', minutes: 360 },
        }
    }
};

// Thresholds for day coloring (in total minutes)
// These are heuristic baselines, can be adjusted based on user owned appliances count
export const INTENSITY_THRESHOLDS = {
    LOW: 300,   // Below this is Green
    HIGH: 800,  // Above this is Red, in between is Yellow
};
