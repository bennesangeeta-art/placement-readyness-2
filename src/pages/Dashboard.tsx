import { TrendingUp, Target, Award, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export function Dashboard() {
  const stats = [
    { title: 'Problems Solved', value: '124', icon: Target, change: '+12 this week' },
    { title: 'Current Streak', value: '7 days', icon: TrendingUp, change: 'Keep it up!' },
    { title: 'Mock Interviews', value: '8', icon: Award, change: '2 this month' },
    { title: 'Hours Practiced', value: '48h', icon: Clock, change: '+5h this week' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-foreground/60">Welcome back! Here's your progress overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground/60 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-primary mt-1">{stat.change}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'Completed', item: 'Two Sum Problem', time: '2 hours ago' },
              { action: 'Started', item: 'Mock Interview - Frontend', time: 'Yesterday' },
              { action: 'Achieved', item: '7-Day Streak Badge', time: '2 days ago' },
              { action: 'Completed', item: 'Binary Search Quiz', time: '3 days ago' },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-foreground/10 last:border-0"
              >
                <div>
                  <span className="text-primary font-medium">{activity.action}</span>
                  <span className="text-foreground"> {activity.item}</span>
                </div>
                <span className="text-sm text-foreground/50">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
