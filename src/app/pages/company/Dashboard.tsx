import { Link } from 'react-router';
import DashboardLayout from '../../components/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Building2,
  Plus,
  TrendingUp,
  Eye,
  UserCheck,
  Calendar,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '../../components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const companyNavItems = [
  { label: 'Dashboard', href: '/company/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Job Listings', href: '/company/jobs/create', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'Candidates', href: '/company/candidates', icon: <Users className="h-4 w-4" /> },
  { label: 'Company Profile', href: '/company/profile', icon: <Building2 className="h-4 w-4" /> },
];

const applicationData = [
  { month: 'Jan', applications: 45 },
  { month: 'Feb', applications: 62 },
  { month: 'Mar', applications: 78 },
  { month: 'Apr', applications: 95 },
  { month: 'May', applications: 112 },
  { month: 'Jun', applications: 134 },
];

const chartConfig = {
  applications: {
    label: 'Applications',
    color: '#1D4ED8',
  },
} satisfies ChartConfig;

export default function CompanyDashboard() {
  const activeListings = [
    {
      id: 1,
      title: 'Software Engineering Intern',
      status: 'Active',
      applications: 150,
      views: 1250,
      posted: '2 weeks ago',
    },
    {
      id: 2,
      title: 'Product Manager Intern',
      status: 'Active',
      applications: 89,
      views: 890,
      posted: '1 week ago',
    },
    {
      id: 3,
      title: 'Data Science Intern',
      status: 'Active',
      applications: 72,
      views: 650,
      posted: '3 days ago',
    },
  ];

  const recentCandidates = [
    {
      id: 1,
      name: 'Sarah Chen',
      position: 'Software Engineering Intern',
      university: 'Stanford University',
      match: 94,
      appliedDate: '2026-06-05',
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      position: 'Product Manager Intern',
      university: 'MIT',
      match: 91,
      appliedDate: '2026-06-04',
    },
    {
      id: 3,
      name: 'Priya Patel',
      position: 'Data Science Intern',
      university: 'UC Berkeley',
      match: 89,
      appliedDate: '2026-06-03',
    },
  ];

  return (
    <DashboardLayout
      navItems={companyNavItems}
      userRole="company"
      userName="Google Recruiting"
      userEmail="recruiting@google.com"
    >
      <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">
            Here's an overview of your recruitment activity
          </p>
        </div>
        <Button asChild>
          <Link to="/company/jobs/create">
            <Plus className="mr-2 h-4 w-4" />
            Post New Job
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Listings</span>
              <Briefcase className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">8</div>
            <p className="text-xs text-muted-foreground">2 pending approval</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Applications</span>
              <Users className="h-4 w-4 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">311</div>
            <p className="text-xs text-success flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Profile Views</span>
              <Eye className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">2.8K</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Hires This Year</span>
              <UserCheck className="h-4 w-4 text-[#8B5CF6]" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">24</div>
            <p className="text-xs text-muted-foreground">8 interns, 16 full-time</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Application Trends
              </CardTitle>
              <CardDescription>Monthly applications over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart data={applicationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="applications" fill="var(--color-applications)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Active Job Listings</CardTitle>
                  <CardDescription>Your currently open positions</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/company/jobs/create">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeListings.map((listing) => (
                <div
                  key={listing.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div className="flex-1 mb-3 sm:mb-0">
                    <h4 className="font-semibold text-foreground mb-1">{listing.title}</h4>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {listing.applications} applicants
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {listing.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {listing.posted}
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-success/10 text-success hover:bg-success/20 w-fit">
                    {listing.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/company/jobs/create">
                  <Plus className="mr-2 h-4 w-4" />
                  Post New Job
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/company/candidates">
                  <Users className="mr-2 h-4 w-4" />
                  Review Candidates
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/company/profile">
                  <Building2 className="mr-2 h-4 w-4" />
                  Update Company Profile
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Top Candidates</CardTitle>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/company/candidates">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentCandidates.map((candidate) => (
                <div key={candidate.id} className="p-3 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground text-sm">{candidate.name}</h4>
                      <p className="text-xs text-muted-foreground">{candidate.university}</p>
                    </div>
                    <Badge className="bg-primary/10 text-primary text-xs">
                      {candidate.match}% Match
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Applied for: {candidate.position}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(candidate.appliedDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
