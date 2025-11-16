import { Users, TrendingUp, Award, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface BusinessPageProps {
  onNavigate: (page: string) => void;
}

export function BusinessPage({ onNavigate }: BusinessPageProps) {
  const benefits = [
    {
      icon: Users,
      title: 'Scale Your Team',
      description: 'Train hundreds or thousands of employees with our flexible platform designed for growth.',
    },
    {
      icon: TrendingUp,
      title: 'Measure Impact',
      description: 'Track progress, measure ROI, and get detailed analytics on your team\'s learning journey.',
    },
    {
      icon: Award,
      title: 'Certified Workforce',
      description: 'Build a skilled team with industry-recognized certifications that add value to your organization.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'SOC 2 compliant with SSO integration, advanced permissions, and data protection.',
    },
  ];

  const features = [
    'Custom learning paths tailored to your industry',
    'Dedicated customer success manager',
    'Advanced reporting and analytics',
    'API access for seamless integration',
    'Priority support with 24/7 availability',
    'Unlimited seats and courses',
    'Custom branding and white-label options',
    'Compliance and certification tracking',
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Empower Your{' '}
                <span className="text-primary">Business</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Transform your workforce with cutting-edge skills training. Join 500+ companies that trust us to upskill their teams.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
              >
                Schedule a Demo
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Employees Trained</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">40%</div>
                <div className="text-sm text-muted-foreground">Productivity Boost</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Leading Companies Choose Us
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to build a world-class learning culture
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Enterprise Features Built for Scale
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Get everything you need to train, track, and transform your workforce with our comprehensive enterprise solution.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Request a Demo</h3>
              <form className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Company Name"
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Input
                    type="text"
                    placeholder="Full Name"
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Work Email"
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    className="bg-input-background border-border"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:border-primary">
                    <option>Company Size</option>
                    <option>1-50 employees</option>
                    <option>51-200 employees</option>
                    <option>201-1000 employees</option>
                    <option>1000+ employees</option>
                  </select>
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Schedule Demo
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by Industry Leaders
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "This platform transformed how we train our developers. The ROI has been incredible.",
                author: "Sarah Johnson",
                role: "CTO, TechCorp",
              },
              {
                quote: "The analytics and reporting features give us real insights into our team's progress.",
                author: "Michael Chen",
                role: "VP of Learning, GlobalTech",
              },
              {
                quote: "Best investment we've made in our team's development. The support is outstanding.",
                author: "Emily Rodriguez",
                role: "Head of HR, InnovateCo",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-8"
              >
                <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to get started?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of companies already transforming their workforce with our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
              >
                Schedule a Demo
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
