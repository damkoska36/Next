import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Briefcase,
  Target,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Building2,
  GraduationCap,
  CheckCircle2,
  Star,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-accent/30 to-background py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Career Matching
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Your Next Career Step
              <span className="text-primary block mt-2">Starts Here</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Connect with top companies, discover perfect-fit opportunities, and accelerate your
              career with intelligent matching technology designed for university students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link to="/register/student">
                  Get Started Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link to="/register/company">For Employers</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Join 50,000+ students finding their dream careers
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">2,500+</div>
              <div className="text-sm text-muted-foreground">Partner Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">15K+</div>
              <div className="text-sm text-muted-foreground">Job Listings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">94%</div>
              <div className="text-sm text-muted-foreground">Match Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful tools and intelligent features designed to accelerate your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Smart Matching</h3>
                <p className="text-muted-foreground">
                  AI-powered algorithm matches you with opportunities that align with your skills,
                  interests, and career goals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-success" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Quick Apply</h3>
                <p className="text-muted-foreground">
                  Apply to multiple opportunities in seconds with your saved profile and one-click
                  applications.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Progress Tracking</h3>
                <p className="text-muted-foreground">
                  Track all your applications, interviews, and deadlines in one organized dashboard.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Verified Companies</h3>
                <p className="text-muted-foreground">
                  All companies are verified by university career offices ensuring legitimate
                  opportunities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#EC4899]/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-[#EC4899]" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Network Growth</h3>
                <p className="text-muted-foreground">
                  Connect with recruiters, alumni, and peers to expand your professional network.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Personalized Insights</h3>
                <p className="text-muted-foreground">
                  Get tailored recommendations and insights to improve your profile and applications.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 sm:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How NextStep Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Your journey to the perfect opportunity in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="text-sm font-semibold text-primary mb-2">STEP 1</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Create Your Profile</h3>
              <p className="text-muted-foreground">
                Build a comprehensive profile showcasing your skills, education, and experience in
                minutes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="text-sm font-semibold text-primary mb-2">STEP 2</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Get Matched</h3>
              <p className="text-muted-foreground">
                Our AI analyzes your profile and recommends the best opportunities tailored for you.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <Briefcase className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="text-sm font-semibold text-primary mb-2">STEP 3</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Land Your Dream Job</h3>
              <p className="text-muted-foreground">
                Apply with one click, track your progress, and connect directly with employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Trusted by Students Nationwide
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from students who found their perfect opportunities with NextStep
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-foreground mb-4">
                  "NextStep's AI matching helped me find an internship that perfectly aligned with
                  my career goals. I got interviews within a week of signing up!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#8B5CF6] rounded-full"></div>
                  <div>
                    <div className="font-semibold text-foreground">Sarah Chen</div>
                    <div className="text-sm text-muted-foreground">Computer Science, Stanford</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-foreground mb-4">
                  "The platform is incredibly easy to use. I landed my dream job at a tech startup,
                  and the application process was seamless from start to finish."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-success to-primary rounded-full"></div>
                  <div>
                    <div className="font-semibold text-foreground">Marcus Johnson</div>
                    <div className="text-sm text-muted-foreground">Business, MIT</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-foreground mb-4">
                  "As an international student, finding opportunities was challenging. NextStep
                  connected me with companies that value diverse backgrounds."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#EC4899] to-primary rounded-full"></div>
                  <div>
                    <div className="font-semibold text-foreground">Priya Patel</div>
                    <div className="text-sm text-muted-foreground">Engineering, Berkeley</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-primary to-primary-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Take Your Next Step?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Join thousands of students who have found their dream careers through NextStep.
            Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-base">
              <Link to="/register/student">
                Create Free Account
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/jobs">Browse Opportunities</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
