import DashboardLayout from '../../components/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Separator } from '../../components/ui/separator';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Star,
  User,
  Upload,
  Plus,
  X,
  GraduationCap,
  Award,
  Link as LinkIcon,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
} from 'lucide-react';

const studentNavItems = [
  { label: 'Dashboard', href: '/student/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Find Jobs', href: '/jobs', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'My Applications', href: '/student/applications', icon: <FileText className="h-4 w-4" /> },
  { label: 'Recommendations', href: '/student/recommendations', icon: <Star className="h-4 w-4" /> },
  { label: 'My Profile', href: '/student/profile', icon: <User className="h-4 w-4" /> },
];

export default function StudentProfile() {
  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Git'];
  const portfolioLinks = [
    { platform: 'GitHub', url: 'github.com/sarahchen' },
    { platform: 'LinkedIn', url: 'linkedin.com/in/sarahchen' },
  ];

  return (
    <DashboardLayout
      navItems={studentNavItems}
      userRole="student"
      userName="Sarah Chen"
      userEmail="sarah.chen@stanford.edu"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your professional profile to get better job matches
        </p>
      </div>

      {/* Profile Completion */}
      <Card className="border-border mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground">Profile Completion</h3>
                <Badge className="bg-primary/10 text-primary">85%</Badge>
              </div>
              <Progress value={85} className="h-2 mb-2" />
              <p className="text-sm text-muted-foreground">
                Complete your profile to increase visibility to recruiters
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="gap-1">
                <CheckCircle2 className="h-3 w-3 text-success" />
                Basic Info
              </Badge>
              <Badge variant="outline" className="gap-1">
                <CheckCircle2 className="h-3 w-3 text-success" />
                Education
              </Badge>
              <Badge variant="outline" className="gap-1 text-muted-foreground">
                Experience
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Main Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Sarah" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Chen" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" className="pl-9" defaultValue="sarah.chen@stanford.edu" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" className="pl-9" defaultValue="+1 (650) 555-0123" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="location" className="pl-9" defaultValue="Palo Alto, CA" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  placeholder="Tell recruiters about yourself..."
                  defaultValue="Computer Science student passionate about building scalable web applications and solving complex problems. Experienced in full-stack development with a focus on React and Node.js."
                />
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Education
                  </CardTitle>
                  <CardDescription>Add your educational background</CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      Bachelor of Science in Computer Science
                    </h4>
                    <p className="text-sm text-muted-foreground">Stanford University</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                  <span>2023 - 2027</span>
                  <span>•</span>
                  <span>GPA: 3.8/4.0</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Relevant Coursework: Data Structures, Algorithms, Web Development, Database Systems
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Work Experience
                  </CardTitle>
                  <CardDescription>Add your internships and work experience</CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">Software Engineering Intern</h4>
                    <p className="text-sm text-muted-foreground">TechCorp Inc.</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                  <span>Summer 2025</span>
                  <span>•</span>
                  <span>San Francisco, CA</span>
                </div>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>Built React components for customer dashboard, improving load time by 40%</li>
                  <li>Collaborated with team of 5 engineers on microservices architecture</li>
                  <li>Wrote comprehensive unit tests achieving 95% code coverage</li>
                </ul>
              </div>

              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">Teaching Assistant</h4>
                    <p className="text-sm text-muted-foreground">Stanford University</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                  <span>Sep 2025 - Present</span>
                  <span>•</span>
                  <span>Palo Alto, CA</span>
                </div>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>Assist in CS106A: Programming Methodology course for 200+ students</li>
                  <li>Hold weekly office hours and grade assignments</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Skills, CV, Links */}
        <div className="space-y-6">
          {/* Skills */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Skills
                  </CardTitle>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <button className="ml-1 hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CV Upload */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Resume / CV</CardTitle>
              <CardDescription>Upload your latest resume</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground mb-1">
                  Drop your file here or click to browse
                </p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (Max 5MB)</p>
              </div>
              <div className="p-3 bg-accent rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Sarah_Chen_Resume.pdf</p>
                    <p className="text-xs text-muted-foreground">Uploaded 2 days ago</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Links */}
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <LinkIcon className="h-5 w-5" />
                    Portfolio Links
                  </CardTitle>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {portfolioLinks.map((link) => (
                <div key={link.platform} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-foreground">{link.platform}</p>
                    <p className="text-xs text-muted-foreground">{link.url}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button className="w-full" size="lg">
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
