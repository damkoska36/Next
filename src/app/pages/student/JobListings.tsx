import { Link } from 'react-router';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { Label } from '../../components/ui/label';
import { Separator } from '../../components/ui/separator';
import {
  Search,
  MapPin,
  Building2,
  Briefcase,
  Clock,
  DollarSign,
  Heart,
  SlidersHorizontal,
} from 'lucide-react';
import { useState } from 'react';

const jobs = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Internship',
    remote: 'Hybrid',
    salary: '$8,000 - $10,000/month',
    posted: '2 days ago',
    applicants: 150,
    description: 'Join our engineering team to build innovative products that impact billions of users.',
    skills: ['React', 'Python', 'Go'],
  },
  {
    id: 2,
    title: 'Product Manager Intern',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Internship',
    remote: 'On-site',
    salary: '$9,000 - $11,000/month',
    posted: '3 days ago',
    applicants: 230,
    description: 'Help shape the future of social technology by working on cutting-edge products.',
    skills: ['Product Management', 'Data Analysis', 'SQL'],
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: 'Microsoft',
    location: 'Redmond, WA',
    type: 'Internship',
    remote: 'Remote',
    salary: '$7,500 - $9,500/month',
    posted: '1 week ago',
    applicants: 185,
    description: 'Work with large-scale data to derive insights and build ML models.',
    skills: ['Python', 'Machine Learning', 'Statistics'],
  },
  {
    id: 4,
    title: 'Frontend Developer Intern',
    company: 'Stripe',
    location: 'San Francisco, CA',
    type: 'Internship',
    remote: 'Hybrid',
    salary: '$8,500 - $10,500/month',
    posted: '4 days ago',
    applicants: 120,
    description: 'Build beautiful, performant user interfaces for financial products.',
    skills: ['React', 'TypeScript', 'CSS'],
  },
  {
    id: 5,
    title: 'UX Design Intern',
    company: 'Airbnb',
    location: 'San Francisco, CA',
    type: 'Internship',
    remote: 'Hybrid',
    salary: '$7,000 - $9,000/month',
    posted: '5 days ago',
    applicants: 95,
    description: 'Create delightful experiences for millions of travelers and hosts.',
    skills: ['Figma', 'User Research', 'Prototyping'],
  },
  {
    id: 6,
    title: 'Backend Engineer Intern',
    company: 'Notion',
    location: 'New York, NY',
    type: 'Internship',
    remote: 'Remote',
    salary: '$8,000 - $10,000/month',
    posted: '1 week ago',
    applicants: 140,
    description: 'Build scalable backend systems for the all-in-one workspace.',
    skills: ['Node.js', 'PostgreSQL', 'AWS'],
  },
];

export default function JobListings() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Your Next Opportunity</h1>
          <p className="text-muted-foreground">
            Browse {jobs.length} open positions from top companies
          </p>
        </div>

        {/* Search Bar */}
        <Card className="border-border mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Job title, keywords, or company"
                    className="pl-9 h-11"
                  />
                </div>
              </div>
              <div className="md:col-span-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Location"
                    className="pl-9 h-11"
                  />
                </div>
              </div>
              <div className="md:col-span-3 flex gap-2">
                <Button className="flex-1 h-11">Search</Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <>
                <Separator className="my-4" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Job Type</Label>
                    <Select>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="All types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All types</SelectItem>
                        <SelectItem value="internship">Internship</SelectItem>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Work Mode</Label>
                    <Select>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="All modes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All modes</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                        <SelectItem value="onsite">On-site</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Posted Date</Label>
                    <Select>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Any time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any time</SelectItem>
                        <SelectItem value="24h">Last 24 hours</SelectItem>
                        <SelectItem value="week">Last week</SelectItem>
                        <SelectItem value="month">Last month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {jobs.length} jobs
          </p>
          <Select defaultValue="recent">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="relevant">Most Relevant</SelectItem>
              <SelectItem value="salary">Highest Salary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Job Cards */}
        <div className="grid gap-4">
          {jobs.map((job) => (
            <Card key={job.id} className="border-border hover:border-primary/50 transition-colors group">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  {/* Company Logo Placeholder */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center text-primary-foreground text-xl font-bold flex-shrink-0">
                    {job.company.charAt(0)}
                  </div>

                  {/* Job Details */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                          <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {job.posted}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Heart className="h-5 w-5" />
                      </Button>
                    </div>

                    <p className="text-muted-foreground mb-3 line-clamp-2">{job.description}</p>

                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <Badge variant="outline" className="gap-1">
                        <Briefcase className="h-3 w-3" />
                        {job.type}
                      </Badge>
                      <Badge variant="outline">{job.remote}</Badge>
                      <Badge variant="outline" className="gap-1">
                        <DollarSign className="h-3 w-3" />
                        {job.salary}
                      </Badge>
                      {job.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <p className="text-sm text-muted-foreground">
                        {job.applicants} applicants
                      </p>
                      <Button asChild>
                        <Link to={`/jobs/${job.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
