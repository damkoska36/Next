import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { LayoutDashboard, Users, Building2, Briefcase, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '../../components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart } from 'recharts';

const adminNavItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Pending Approvals', href: '/admin/approvals', icon: <Clock className="h-4 w-4" /> },
  { label: 'User Management', href: '/admin/users', icon: <Users className="h-4 w-4" /> },
];

const userGrowthData = [
  { month: 'Jan', students: 420, companies: 45 },
  { month: 'Feb', students: 510, companies: 58 },
  { month: 'Mar', students: 635, companies: 72 },
  { month: 'Apr', students: 780, companies: 89 },
  { month: 'May', students: 945, companies: 105 },
  { month: 'Jun', students: 1120, companies: 128 },
];

const chartConfig = {
  students: { label: 'Students', color: '#1D4ED8' },
  companies: { label: 'Companies', color: '#16A34A' },
} satisfies ChartConfig;

export default function AdminDashboard() {
  return (
    <DashboardLayout
      navItems={adminNavItems}
      userRole="admin"
      userName="Admin User"
      userEmail="admin@nextstep.com"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Platform Overview</h1>
        <p className="text-muted-foreground">Monitor and manage the NextStep platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Students</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">50,234</div>
            <p className="text-xs text-success flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Companies</span>
              <Building2 className="h-4 w-4 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">2,543</div>
            <p className="text-xs text-success flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Job Listings</span>
              <Briefcase className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">15,234</div>
            <p className="text-xs text-muted-foreground">Across all companies</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Pending Approvals</span>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">23</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Student and company registrations over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="students" stroke="var(--color-students)" strokeWidth={2} />
                <Line type="monotone" dataKey="companies" stroke="var(--color-companies)" strokeWidth={2} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest platform events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { icon: CheckCircle2, color: 'text-success', text: 'Approved job listing from Google', time: '5 min ago' },
                { icon: Users, color: 'text-primary', text: '15 new student registrations', time: '1 hour ago' },
                { icon: Building2, color: 'text-success', text: 'Meta verified as partner company', time: '2 hours ago' },
                { icon: AlertCircle, color: 'text-[#F59E0B]', text: '3 job listings pending review', time: '3 hours ago' },
              ].map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                    <Icon className={`h-5 w-5 ${activity.color} flex-shrink-0 mt-0.5`} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{activity.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Platform Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Total Applications</span>
                  <span className="font-semibold">245,678</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Successful Placements</span>
                  <span className="font-semibold">12,543</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Average Match Score</span>
                  <span className="font-semibold">87%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Universities</CardTitle>
            <CardDescription>Most active student institutions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Stanford University', students: 3245 },
                { name: 'MIT', students: 2987 },
                { name: 'UC Berkeley', students: 2654 },
                { name: 'Harvard University', students: 2432 },
                { name: 'Princeton University', students: 2108 },
              ].map((uni, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{uni.name}</span>
                  <span className="text-sm font-semibold text-muted-foreground">{uni.students} students</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
