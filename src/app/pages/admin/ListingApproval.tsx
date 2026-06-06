import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { LayoutDashboard, Users, Clock, Building2, MapPin, Briefcase, DollarSign, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

const adminNavItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Pending Approvals', href: '/admin/approvals', icon: <Clock className="h-4 w-4" /> },
  { label: 'User Management', href: '/admin/users', icon: <Users className="h-4 w-4" /> },
];

const pendingListings = [
  { id: 1, title: 'Software Engineering Intern', company: 'Google', location: 'Mountain View, CA', type: 'Internship', salary: '$8,000 - $10,000/month', submitted: '2026-06-05', flagged: false },
  { id: 2, title: 'Product Manager Intern', company: 'Meta', location: 'Menlo Park, CA', type: 'Internship', salary: '$9,000 - $11,000/month', submitted: '2026-06-04', flagged: false },
  { id: 3, title: 'Data Analyst Role', company: 'Unknown Startup', location: 'Remote', type: 'Full-time', salary: 'Not specified', submitted: '2026-06-03', flagged: true },
];

export default function ListingApproval() {
  return (
    <DashboardLayout
      navItems={adminNavItems}
      userRole="admin"
      userName="Admin User"
      userEmail="admin@nextstep.com"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Job Listing Approvals</h1>
        <p className="text-muted-foreground">Review and approve job postings from companies</p>
      </div>

      <div className="space-y-6">
        {pendingListings.map((listing) => (
          <Card key={listing.id} className={`border-border ${listing.flagged ? 'border-[#F59E0B]' : ''}`}>
            <CardContent className="pt-6">
              {listing.flagged && (
                <div className="bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-lg p-3 mb-4 flex items-start gap-2">
                  <AlertCircle className="h-5 w-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Flagged for Review</p>
                    <p className="text-xs text-muted-foreground">Missing company verification or incomplete details</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center text-primary-foreground text-xl font-bold flex-shrink-0">
                  {listing.company.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{listing.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      {listing.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {listing.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Submitted {listing.submitted}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="gap-1">
                      <Briefcase className="h-3 w-3" />
                      {listing.type}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <DollarSign className="h-3 w-3" />
                      {listing.salary}
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="bg-accent/50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-foreground mb-2">Job Description</h4>
                <p className="text-sm text-muted-foreground">
                  We're looking for talented {listing.title.toLowerCase()} to join our team. You'll work on exciting projects and collaborate with experienced professionals.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Approve Listing
                </Button>
                <Button variant="outline" className="flex-1">
                  Request Changes
                </Button>
                <Button variant="destructive" className="flex-1 gap-2">
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
