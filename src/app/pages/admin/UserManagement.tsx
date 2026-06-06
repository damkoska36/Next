import DashboardLayout from '../../components/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { LayoutDashboard, Users, Clock, Search, MoreVertical, Shield, Ban, Mail } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';

const adminNavItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Pending Approvals', href: '/admin/approvals', icon: <Clock className="h-4 w-4" /> },
  { label: 'User Management', href: '/admin/users', icon: <Users className="h-4 w-4" /> },
];

const users = [
  { id: 1, name: 'Sarah Chen', email: 'sarah.chen@stanford.edu', type: 'Student', university: 'Stanford University', status: 'Active', joined: '2026-01-15' },
  { id: 2, name: 'Marcus Johnson', email: 'marcus@mit.edu', type: 'Student', university: 'MIT', status: 'Active', joined: '2026-02-20' },
  { id: 3, name: 'Google Recruiting', email: 'recruiting@google.com', type: 'Company', university: '-', status: 'Verified', joined: '2025-11-10' },
  { id: 4, name: 'Priya Patel', email: 'priya@berkeley.edu', type: 'Student', university: 'UC Berkeley', status: 'Active', joined: '2026-03-05' },
  { id: 5, name: 'Meta Recruiting', email: 'jobs@meta.com', type: 'Company', university: '-', status: 'Verified', joined: '2025-12-01' },
];

function getStatusBadge(status: string) {
  if (status === 'Active') return <Badge className="bg-success/10 text-success hover:bg-success/20">Active</Badge>;
  if (status === 'Verified') return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Verified</Badge>;
  return <Badge variant="secondary">{status}</Badge>;
}

export default function UserManagement() {
  return (
    <DashboardLayout
      navItems={adminNavItems}
      userRole="admin"
      userName="Admin User"
      userEmail="admin@nextstep.com"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">User Management</h1>
        <p className="text-muted-foreground">Manage student and company accounts</p>
      </div>

      <Card className="border-border mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users by name or email..." className="pl-9 h-11" />
              </div>
            </div>
            <div className="md:col-span-3">
              <Select>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="User type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="student">Students</SelectItem>
                  <SelectItem value="company">Companies</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-3">
              <Select>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>University/Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.type}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.university}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell className="text-muted-foreground">{new Date(user.joined).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Shield className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Message
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Ban className="mr-2 h-4 w-4" />
                          Suspend Account
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
