import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";
import { useMemo } from "react";

interface SparklineProps {
  data: number[];
  color?: string;
  isPositive?: boolean;
}

export function Sparkline({ data, isPositive }: SparklineProps) {
  const chartData = useMemo(() => {
    return data.map((val, i) => ({ i, val }));
  }, [data]);

  // Determine color based on trend if not provided
  const strokeColor = isPositive 
    ? "hsl(142 71% 45%)" // Success Green
    : "hsl(345 82% 56%)"; // Danger Red

  return (
    <div className="h-[40px] w-[100px] md:w-[140px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="val"
            stroke={strokeColor}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false} // Performance optimization for large lists
          />
          <YAxis domain={['dataMin', 'dataMax']} hide />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
