import { Book, Award, BarChart3, Users, Clock, Target } from 'lucide-react';
import { Button } from './ui/button';
import { CoursesSection } from './CoursesSection';
import dashboardImage from 'figma:asset/ce4040c91ab9858e626b0822fae79f30d9a47135.png';
import heroImage from 'figma:asset/f842dda76bb0ebf752d057069cdd67054a5c7a6c.png';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Be the next generation{' '}
              <span className="text-primary">Leader</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Learning that shapes Careers. Hiring that shapes Industries.
            </p>
            <div>
              <Button
                onClick={() => onNavigate('login')}
                size="lg"
                className="bg-[rgb(126,75,222)] text-[rgb(255,255,255)] hover:bg-primary/90 px-8 py-6 text-lg font-[Aeonik] text-[24px] font-bold"
              >
                Get Started
              </Button>
            </div>
            <div className="pt-8">
              <img
                src={heroImage}
                alt="Dashboard Preview"
                className="rounded-2xl shadow-2xl mx-auto max-w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Client Logo Carousel */}
      <section className="py-12 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground mb-8">Trusted by leading companies worldwide</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll gap-12 items-center">
              {/* First set of logos */}
              <div className="flex gap-12 items-center min-w-full justify-around">
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Google</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Microsoft</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Amazon</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Meta</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Apple</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Netflix</div>
              </div>
              {/* Duplicate set for seamless loop */}
              <div className="flex gap-12 items-center min-w-full justify-around">
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Google</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Microsoft</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Amazon</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Meta</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Apple</div>
                <div className="text-2xl font-bold text-foreground/60 hover:text-foreground transition-colors">Netflix</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary">365+</div>
              <div className="text-sm text-muted-foreground mt-2">66,000+ Learners and shape you for career success</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground mt-2">Coding Problems</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground mt-2">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground mt-2">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Explore Our <span className="text-primary">Courses</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive preparation resources tailored for your dream company
            </p>
          </div>

          <CoursesSection onNavigate={onNavigate} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <img
                src={dashboardImage}
                alt="Practice Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium text-[14px]">
                CODITSU PLAYGROUND
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
               Code smarter, practice harder, land faster
              </h2>
              <p className="text-muted-foreground text-lg">
                Sharpen your coding skills with curated problems across multiple languages with Company Specific Modules.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                CODITSU BUILDER
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Create resumes that get you noticed by top employers
              </h2>
              <p className="text-muted-foreground text-lg">
                Craft ATS-friendly resumes with professionally designed templates inspired by leading companies.
              </p>
            </div>
            <div>
              <img
                src={dashboardImage}
                alt="Resume Builder Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <img
                src={dashboardImage}
                alt="Interview Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                CODITSU INTERVIEWS
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Interview success, powered by AI
              </h2>
              <p className="text-muted-foreground text-lg">
                Prepare for your dream role with AI-powered interview simulations. Get tailored practice and instant feedback.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                CODITSU ENVIRONMENT
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Fair, secure, and real-world ready assessments
              </h2>
              <p className="text-muted-foreground text-lg">
                Experience secure take-home assessments built to ensure fairness and integrity with real-world testing conditions.
              </p>
            </div>
            <div>
              <img
                src={dashboardImage}
                alt="Assessment Environment Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <img
                src={dashboardImage}
                alt="SkillUp Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                CODITSU SKILLUP
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Learn directly from the best to stay ahead
              </h2>
              <p className="text-muted-foreground text-lg">
                Learn directly from industry leaders through hands-on workshops and build the expertise that today's top employers demand.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                CODITSU ARENA
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Compete, innovate, and unlock real opportunities
              </h2>
              <p className="text-muted-foreground text-lg">
                Compete in hackathons and challenges that address real-world industry problems and showcase your skills to top employers.
              </p>
            </div>
            <div>
              <img
                src={dashboardImage}
                alt="Arena Dashboard"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Cards */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Coditsu</h2>
            <p className="text-muted-foreground text-lg">Everything you need to land your dream job</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl border border-border hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                <Book className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Company-Specific Practice</h3>
              <p className="text-muted-foreground">
                Master coding problems with curated tracks tailored for FAANG and top tech companies across multiple languages.
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary/20 to-card/50 p-8 rounded-2xl border border-border hover:border-secondary/50 transition-all">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">ATS-Optimized Resumes</h3>
              <p className="text-muted-foreground">
                Build professional resumes with AI-powered suggestions and templates inspired by leading companies.
              </p>
            </div>

            <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl border border-border hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Powered Mock Interviews</h3>
              <p className="text-muted-foreground">
                Practice with realistic interview simulations and get instant feedback to improve your performance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary/20 to-card/50 p-8 rounded-2xl border border-border hover:border-secondary/50 transition-all">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Industry Expert Workshops</h3>
              <p className="text-muted-foreground">
                Learn directly from industry leaders through hands-on workshops that build in-demand expertise.
              </p>
            </div>

            <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl border border-border hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Competitive Challenges</h3>
              <p className="text-muted-foreground">
                Compete in hackathons and real-world challenges to showcase your skills and unlock career opportunities.
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary/20 to-card/50 p-8 rounded-2xl border border-border hover:border-secondary/50 transition-all">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Complete Career Platform</h3>
              <p className="text-muted-foreground">
                From practice to competition, resume building to interviews - your all-in-one career success platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Be the next cool developer!
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Scale with passion. Create with force.
            </p>
            <Button
              onClick={() => onNavigate('login')}
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-lg"
            >
              Start Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/30 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">Co</span>
                </div>
                <span className="font-bold text-xl">Coditsu</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Empowering the next generation of leaders through innovative career preparation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => onNavigate('products')} className="hover:text-primary transition-colors">Playground</button></li>
                <li><button onClick={() => onNavigate('products')} className="hover:text-primary transition-colors">Builder</button></li>
                <li><button onClick={() => onNavigate('products')} className="hover:text-primary transition-colors">Interviews</button></li>
                <li><button onClick={() => onNavigate('products')} className="hover:text-primary transition-colors">SkillUp</button></li>
                <li><button onClick={() => onNavigate('products')} className="hover:text-primary transition-colors">Arena</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">Careers</button></li>
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">Help Center</button></li>
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">Community</button></li>
                <li><button onClick={() => onNavigate('resources')} className="hover:text-primary transition-colors">Terms of Service</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Coditsu. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
