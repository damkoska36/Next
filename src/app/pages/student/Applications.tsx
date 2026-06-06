import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Star,
  User,
  Building2,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  MessageSquare,
} from 'lucide-react';
import { Link } from 'react-router';

const studentNavItems = [
  { label: 'Dashboard', href: '/student/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Find Jobs', href: '/jobs', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'My Applications', href: '/student/applications', icon: <FileText className="h-4 w-4" /> },
  { label: 'Recommendations', href: '/student/recommendations', icon: <Star className="h-4 w-4" /> },
  { label: 'My Profile', href: '/student/profile', icon: <User className="h-4 w-4" /> },
];

const applications = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'Stripe',
    location: 'San Francisco, CA',
    appliedDate: '2026-06-03',
    status: 'Interview Scheduled',
    stage: 'interview',
    nextStep: 'Technical Interview on June 10, 2026 at 10:00 AM',
    timeline: [
      { status: 'Applied', date: '2026-06-03', completed: true },
      { status: 'Resume Reviewed', date: '2026-06-04', completed: true },
      { status: 'Phone Screen', date: '2026-06-06', completed: true },
      { status: 'Technical Interview', date: '2026-06-10', completed: false },
      { status: 'Final Decision', date: 'TBD', completed: false },
    ],
  },
  {
    id: 2,
    title: 'UX Design Intern',
    company: 'Airbnb',
    location: 'San Francisco, CA',
    appliedDate: '2026-06-01',
    status: 'Under Review',
    stage: 'review',
    nextStep: 'Awaiting recruiter response',
    timeline: [
      { status: 'Applied', date: '2026-06-01', completed: true },
      { status: 'Resume Reviewed', date: '2026-06-02', completed: true },
      { status: 'Portfolio Review', date: 'In Progress', completed: false },
    ],
  },
  {
    id: 3,
    title: 'Backend Engineer Intern',
    company: 'Notion',
    location: 'New York, NY',
    appliedDate: '2026-05-28',
    status: 'Application Sent',
    stage: 'submitted',
    nextStep: 'Waiting for initial review',
    timeline: [
      { status: 'Applied', date: '2026-05-28', completed: true },
      { status: 'Resume Review', date: 'Pending', completed: false },
    ],
  },
  {
    id: 4,
    title: 'Product Manager Intern',
    company: 'Meta',
    location: 'Menlo Park, CA',
    appliedDate: '2026-05-25',
    status: 'Accepted',
    stage: 'accepted',
    nextStep: 'Offer letter sent',
    timeline: [
      { status: 'Applied', date: '2026-05-25', completed: true },
      { status: 'Phone Screen', date: '2026-05-27', completed: true },
      { status: 'Onsite Interview', date: '2026-05-30', completed: true },
      { status: 'Offer Extended', date: '2026-06-02', completed: true },
    ],
  },
  {
    id: 5,
    title: 'Data Science Intern',
    company: 'Microsoft',
    location: 'Redmond, WA',
    appliedDate: '2026-05-20',
    status: 'Rejected',
    stage: 'rejected',
    nextStep: 'Application closed',
    timeline: [
      { status: 'Applied', date: '2026-05-20', completed: true },
      { status: 'Resume Reviewed', date: '2026-05-22', completed: true },
      { status: 'Not Selected', date: '2026-05-24', completed: true },
    ],
  },
];

function getStatusConfig(status: string) {
  switch (status) {
    case 'Interview Scheduled':
      return { color: 'text-primary bg-primary/10', icon: Calendar };
    case 'Under Review':
      return { color: 'text-[#F59E0B] bg-[#F59E0B]/10', icon: Clock };
    case 'Application Sent':
      return { color: 'text-muted-foreground bg-muted', icon: FileText };
    case 'Accepted':
      return { color: 'text-success bg-success/10', icon: CheckCircle2 };
    case 'Rejected':
      return { color: 'text-destructive bg-destructive/10', icon: XCircle };
    default:
      return { color: 'text-muted-foreground bg-muted', icon: FileText };
  }
}

export default function Applications() {
  const activeApplications = applications.filter((app) =>
    ['submitted', 'review', 'interview'].includes(app.stage)
  );
  const completedApplications = applications.filter((app) =>
    ['accepted', 'rejected'].includes(app.stage)
  );

  return (
    <DashboardLayout
      navItems={studentNavItems}
      userRole="student"
      userName="Sarah Chen"
      userEmail="sarah.chen@stanford.edu"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Applications</h1>
        <p className="text-muted-foreground">
          Track and manage all your job applications in one place
        </p>
      </div>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">
            Active ({activeApplications.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedApplications.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            All Applications ({applications.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeApplications.map((app) => {
            const statusConfig = getStatusConfig(app.status);
            const StatusIcon = statusConfig.icon;
            return (
              <Card key={app.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">
                            {app.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {app.company}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {app.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Applied {new Date(app.appliedDate).toLocaleDateString()}
                            </span>
                          </div>
                          <Badge className={statusConfig.color}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {app.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="bg-accent/50 rounded-lg p-4 mb-4">
                        <p className="text-sm font-medium text-foreground mb-1">Next Step:</p>
                        <p className="text-sm text-muted-foreground">{app.nextStep}</p>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-foreground">Application Timeline</p>
                        <div className="space-y-2">
                          {app.timeline.map((step, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  step.completed
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground'
                                }`}
                              >
                                {step.completed ? (
                                  <CheckCircle2 className="h-4 w-4" />
                                ) : (
                                  <div className="w-2 h-2 bg-current rounded-full" />
                                )}
                              </div>
                              <div className="flex-1">
                                <p
                                  className={`text-sm ${
                                    step.completed ? 'text-foreground' : 'text-muted-foreground'
                                  }`}
                                >
                                  {step.status}
                                </p>
                                <p className="text-xs text-muted-foreground">{step.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2">
                      <Button variant="outline" className="flex-1 lg:flex-initial" asChild>
                        <Link to={`/jobs/${app.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Job
                        </Link>
                      </Button>
                      <Button variant="outline" className="flex-1 lg:flex-initial">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedApplications.map((app) => {
            const statusConfig = getStatusConfig(app.status);
            const StatusIcon = statusConfig.icon;
            return (
              <Card key={app.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{app.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {app.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {app.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Applied {new Date(app.appliedDate).toLocaleDateString()}
                        </span>
                      </div>
                      <Badge className={statusConfig.color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {app.status}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/jobs/${app.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {applications.map((app) => {
            const statusConfig = getStatusConfig(app.status);
            const StatusIcon = statusConfig.icon;
            return (
              <Card key={app.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{app.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {app.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {app.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Applied {new Date(app.appliedDate).toLocaleDateString()}
                        </span>
                      </div>
                      <Badge className={statusConfig.color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {app.status}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/jobs/${app.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
