import { Link, useLocation } from 'react-router';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { buildLoginUrl, isAuthenticated } from '../../auth';
import {
  MapPin,
  Building2,
  Briefcase,
  Clock,
  DollarSign,
  Users,
  Heart,
  Share2,
  CheckCircle2,
  Award,
  Calendar,
  Globe,
  Linkedin,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

export default function JobDetails() {
  const location = useLocation();
  const job = {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Internship',
    remote: 'Hybrid',
    salary: '$8,000 - $10,000/month',
    posted: '2 days ago',
    deadline: 'June 30, 2026',
    applicants: 150,
    openings: 5,
    matchScore: 94,
    description: `We're looking for talented software engineering interns to join our team for Summer 2026. You'll work on real projects that impact billions of users worldwide, collaborating with some of the best engineers in the industry.

As an intern at Google, you'll have the opportunity to work on cutting-edge technologies, contribute to open-source projects, and learn from industry experts. We offer a supportive environment where innovation and creativity are encouraged.`,
    responsibilities: [
      'Design and implement software solutions for large-scale distributed systems',
      'Collaborate with cross-functional teams including Product, Design, and Data Science',
      'Write clean, maintainable code following best practices and coding standards',
      'Participate in code reviews and contribute to engineering excellence',
      'Present your work to the team and stakeholders',
    ],
    requirements: [
      'Currently pursuing a Bachelor\'s or Master\'s degree in Computer Science or related field',
      'Strong programming skills in one or more languages (Python, Java, C++, Go)',
      'Understanding of data structures, algorithms, and software design',
      'Excellent problem-solving and analytical skills',
      'Strong communication and teamwork abilities',
    ],
    preferred: [
      'Previous internship experience in software engineering',
      'Contributions to open-source projects',
      'Experience with web technologies (React, Node.js, etc.)',
      'Familiarity with cloud platforms (GCP, AWS, Azure)',
    ],
    benefits: [
      'Competitive salary and housing stipend',
      'Free meals and snacks',
      'Wellness programs and gym membership',
      'Networking events with Googlers',
      'Mentorship from senior engineers',
      'Potential for full-time conversion',
    ],
    skills: ['React', 'Python', 'Go', 'Distributed Systems', 'Data Structures'],
  };

  const companyInfo = {
    name: 'Google',
    industry: 'Technology',
    size: '100,000+ employees',
    founded: '1998',
    website: 'www.google.com',
    description: 'Google is a multinational technology company specializing in Internet-related services and products, including search, cloud computing, software, and hardware.',
  };

  const similarJobs = [
    { id: 2, title: 'Product Manager Intern', company: 'Meta' },
    { id: 3, title: 'Data Science Intern', company: 'Microsoft' },
    { id: 4, title: 'Frontend Developer Intern', company: 'Stripe' },
  ];

  const applyHref = isAuthenticated()
    ? '/student/applications'
    : buildLoginUrl(`${location.pathname}${location.search}`);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center text-primary-foreground text-2xl font-bold flex-shrink-0">
                    G
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                        {job.title}
                      </h1>
                      <div className="flex gap-2 flex-shrink-0">
                        <Button variant="outline" size="icon">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Posted {job.posted}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="gap-1">
                        <Briefcase className="h-3 w-3" />
                        {job.type}
                      </Badge>
                      <Badge variant="outline">{job.remote}</Badge>
                      <Badge variant="outline" className="gap-1">
                        <DollarSign className="h-3 w-3" />
                        {job.salary}
                      </Badge>
                      <Badge className="bg-success/10 text-success hover:bg-success/20 gap-1">
                        <Sparkles className="h-3 w-3" />
                        {job.matchScore}% Match
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Applicants</p>
                    <p className="font-semibold text-foreground">{job.applicants}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Openings</p>
                    <p className="font-semibold text-foreground">{job.openings} positions</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Deadline</p>
                    <p className="font-semibold text-foreground">{job.deadline}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Duration</p>
                    <p className="font-semibold text-foreground">12 weeks</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">About the Role</h2>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Requirements</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-foreground mb-3">Required Qualifications</h3>
                    <ul className="space-y-3">
                      {job.requirements.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-medium text-foreground mb-3">Preferred Qualifications</h3>
                    <ul className="space-y-3">
                      {job.preferred.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Benefits & Perks</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {job.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Required Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="border-primary/50 sticky top-6">
              <CardContent className="pt-6 space-y-4">
                <Button className="w-full" size="lg" asChild>
                  <Link to={applyHref}>Apply Now</Link>
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Application deadline: {job.deadline}
                </p>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-4">About {companyInfo.name}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{companyInfo.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{companyInfo.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Founded {companyInfo.founded}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a href={`https://${companyInfo.website}`} className="text-primary hover:underline">
                      {companyInfo.website}
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{companyInfo.description}</p>
                <Separator className="my-4" />
                <Button variant="outline" className="w-full">
                  <Linkedin className="mr-2 h-4 w-4" />
                  View Company Profile
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-4">Similar Opportunities</h3>
                <div className="space-y-3">
                  {similarJobs.map((similar) => (
                    <Link
                      key={similar.id}
                      to={`/jobs/${similar.id}`}
                      className="block p-3 border border-border rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <h4 className="font-medium text-foreground text-sm mb-1">{similar.title}</h4>
                      <p className="text-xs text-muted-foreground">{similar.company}</p>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
