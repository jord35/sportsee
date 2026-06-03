import type { Route } from "./+types/dashboard";
import { useOutletContext } from "react-router";
import type { ProtectedOutletContext } from "./protected";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "SportSee - Tableau de bord" },
        {
            name: "description",
            content: "Votre tableau de bord SportSee",
        },
    ];
}

export default function Dashboard() {
    const { profile, statistics } = useOutletContext<ProtectedOutletContext>();

    return (
        <div>
            <div>
                <h2>Bonjour {profile.firstName}</h2>
            </div>

            <p>Bienvenue sur votre espace personnel SportSee.</p>

            <div>
                <div>
                    <p>Distance totale</p>
                    <p>{statistics.totalDistance} km</p>
                </div>
                <div>
                    <p>Sessions</p>
                    <p>{statistics.totalSessions}</p>
                </div>
                <div>
                    <p>Duree totale</p>
                    <p>{Math.round(statistics.totalDuration / 60)} h</p>
                </div>
                <div>
                    <p>Age</p>
                    <p>{profile.age} ans</p>
                </div>
            </div>
        </div>
    );
}
