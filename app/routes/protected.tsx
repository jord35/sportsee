import { Outlet, redirect, useNavigate } from "react-router";
import { useAuth } from "../contexts/auth";
import { getCurrentUserData } from "../services/api";
import type { Route } from "./+types/protected";

export type ProtectedOutletContext = {
    profile: {
        firstName: string;
        lastName: string;
        createdAt: string;
        age: number;
        weight: number;
        height: number;
        profilePicture: string;
    };
    statistics: {
        totalDistance: string;
        totalSessions: number;
        totalDuration: number;
    };
    activity: Array<{
        date: string;
        distance: number;
        duration: number;
        heartRate: { min: number; max: number; average: number };
        caloriesBurned: number;
    }>;
};


export async function clientLoader({ }: Route.ClientLoaderArgs) {
    const token =
        typeof window !== "undefined"
            ? sessionStorage.getItem("sportsee_token")
            : null;
    if (!token) {
        return redirect("/login");
    }
    const data = await getCurrentUserData();
    return data;
}

export default function ProtectedLayout({ loaderData }: Route.ComponentProps) {
    const { logout, token } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <div >
            {/* Header / Navbar */}
            <header >
                <h1 >SportSee</h1>

                <div >
                    {token && (
                        <span >
                            Connecté
                        </span>
                    )}
                    <button
                        type="button"
                        onClick={handleLogout}

                    >
                        Déconnexion
                    </button>
                </div>
            </header>

            {/* Main content area */}
            <main >
                <Outlet context={loaderData} />
            </main>
        </div>
    );
}
