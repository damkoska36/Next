import DashboardLayout from '../../components/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { LayoutDashboard, Briefcase, Users, Building2, MapPin, DollarSign, X } from 'lucide-react';

const companyNavItems = [
  { label: 'Dashboard', href: '/company/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Job Listings', href: '/company/jobs/create', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'Candidates', href: '/company/candidates', icon: <Users className="h-4 w-4" /> },
  { label: 'Company Profile', href: '/company/profile', icon: <Building2 className="h-4 w-4" /> },
];

const skills = ['React', 'Python', 'TypeScript', 'Node.js'];

export default function CreateJobListing() {
  return (
    <DashboardLayout
      navItems={companyNavItems}
      userRole="company"
      userName="Google Recruiting"
      userEmail="recruiting@google.com"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Post a New Job</h1>
        <p className="text-muted-foreground">Create a job listing to attract top talent</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>Basic information about the position</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" placeholder="e.g., Software Engineering Intern" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Job Type</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="internship">Internship</SelectItem>
                      <SelectItem value="fulltime">Full-time</SelectItem>
                      <SelectItem value="parttime">Part-time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="remote">Work Mode</Label>
                  <Select>
                    <SelectTrigger id="remote">
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="onsite">On-site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="location" className="pl-9" placeholder="City, State" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minSalary">Min Salary</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="minSalary" className="pl-9" placeholder="8000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxSalary">Max Salary</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="maxSalary" className="pl-9" placeholder="10000" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Job Description</Label>
                <Textarea id="description" rows={6} placeholder="Describe the role and responsibilities..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements</Label>
                <Textarea id="requirements" rows={4} placeholder="List the qualifications and requirements..." />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <button className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Input placeholder="Add a skill and press Enter" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Job Title</p>
                  <p className="font-medium">Software Engineering Intern</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Location</p>
                  <p>Mountain View, CA</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Salary Range</p>
                  <p>$8,000 - $10,000/month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full" size="lg">Submit for Review</Button>
          <Button variant="outline" className="w-full">Save as Draft</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
