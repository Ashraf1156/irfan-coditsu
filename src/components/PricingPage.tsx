import { Check } from 'lucide-react';
import { Button } from './ui/button';

interface PricingPageProps {
  onNavigate: (page: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'Perfect for getting started with learning',
      features: [
        'Access to free courses',
        'Community forum access',
        'Basic learning resources',
      ],
      notIncluded: [
        'Course completion certificates',
        'Premium courses',
        'Live mentorship sessions',
        'Career services',
        'Priority support',
      ],
      popular: false,
    },
    {
      name: 'Pro',
      price: '₹2,499',
      period: 'per year',
      description: 'Best for serious learners and career switchers',
      features: [
        'Access to all courses',
        'Live mentorship sessions',
        'Career counseling',
        'Priority support',
        'Downloadable resources',
        'Certification programs',
        'Project reviews',
        'Interview preparation',
        'Course completion certificates',
        'Mobile app access',
      ],
      notIncluded: [],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact sales',
      description: 'Tailored solutions for organizations',
      features: [
        'Custom learning paths',
        'Dedicated account manager',
        'Advanced analytics',
        'API access',
        'SSO integration',
        'Custom branding',
        'Team management tools',
        'Bulk licensing',
      ],
      notIncluded: [],
      popular: false,
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Simple, <span className="text-primary">Transparent Pricing</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-card border rounded-2xl p-8 ${
                  plan.popular
                    ? 'border-primary shadow-2xl scale-105'
                    : 'border-border hover:border-primary/50'
                } transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                  </div>
                  <div className="text-muted-foreground text-sm">{plan.period}</div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, idx) => (
                    <div key={`not-${idx}`} className="flex items-start gap-3 opacity-50">
                      <div className="w-5 h-5 bg-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-0.5 bg-muted-foreground"></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => onNavigate('login')}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-card border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {[
              {
                question: 'Can I switch plans anytime?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
              },
              {
                question: 'Is there a refund policy?',
                answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with your purchase, contact us for a full refund.',
              },
              {
                question: 'Do you offer student discounts?',
                answer: 'Yes! Students with a valid .edu email address receive 50% off on all paid plans.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, PayPal, and bank transfers for enterprise plans.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-bold mb-2">{faq.question}</h4>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Still have questions?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Our team is here to help you find the perfect plan for your needs.
            </p>
            <Button
              onClick={() => onNavigate('resources')}
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
