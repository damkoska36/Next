import { Link } from 'react-router';
import DashboardLayout from '../../components/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Star,
  User,
  TrendingUp,
  CheckCircle2,
  Clock,
  MapPin,
  Building2,
  Calendar,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const studentNavItems = [
  { label: 'Dashboard', href: '/student/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Find Jobs', href: '/jobs', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'My Applications', href: '/student/applications', icon: <FileText className="h-4 w-4" /> },
  { label: 'Recommendations', href: '/student/recommendations', icon: <Star className="h-4 w-4" /> },
  { label: 'My Profile', href: '/student/profile', icon: <User className="h-4 w-4" /> },
];

export default function StudentDashboard() {
  const recommendedJobs = [
    {
      id: 1,
      title: 'Software Engineering Intern',
      company: 'Google',
      location: 'Mountain View, CA',
      type: 'Internship',
      matchScore: 94,
      posted: '2 days ago',
    },
    {
      id: 2,
      title: 'Product Manager Intern',
      company: 'Meta',
      location: 'Menlo Park, CA',
      type: 'Internship',
      matchScore: 88,
      posted: '3 days ago',
    },
    {
      id: 3,
      title: 'Data Science Intern',
      company: 'Microsoft',
      location: 'Redmond, WA',
      type: 'Internship',
      matchScore: 85,
      posted: '1 week ago',
    },
  ];

  const recentApplications = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'Stripe',
      appliedDate: '2026-06-03',
      status: 'Interview Scheduled',
      statusColor: 'text-primary bg-primary/10',
    },
    {
      id: 2,
      title: 'UX Design Intern',
      company: 'Airbnb',
      appliedDate: '2026-06-01',
      status: 'Under Review',
      statusColor: 'text-[#F59E0B] bg-[#F59E0B]/10',
    },
    {
      id: 3,
      title: 'Backend Engineer Intern',
      company: 'Notion',
      appliedDate: '2026-05-28',
      status: 'Application Sent',
      statusColor: 'text-muted-foreground bg-muted',
    },
  ];

  const upcomingDeadlines = [
    {
      id: 1,
      title: 'Google Interview',
      date: '2026-06-10',
      time: '10:00 AM',
      type: 'Interview',
    },
    {
      id: 2,
      title: 'Amazon Application Due',
      date: '2026-06-12',
      time: '11:59 PM',
      type: 'Deadline',
    },
    {
      id: 3,
      title: 'LinkedIn Assessment',
      date: '2026-06-15',
      time: '2:00 PM',
      type: 'Assessment',
    },
  ];

  return (
    <DashboardLayout
      navItems={studentNavItems}
      userRole="student"
      userName="Sarah Chen"
      userEmail="sarah.chen@stanford.edu"
    >
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, Sarah!</h1>
        <p className="text-muted-foreground">
          Here's what's happening with your job search today.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Profile Completion</span>
              <TrendingUp className="h-4 w-4 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">85%</div>
            <Progress value={85} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">Almost there! Complete your profile.</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Applications</span>
              <FileText className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">12</div>
            <p className="text-xs text-muted-foreground">3 in interview stage</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">New Matches</span>
              <Sparkles className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">27</div>
            <p className="text-xs text-muted-foreground">Jobs matched this week</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Response Rate</span>
              <CheckCircle2 className="h-4 w-4 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">76%</div>
            <p className="text-xs text-muted-foreground">Above average!</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Recommended Jobs & Applications */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommended Jobs */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Recommended for You
                  </CardTitle>
                  <CardDescription>Jobs matched to your profile and interests</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/student/recommendations">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendedJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors group"
                >
                  <div className="flex-1 mb-3 sm:mb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <Badge className="bg-success/10 text-success hover:bg-success/20">
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {job.location}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {job.type}
                      </Badge>
                      <span className="text-xs">{job.posted}</span>
                    </div>
                  </div>
                  <Button size="sm" asChild>
                    <Link to={`/jobs/${job.id}`}>View Details</Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Applications</CardTitle>
                  <CardDescription>Track your latest application submissions</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/student/applications">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">{app.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{app.company}</span>
                      <span>•</span>
                      <span>Applied {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Badge className={app.statusColor}>{app.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Quick Actions & Deadlines */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/jobs">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Browse Jobs
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/student/profile">
                  <User className="mr-2 h-4 w-4" />
                  Update Profile
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/student/recommendations">
                  <Star className="mr-2 h-4 w-4" />
                  View Recommendations
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-[#F59E0B]" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDeadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="p-3 border border-border rounded-lg bg-accent/50"
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-foreground text-sm">{deadline.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {deadline.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(deadline.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {deadline.time}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Profile Completion Reminder */}
          <Card className="border-primary/50 bg-gradient-to-br from-accent to-background">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Boost Your Visibility
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Complete your profile to get 3x more matches and recruiter views.
                  </p>
                  <Button size="sm" asChild>
                    <Link to="/student/profile">Complete Profile</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
