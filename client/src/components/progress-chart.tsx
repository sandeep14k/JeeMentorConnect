import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import type { Progress } from "@shared/schema";

interface ProgressChartProps {
  data: Progress[];
}

export function ProgressChart({ data }: ProgressChartProps) {
  const chartData = data.slice(-7).map((item, index) => ({
    day: new Date(item.date!).toLocaleDateString('en-US', { weekday: 'short' }),
    completed: item.tasksCompleted,
    total: item.totalTasks,
    percentage: (item.totalTasks || 0) > 0 ? Math.round(((item.tasksCompleted || 0) / (item.totalTasks || 0)) * 100) : 0,
    hours: parseFloat(item.studyHours || "0"),
  }));

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground" data-testid="progress-chart-empty">
        <p>No progress data available</p>
      </div>
    );
  }

  return (
    <div className="h-64" data-testid="progress-chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="day" 
            axisLine={false}
            tickLine={false}
            className="text-xs"
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            className="text-xs"
          />
          <Tooltip 
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-card border border-border rounded-lg shadow-lg p-3">
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-muted-foreground">
                      Progress: {payload[0]?.payload?.percentage}%
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Tasks: {payload[0]?.payload?.completed}/{payload[0]?.payload?.total}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Study Hours: {payload[0]?.payload?.hours}h
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="percentage"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.1}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
