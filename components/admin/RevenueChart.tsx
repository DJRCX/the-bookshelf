'use client';

import { useMemo } from 'react';
import { format, startOfMonth, subMonths } from 'date-fns';
import { Order } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface RevenueChartProps {
  orders: Order[];
}

interface RevenueDatum {
  month: string;
  total: number;
}

export const RevenueChart = ({ orders }: RevenueChartProps) => {
  const data = useMemo(() => {
    const points: RevenueDatum[] = [];
    const now = new Date();

    for (let monthOffset = 5; monthOffset >= 0; monthOffset -= 1) {
      const monthDate = startOfMonth(subMonths(now, monthOffset));
      const monthKey = format(monthDate, 'yyyy-MM');

      const total = orders
        .filter((order) => format(new Date(order.createdAt), 'yyyy-MM') === monthKey)
        .reduce((sum, order) => sum + order.total, 0);

      points.push({
        month: format(monthDate, 'MMM yy'),
        total,
      });
    }

    return points;
  }, [orders]);

  return (
    <Card className="rounded-xl border shadow-none">
      <CardHeader>
        <CardTitle className="font-serif text-lg">Revenue Trend (Last 6 Months)</CardTitle>
      </CardHeader>
      <CardContent className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value) => {
                const amount = Number(value ?? 0);
                return [`BDT ${amount.toLocaleString('en-BD')}`, 'Revenue'];
              }}
            />
            <Bar dataKey="total" fill="#44403C" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
