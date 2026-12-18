
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AnalyticsData {
  month: string;
  users: number;
  jobs: number;
  applications: number;
}

interface AnalyticsChartProps {
  data: AnalyticsData[];
}

export default function AnalyticsChart({
  data,
}: AnalyticsChartProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Platform Analytics</CardTitle>
        <CardDescription>
          Monthly overview of registrations, job postings and applications.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="jobsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>

                <linearGradient
                  id="applicationsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border)"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Legend />

              <Area
                type="monotone"
                dataKey="users"
                name="Users"
                stroke="#6366f1"
                fill="url(#usersGradient)"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="jobs"
                name="Jobs"
                stroke="#10b981"
                fill="url(#jobsGradient)"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke="#f59e0b"
                fill="url(#applicationsGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
