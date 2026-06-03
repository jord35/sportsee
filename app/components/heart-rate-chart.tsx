import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Line,
} from "recharts";
import type { UserActivitySession } from "../services/api";

function getLast7Sessions(sessions: UserActivitySession[]): UserActivitySession[] {
    return sessions.slice(-7);
}

const DAY_LABELS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

interface HeartRateChartProps {
    data: UserActivitySession[];
}

export default function HeartRateChart({ data }: HeartRateChartProps) {
    const chartData = getLast7Sessions(data);

    return (
        <div>
            <h3>Fréquence cardiaque</h3>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData} barGap={-24}>
                    <XAxis
                        dataKey="date"
                        tickFormatter={(date) => {
                            const d = new Date(date);
                            return DAY_LABELS[d.getDay()];
                        }}
                    />
                    <YAxis domain={[130, 187]} />
                    <Tooltip />
                    <Bar dataKey="heartRate.max" fill="#DC2626" />
                    <Bar dataKey="heartRate.min" fill="#FCA5A5" />
                    <Line
                        type="monotone"
                        dataKey="heartRate.average"
                        stroke="#3B82F6"
                        strokeWidth={2}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
