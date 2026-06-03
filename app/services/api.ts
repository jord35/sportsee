const BASE_URL = "http://localhost:8000";

export type UserProfile = {
    firstName: string;
    lastName: string;
    createdAt: string;
    age: number;
    weight: number;
    height: number;
    profilePicture: string;
};

export type UserStatistics = {
    totalDistance: string;
    totalSessions: number;
    totalDuration: number;
};

export type UserActivitySession = {
    date: string;
    distance: number;
    duration: number;
    heartRate: { min: number; max: number; average: number };
    caloriesBurned: number;
};

export type CurrentUserData = {
    profile: UserProfile;
    statistics: UserStatistics;
    activity: UserActivitySession[];
};

export class UnauthorizedError extends Error {
    status: number;

    constructor(message = "Session invalide", status = 401) {
        super(message);
        this.name = "UnauthorizedError";
        this.status = status;
    }
}

function getToken(): string | null {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem("sportsee_token");
}

function authHeaders(): Record<string, string> {
    const token = getToken();
    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

export async function loginUser(
    username: string,
    password: string,
): Promise<{ token: string; userId: string }> {
    const response = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Identifiants invalides");
    }

    return response.json();
}

export async function getUserInfo(): Promise<{
    profile: UserProfile;
    statistics: UserStatistics;
}> {
    const response = await fetch(`${BASE_URL}/api/user-info`, {
        headers: authHeaders(),
    });

    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            throw new UnauthorizedError("Session expirée", response.status);
        }
        throw new Error(`Erreur ${response.status}: Impossible de charger le profil`);
    }

    return response.json();
}

export async function getUserActivity(
    startWeek: string,
    endWeek: string,
): Promise<UserActivitySession[]> {
    const response = await fetch(
        `${BASE_URL}/api/user-activity?startWeek=${startWeek}&endWeek=${endWeek}`,
        { headers: authHeaders() },
    );

    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            throw new UnauthorizedError("Session expirée", response.status);
        }
        throw new Error(`Erreur ${response.status}: Impossible de charger les sessions`);
    }

    return response.json();
}

export async function getCurrentUserData(): Promise<CurrentUserData> {
    const now = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(now.getMonth() - 6);

    const startWeek = sixMonthsAgo.toISOString().split("T")[0];
    const endWeek = now.toISOString().split("T")[0];

    const [userInfo, activity] = await Promise.all([
        getUserInfo(),
        getUserActivity(startWeek, endWeek),
    ]);

    return {
        profile: userInfo.profile,
        statistics: userInfo.statistics,
        activity,
    };
}
