import type { Route } from "./+types/dashboard";
import { useOutletContext } from "react-router";
import type { ProtectedOutletContext } from "./protected";
import WeeklyDistanceChart from "../components/weekly-distance-chart";
import HeartRateChart from "../components/heart-rate-chart";
import WeeklyGoalChart from "../components/weekly-goal-chart";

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
    const { profile, statistics, activity } = useOutletContext<ProtectedOutletContext>();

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

            <div>
                <WeeklyDistanceChart data={activity} />
                <HeartRateChart data={activity} />
                <WeeklyGoalChart data={activity} />
            </div>
        </div>
    );
}
