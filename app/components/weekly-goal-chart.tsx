import {
    PieChart,
    Pie,
    ResponsiveContainer,
} from "recharts";
import type { UserActivitySession } from "../services/api";

function compterSessionsDerniereSemaine(sessions: UserActivitySession[]): number {
    if (sessions.length === 0) return 0;

    const lastSession = new Date(sessions[sessions.length - 1].date);
    const dayOfWeek = lastSession.getDay();
    const monday = new Date(lastSession);
    monday.setDate(lastSession.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return sessions.filter(session => {
        const d = new Date(session.date);
        return d >= monday && d <= sunday;
    }).length;
}

const WEEKLY_GOAL = 6;

interface WeeklyGoalChartProps {
    data: UserActivitySession[];
}

export default function WeeklyGoalChart({ data }: WeeklyGoalChartProps) {
    const sessionsReussies = Math.min(compterSessionsDerniereSemaine(data), WEEKLY_GOAL);
    const restantes = WEEKLY_GOAL - sessionsReussies;

    const pieData = [
        { name: "Réalisées", value: sessionsReussies, fill: "#3B82F6" },
        { name: "Restantes", value: restantes, fill: "#1E3A5F" },
    ];

    return (
        <div>
            <p>Courses hebdomadaires</p>
            <p>
                {sessionsReussies} sur objectif de {WEEKLY_GOAL}
            </p>
            <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                    <Pie
                        data={pieData}
                        innerRadius={60}
                        outerRadius={90}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
