import { Code, FileText, Video, Shield, CheckCircle, GraduationCap, Trophy } from 'lucide-react';
import { Button } from './ui/button';

interface SolutionsPageProps {
  onNavigate: (page: string) => void;
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  const solutions = [
    {
      icon: Code,
      title: 'Coding Practice & Preparation',
      subtitle: 'CODITSU PLAYGROUND',
      description: 'Master coding interviews with our comprehensive problem-solving platform',
      benefits: [
        'Access to 1000+ curated coding problems',
        'Company-specific problem sets from FAANG and top tech companies',
        'Multi-language support (Python, Java, C++, JavaScript, and more)',
        'Real-time code execution and testing',
        'Detailed solutions and editorial explanations',
        'Track your progress and identify weak areas',
      ],
      useCases: [
        'Students preparing for campus placements',
        'Professionals switching to tech roles',
        'Engineers preparing for FAANG interviews',
        'Bootcamp graduates building portfolios',
      ],
      color: 'primary',
    },
    {
      icon: FileText,
      title: 'Professional Resume Building',
      subtitle: 'CODITSU BUILDER',
      description: 'Create ATS-friendly resumes that stand out to recruiters and hiring managers',
      benefits: [
        'AI-powered resume optimization',
        'Templates inspired by top tech companies',
        'ATS compatibility checker',
        'Industry-specific formatting',
        'Real-time preview and editing',
        'Export in multiple formats (PDF, DOCX)',
      ],
      useCases: [
        'Job seekers applying to top companies',
        'Career changers highlighting transferable skills',
        'Fresh graduates creating their first resume',
        'Professionals updating their career profile',
      ],
      color: 'secondary',
    },
    {
      icon: Video,
      title: 'AI-Powered Interview Prep',
      subtitle: 'CODITSU INTERVIEWS',
      description: 'Practice with realistic mock interviews and get instant AI feedback',
      benefits: [
        'Role-specific interview simulations',
        'Behavioral and technical question practice',
        'Real-time AI feedback on responses',
        'Video recording and playback analysis',
        'Performance metrics and improvement tips',
        'Unlimited practice sessions',
      ],
      useCases: [
        'Candidates preparing for technical interviews',
        'Professionals practicing behavioral questions',
        'International students improving communication',
        'Anyone building interview confidence',
      ],
      color: 'primary',
    },
    {
      icon: Shield,
      title: 'Secure Assessment Platform',
      subtitle: 'CODITSU ENVIRONMENT',
      description: 'Fair and secure environment for take-home assessments and coding tests',
      benefits: [
        'Secure sandbox environment',
        'Plagiarism and cheating detection',
        'Browser lockdown technology',
        'Screen and activity recording',
        'Automated code evaluation',
        'Real-world testing scenarios',
      ],
      useCases: [
        'Companies conducting remote hiring',
        'Educational institutions for examinations',
        'Bootcamps for student assessments',
        'Organizations verifying candidate skills',
      ],
      color: 'secondary',
    },
    {
      icon: GraduationCap,
      title: 'Industry Expert Learning',
      subtitle: 'CODITSU SKILLUP',
      description: 'Learn directly from industry leaders through hands-on workshops and masterclasses',
      benefits: [
        'Live interactive workshops with industry experts',
        'Hands-on project-based learning approach',
        'Real-world case studies from leading companies',
        'Direct mentorship and guidance',
        'Access to exclusive industry insights',
        'Certificates recognized by top employers',
      ],
      useCases: [
        'Professionals looking to upskill in emerging technologies',
        'Developers wanting to learn best practices from experts',
        'Career switchers seeking industry-relevant knowledge',
        'Teams looking for specialized training programs',
      ],
      color: 'primary',
    },
    {
      icon: Trophy,
      title: 'Competitive Programming & Hackathons',
      subtitle: 'CODITSU ARENA',
      description: 'Compete in challenges and hackathons that solve real-world industry problems',
      benefits: [
        'Regular coding competitions and hackathons',
        'Real-world problems from partner companies',
        'Global leaderboards and rankings',
        'Win prizes, recognition, and job opportunities',
        'Network with top developers worldwide',
        'Direct visibility to hiring companies',
      ],
      useCases: [
        'Competitive programmers showcasing their skills',
        'Students building impressive portfolios',
        'Developers seeking job opportunities through competitions',
        'Teams collaborating on innovation challenges',
      ],
      color: 'secondary',
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Complete Solutions for <span className="text-primary">Career Success</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From coding practice to interview prep, we provide everything you need to land your dream job.
          </p>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              
              return (
                <div key={index} className="space-y-8">
                  {/* Solution Header */}
                  <div className="text-center max-w-3xl mx-auto">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                      solution.color === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'
                    }`}>
                      <Icon className={`w-8 h-8 ${
                        solution.color === 'primary' ? 'text-primary' : 'text-secondary'
                      }`} />
                    </div>
                    <div className={`text-sm font-bold mb-2 ${
                      solution.color === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}>
                      {solution.subtitle}
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                      {solution.title}
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      {solution.description}
                    </p>
                  </div>

                  {/* Benefits & Use Cases Grid */}
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Benefits */}
                    <div className="bg-card border border-border rounded-2xl p-8">
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <CheckCircle className={solution.color === 'primary' ? 'text-primary' : 'text-secondary'} size={24} />
                        What You Get
                      </h3>
                      <div className="space-y-4">
                        {solution.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                              solution.color === 'primary' ? 'bg-primary' : 'bg-secondary'
                            }`}></div>
                            <span className="text-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Use Cases */}
                    <div className="bg-gradient-to-br from-card/50 to-card border border-border rounded-2xl p-8">
                      <h3 className="text-xl font-bold mb-6">Perfect For</h3>
                      <div className="space-y-4">
                        {solution.useCases.map((useCase, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                              solution.color === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'
                            }`}>
                              <div className={`w-2 h-2 rounded-full ${
                                solution.color === 'primary' ? 'bg-primary' : 'bg-secondary'
                              }`}></div>
                            </div>
                            <span className="text-foreground">{useCase}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="text-center">
                    <Button
                      onClick={() => onNavigate('products')}
                      size="lg"
                      className={`${
                        solution.color === 'primary' 
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                      } px-8`}
                    >
                      Explore {solution.subtitle.split(' ')[1]}
                    </Button>
                  </div>

                  {/* Divider */}
                  {index < solutions.length - 1 && (
                    <div className="border-t border-border/50 pt-12"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-muted-foreground text-lg">
              Join the community that's transforming careers
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Coding Problems</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Companies Hiring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to transform your career?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Get access to all our solutions and start your journey to success today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('login')}
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
              >
                Get Started Free
              </Button>
              <Button
                onClick={() => onNavigate('pricing')}
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 px-8"
              >
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
