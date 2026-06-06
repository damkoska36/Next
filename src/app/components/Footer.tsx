import { Link } from 'react-router';
import { Briefcase, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">NextStep</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Connecting talented students with exceptional career opportunities.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-secondary hover:bg-accent transition-colors">
                <Linkedin className="w-4 h-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-secondary hover:bg-accent transition-colors">
                <Twitter className="w-4 h-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-secondary hover:bg-accent transition-colors">
                <Facebook className="w-4 h-4 text-muted-foreground" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-secondary hover:bg-accent transition-colors">
                <Instagram className="w-4 h-4 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* For Students */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Students</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/jobs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/student/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/student/recommendations" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI Recommendations
                </Link>
              </li>
              <li>
                <Link to="/register/student" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* For Companies */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Companies</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/company/jobs/create" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/company/candidates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Find Candidates
                </Link>
              </li>
              <li>
                <Link to="/company/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Employer Dashboard
                </Link>
              </li>
              <li>
                <Link to="/register/company" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 NextStep. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
