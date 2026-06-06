import { Link } from 'react-router';
import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Star,
  User,
  Sparkles,
  MapPin,
  Building2,
  TrendingUp,
  Award,
  Target,
  CheckCircle2,
} from 'lucide-react';

const studentNavItems = [
  { label: 'Dashboard', href: '/student/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Find Jobs', href: '/jobs', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'My Applications', href: '/student/applications', icon: <FileText className="h-4 w-4" /> },
  { label: 'Recommendations', href: '/student/recommendations', icon: <Star className="h-4 w-4" /> },
  { label: 'My Profile', href: '/student/profile', icon: <User className="h-4 w-4" /> },
];

const recommendations = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Internship',
    matchScore: 94,
    posted: '2 days ago',
    salary: '$8,000 - $10,000/month',
    matchReasons: [
      { reason: 'Your React and Python skills match 3 of 5 required skills', score: 95 },
      { reason: 'Your Computer Science major aligns with the role requirements', score: 100 },
      { reason: 'Your previous internship experience is relevant', score: 90 },
      { reason: 'You\'re in the target graduation year (2027)', score: 100 },
    ],
    skillsMatch: ['React', 'Python', 'Data Structures'],
    skillsToLearn: ['Go', 'Distributed Systems'],
  },
  {
    id: 2,
    title: 'Product Manager Intern',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Internship',
    matchScore: 88,
    posted: '3 days ago',
    salary: '$9,000 - $11,000/month',
    matchReasons: [
      { reason: 'Your leadership experience aligns well', score: 90 },
      { reason: 'Technical background matches requirements', score: 85 },
      { reason: 'Strong communication skills from TA role', score: 88 },
    ],
    skillsMatch: ['Product Management', 'Data Analysis'],
    skillsToLearn: ['SQL', 'A/B Testing'],
  },
  {
    id: 3,
    title: 'Frontend Developer Intern',
    company: 'Stripe',
    location: 'San Francisco, CA',
    type: 'Internship',
    matchScore: 91,
    posted: '4 days ago',
    salary: '$8,500 - $10,500/month',
    matchReasons: [
      { reason: 'Your React expertise is a perfect match', score: 98 },
      { reason: 'TypeScript experience is highly valued', score: 92 },
      { reason: 'Portfolio projects demonstrate relevant skills', score: 85 },
    ],
    skillsMatch: ['React', 'TypeScript', 'CSS'],
    skillsToLearn: ['Web Performance', 'Accessibility'],
  },
];

export default function Recommendations() {
  return (
    <DashboardLayout
      navItems={studentNavItems}
      userRole="student"
      userName="Sarah Chen"
      userEmail="sarah.chen@stanford.edu"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          AI-Powered Recommendations
        </h1>
        <p className="text-muted-foreground">
          Jobs intelligently matched to your profile, skills, and career goals
        </p>
      </div>

      <Card className="border-primary/50 bg-gradient-to-br from-accent to-background mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                How Matching Works
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Our AI analyzes your profile, skills, experience, and preferences to find the
                best-fit opportunities. The match score indicates how well a job aligns with your
                qualifications and interests.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-muted-foreground">90-100%: Excellent Match</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">80-89%: Great Match</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#F59E0B] rounded-full"></div>
                  <span className="text-muted-foreground">70-79%: Good Match</span>
                </div>
              </div>
            </div>
            <Button asChild>
              <Link to="/student/profile">Improve Your Matches</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {recommendations.map((job) => (
          <Card key={job.id} className="border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center text-primary-foreground text-xl font-bold flex-shrink-0">
                      {job.company.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        <Link
                          to={`/jobs/${job.id}`}
                          className="hover:text-primary transition-colors"
                        >
                          {job.title}
                        </Link>
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                        <span>{job.posted}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-1">{job.matchScore}%</div>
                    <Badge className="bg-success/10 text-success hover:bg-success/20">
                      <Sparkles className="h-3 w-3 mr-1" />
                      {job.matchScore >= 90 ? 'Excellent Match' : 'Great Match'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Why This Matches You
                </h4>
                <div className="grid gap-3">
                  {job.matchReasons.map((match, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-foreground mb-1">{match.reason}</p>
                        <Progress value={match.score} className="h-1.5" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">
                        {match.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-success" />
                    Your Matching Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skillsMatch.map((skill) => (
                      <Badge key={skill} className="bg-success/10 text-success hover:bg-success/20">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-[#F59E0B]" />
                    Skills to Learn
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skillsToLearn.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                <Button className="flex-1 sm:flex-initial" asChild>
                  <Link to={`/jobs/${job.id}`}>View Full Details</Link>
                </Button>
                <Button variant="outline" className="flex-1 sm:flex-initial">
                  Save for Later
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
