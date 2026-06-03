export interface ActivitySession {
    date: string;
    distance: number;
    duration: number;
    heartRate: {
        min: number;
        max: number;
        average: number;
    };
    caloriesBurned: number;
}

export interface UserProfile {
    firstName: string;
    lastName: string;
    createdAt: string;
    age: number;
    weight: number;
    height: number;
    profilePicture: string;
}

export interface UserStatistics {
    totalDistance: string;
    totalSessions: number;
    totalDuration: number;
}

export interface UserData {
    profile: UserProfile;
    statistics: UserStatistics;
    activity: ActivitySession[];
}

export const userDataMock: UserData = {
    profile: {
        firstName: "Sophie",
        lastName: "Martin",
        createdAt: "2025-01-01",
        age: 32,
        weight: 60,
        height: 165,
        profilePicture: "http://localhost:8000/images/sophie.jpg",
    },
    statistics: {
        totalDistance: "2250.2",
        totalSessions: 348,
        totalDuration: 14625,
    },
    activity: [

        {
            date: "2026-01-04",
            distance: 5.5,
            duration: 36,
            heartRate: { min: 142, max: 177, average: 164 },
            caloriesBurned: 390,
        },
        {
            date: "2026-01-11",
            distance: 6.3,
            duration: 41,
            heartRate: { min: 141, max: 177, average: 163 },
            caloriesBurned: 445,
        },
        {
            date: "2026-01-18",
            distance: 4.8,
            duration: 31,
            heartRate: { min: 143, max: 178, average: 166 },
            caloriesBurned: 345,
        },
        {
            date: "2026-01-25",
            distance: 7,
            duration: 45,
            heartRate: { min: 140, max: 176, average: 162 },
            caloriesBurned: 490,
        },
        {
            date: "2026-02-01",
            distance: 5.8,
            duration: 38,
            heartRate: { min: 142, max: 177, average: 164 },
            caloriesBurned: 410,
        },
        {
            date: "2026-02-08",
            distance: 8.2,
            duration: 53,
            heartRate: { min: 139, max: 178, average: 162 },
            caloriesBurned: 570,
        },
        {
            date: "2026-02-15",
            distance: 6.5,
            duration: 42,
            heartRate: { min: 141, max: 176, average: 163 },
            caloriesBurned: 460,
        },
        {
            date: "2026-02-22",
            distance: 7.4,
            duration: 48,
            heartRate: { min: 140, max: 177, average: 162 },
            caloriesBurned: 520,
        },
        {
            date: "2026-03-01",
            distance: 5.3,
            duration: 35,
            heartRate: { min: 143, max: 178, average: 165 },
            caloriesBurned: 380,
        },
        {
            date: "2026-03-08",
            distance: 8,
            duration: 52,
            heartRate: { min: 139, max: 177, average: 161 },
            caloriesBurned: 555,
        },
        {
            date: "2026-03-15",
            distance: 6.7,
            duration: 43,
            heartRate: { min: 141, max: 176, average: 163 },
            caloriesBurned: 470,
        },
        {
            date: "2026-03-19",
            distance: 5,
            duration: 33,
            heartRate: { min: 143, max: 178, average: 165 },
            caloriesBurned: 360,
        },
        {
            date: "2026-03-22",
            distance: 9.5,
            duration: 62,
            heartRate: { min: 138, max: 179, average: 160 },
            caloriesBurned: 660,
        },
        {
            date: "2026-03-29",
            distance: 7.2,
            duration: 46,
            heartRate: { min: 140, max: 177, average: 162 },
            caloriesBurned: 500,
        },
        {
            date: "2026-04-05",
            distance: 8.8,
            duration: 57,
            heartRate: { min: 139, max: 178, average: 161 },
            caloriesBurned: 610,
        },
        {
            date: "2026-04-12",
            distance: 6.5,
            duration: 42,
            heartRate: { min: 141, max: 177, average: 163 },
            caloriesBurned: 460,
        },
        {
            date: "2026-04-19",
            distance: 10,
            duration: 65,
            heartRate: { min: 137, max: 179, average: 160 },
            caloriesBurned: 690,
        },
        {
            date: "2026-04-26",
            distance: 7.5,
            duration: 48,
            heartRate: { min: 140, max: 177, average: 162 },
            caloriesBurned: 525,
        },
        {
            date: "2026-05-03",
            distance: 6.8,
            duration: 44,
            heartRate: { min: 141, max: 176, average: 163 },
            caloriesBurned: 480,
        },
        {
            date: "2026-05-10",
            distance: 9.2,
            duration: 60,
            heartRate: { min: 138, max: 178, average: 161 },
            caloriesBurned: 640,
        },
        {
            date: "2026-05-13",
            distance: 5.5,
            duration: 36,
            heartRate: { min: 142, max: 178, average: 165 },
            caloriesBurned: 390,
        },
        {
            date: "2026-05-17",
            distance: 7.8,
            duration: 50,
            heartRate: { min: 140, max: 177, average: 162 },
            caloriesBurned: 545,
        },
    ],

};
