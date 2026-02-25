import { User, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function Profile() {
  const achievements = [
    { title: 'First Steps', description: 'Completed your first problem', date: 'Jan 15, 2026' },
    { title: 'Week Warrior', description: 'Maintained a 7-day streak', date: 'Jan 22, 2026' },
    { title: 'Problem Solver', description: 'Solved 50 problems', date: 'Feb 1, 2026' },
    { title: 'Interview Ready', description: 'Completed 5 mock interviews', date: 'Feb 10, 2026' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Profile</h2>
        <p className="text-foreground/60">Manage your account and view achievements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="w-12 h-12 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">John Doe</h3>
                  <p className="text-foreground/60">Computer Science Student</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <Input defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input defaultValue="john.doe@example.com" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">University</label>
                  <Input defaultValue="Tech University" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Graduation Year</label>
                  <Input defaultValue="2026" />
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button variant="secondary">Cancel</Button>
                <Button variant="primary">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-primary-50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{achievement.title}</h4>
                      <p className="text-sm text-foreground/60">{achievement.description}</p>
                      <p className="text-xs text-foreground/40 mt-1">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Member Since</span>
                <span className="font-medium text-foreground">Jan 2026</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Problems Solved</span>
                <span className="font-medium text-foreground">124</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Assessments Taken</span>
                <span className="font-medium text-foreground">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Current Rank</span>
                <span className="font-medium text-primary">#1,234</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-foreground/60">Progress</span>
                  <span className="text-sm font-medium">18/20 problems</span>
                </div>
                <div className="w-full bg-foreground/10 rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full" style={{ width: '90%' }}></div>
                </div>
                <p className="text-xs text-foreground/50 mt-2">2 more problems to reach your goal!</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
