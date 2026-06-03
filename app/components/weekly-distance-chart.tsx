import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import type { UserActivitySession } from "../services/api";

function getWeekNumber(date: Date): number {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const diff = date.getTime() - startOfYear.getTime();
    return Math.ceil((diff / 86400000 + startOfYear.getDay() + 1) / 7);
}

function groupByWeek(sessions: UserActivitySession[]): { week: string; distance: number }[] {
    const last4Weeks = sessions.slice(-28);
    const weeklyMap = new Map<string, number>();

    for (const session of last4Weeks) {
        const weekNumber = getWeekNumber(new Date(session.date));
        const key = `S${weekNumber}`;
        weeklyMap.set(key, (weeklyMap.get(key) || 0) + session.distance);
    }

    return Array.from(weeklyMap.entries()).map(([week, distance]) => ({
        week,
        distance: Math.round(distance * 10) / 10,
    }));
}

interface WeeklyDistanceChartProps {
    data: UserActivitySession[];
}

export default function WeeklyDistanceChart({ data }: WeeklyDistanceChartProps) {
    const weeklyData = groupByWeek(data);

    return (
        <div>
            <h3>Distance hebdomadaire</h3>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyData}>
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="distance" fill="#3B82F6" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
