import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { LayoutDashboard, Briefcase, Users, Building2, Search, GraduationCap, MapPin, Mail, FileText, ThumbsUp, ThumbsDown } from 'lucide-react';

const companyNavItems = [
  { label: 'Dashboard', href: '/company/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Job Listings', href: '/company/jobs/create', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'Candidates', href: '/company/candidates', icon: <Users className="h-4 w-4" /> },
  { label: 'Company Profile', href: '/company/profile', icon: <Building2 className="h-4 w-4" /> },
];

const candidates = [
  { id: 1, name: 'Sarah Chen', position: 'Software Engineering Intern', university: 'Stanford University', gpa: '3.8', match: 94, status: 'New', email: 'sarah.chen@stanford.edu' },
  { id: 2, name: 'Marcus Johnson', position: 'Product Manager Intern', university: 'MIT', gpa: '3.9', match: 91, status: 'Reviewing', email: 'marcus@mit.edu' },
  { id: 3, name: 'Priya Patel', position: 'Data Science Intern', university: 'UC Berkeley', gpa: '3.7', match: 89, status: 'Interview', email: 'priya@berkeley.edu' },
  { id: 4, name: 'Alex Kim', position: 'Software Engineering Intern', university: 'Harvard', gpa: '4.0', match: 96, status: 'New', email: 'alex@harvard.edu' },
  { id: 5, name: 'Emma Davis', position: 'UX Design Intern', university: 'RISD', gpa: '3.6', match: 85, status: 'Reviewing', email: 'emma@risd.edu' },
];

function getStatusColor(status: string) {
  switch (status) {
    case 'New': return 'bg-primary/10 text-primary';
    case 'Reviewing': return 'bg-[#F59E0B]/10 text-[#F59E0B]';
    case 'Interview': return 'bg-success/10 text-success';
    default: return 'bg-muted text-muted-foreground';
  }
}

export default function CandidateManagement() {
  return (
    <DashboardLayout
      navItems={companyNavItems}
      userRole="company"
      userName="Google Recruiting"
      userEmail="recruiting@google.com"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Candidate Management</h1>
        <p className="text-muted-foreground">Review and manage applicants for your open positions</p>
      </div>

      <Card className="border-border mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search candidates..." className="pl-9 h-11" />
              </div>
            </div>
            <div className="md:col-span-3">
              <Select>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Filter by position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  <SelectItem value="swe">Software Engineering</SelectItem>
                  <SelectItem value="pm">Product Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Select>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="reviewing">Reviewing</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Select defaultValue="match">
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="match">Highest Match</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="gpa">Highest GPA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {candidates.map((candidate) => (
          <Card key={candidate.id} className="border-border hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-primary-foreground text-xl font-bold flex-shrink-0">
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground">Applied for: {candidate.position}</p>
                      </div>
                      <Badge className={`${getStatusColor(candidate.status)} ml-4`}>{candidate.status}</Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{candidate.university}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">GPA: {candidate.gpa}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{candidate.email}</span>
                      </div>
                      <div>
                        <Badge className="bg-success/10 text-success">{candidate.match}% Match</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex lg:flex-col gap-2 lg:w-40">
                  <Button variant="outline" className="flex-1 lg:flex-initial gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    Shortlist
                  </Button>
                  <Button variant="outline" className="flex-1 lg:flex-initial gap-2">
                    View Profile
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                    <ThumbsDown className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
