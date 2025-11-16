import { Code, FileText, Video, Shield, GraduationCap, Trophy } from 'lucide-react';
import { Button } from './ui/button';

interface ProductsPageProps {
  onNavigate: (page: string) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const products = [
    {
      icon: Code,
      title: 'CODITSU PLAYGROUND',
      tagline: 'Code smarter, practice harder, land faster',
      description: 'Sharpen your coding skills with curated problems across multiple languages with Company Specific Modules.',
      features: [
        'Multi-language support',
        'Company-specific problem sets',
        'Real-time code execution',
        'Progress tracking',
        'Difficulty-based challenges',
        'Interview preparation focus',
      ],
      color: 'primary',
    },
    {
      icon: FileText,
      title: 'CODITSU BUILDER',
      tagline: 'Create resumes that get you noticed',
      description: 'Craft ATS-friendly resumes with professionally designed templates inspired by leading companies.',
      features: [
        'ATS-optimized templates',
        'AI-powered suggestions',
        'Company-inspired designs',
        'One-click export (PDF/DOCX)',
        'Real-time preview',
        'Industry-specific formats',
      ],
      color: 'secondary',
    },
    {
      icon: Video,
      title: 'CODITSU INTERVIEWS',
      tagline: 'Interview success, powered by AI',
      description: 'Prepare for your dream role with AI-powered interview simulations. Get tailored practice and instant feedback.',
      features: [
        'AI mock interviews',
        'Role-specific questions',
        'Real-time feedback',
        'Video analysis',
        'Performance metrics',
        'Personalized improvement tips',
      ],
      color: 'primary',
    },
    {
      icon: Shield,
      title: 'CODITSU ENVIRONMENT',
      tagline: 'Fair, secure, and real-world ready',
      description: 'Experience secure take-home assessments built to ensure fairness and integrity with real-world testing conditions.',
      features: [
        'Secure sandbox environment',
        'Plagiarism detection',
        'Browser lockdown',
        'Screen recording',
        'Time-bound assessments',
        'Automated evaluation',
      ],
      color: 'secondary',
    },
    {
      icon: GraduationCap,
      title: 'CODITSU SKILLUP',
      tagline: 'Learn directly from the best to stay ahead',
      description: 'Learn directly from industry leaders through hands-on workshops and build the expertise that today\'s top employers demand.',
      features: [
        'Live workshops from industry experts',
        'Hands-on project-based learning',
        'Real-world case studies',
        'Interactive Q&A sessions',
        'Industry-relevant curriculum',
        'Certificate of completion',
      ],
      color: 'primary',
    },
    {
      icon: Trophy,
      title: 'CODITSU ARENA',
      tagline: 'Compete, innovate, and unlock real opportunities',
      description: 'Compete in hackathons and challenges that address real-world industry problems.',
      features: [
        'Regular coding competitions',
        'Real-world problem challenges',
        'Leaderboard rankings',
        'Win prizes and recognition',
        'Network with top talent',
        'Visibility to recruiters',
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
            Our <span className="text-primary">Products</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Everything you need to prepare, practice, and land your dream job - all in one powerful platform.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {products.map((product, index) => {
              const Icon = product.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Product Info */}
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                      product.color === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'
                    }`}>
                      <Icon className={`w-8 h-8 ${
                        product.color === 'primary' ? 'text-primary' : 'text-secondary'
                      }`} />
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-3">
                      {product.title}
                    </h2>
                    <p className={`text-xl mb-4 ${
                      product.color === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}>
                      {product.tagline}
                    </p>
                    <p className="text-muted-foreground text-lg mb-6">
                      {product.description}
                    </p>
                    <Button
                      onClick={() => onNavigate('login')}
                      className={`${
                        product.color === 'primary' 
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                      }`}
                    >
                      Try {product.title.split(' ')[1]}
                    </Button>
                  </div>

                  {/* Features List */}
                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div className="bg-card border border-border rounded-2xl p-8">
                      <h3 className="text-xl font-bold mb-6">Key Features</h3>
                      <div className="space-y-4">
                        {product.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              product.color === 'primary' ? 'bg-primary/20' : 'bg-secondary/20'
                            }`}>
                              <div className={`w-2 h-2 rounded-full ${
                                product.color === 'primary' ? 'bg-primary' : 'bg-secondary'
                              }`}></div>
                            </div>
                            <span className="text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to accelerate your career?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Get access to all our products and start preparing for your dream job today.
          </p>
          <Button
            onClick={() => onNavigate('login')}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
}
