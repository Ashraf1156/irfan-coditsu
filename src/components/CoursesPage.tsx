import { useState } from 'react';
import { Button } from './ui/button';
import { BookOpen, Building2, Briefcase, Code } from 'lucide-react';

interface CoursesPageProps {
  onNavigate: (page: string) => void;
}

export function CoursesPage({ onNavigate }: CoursesPageProps) {
  const [activeTab, setActiveTab] = useState<'interview' | 'product' | 'service' | 'coding'>('interview');
  const [showAllInterview, setShowAllInterview] = useState(false);
  const [showAllProduct, setShowAllProduct] = useState(false);
  const [showAllService, setShowAllService] = useState(false);
  const [showAllCoding, setShowAllCoding] = useState(false);

  const interviewPrepCourses = [
    'Aptitude',
    'HR Preparation',
    'Resume Prep',
    'Puzzles',
    'Interview Experience (Service Based)',
    'Interview Experience (Product Based)',
    'Group Discussion',
  ];

  const productBasedCompanies = [
    'Goldman Sachs',
    'Adobe',
    'Bosch',
    'Cisco',
    'ZOHO',
    'Gainsight',
    'Vuram',
    'Nalsoft',
    'Oracle',
    'NTT Data',
  ];

  const serviceBasedCompanies = [
    'TCS NQT/Ninja',
    'TCS Digital',
    'TCS Prime',
    'Wipro',
    'Cognizant',
    'TCS ITP',
    'IBM',
    'Tata Elxsi',
    'Deloitte',
    'Accenture',
    'Persistent',
    'Infosys SP and DSE',
    'Reliance Jio',
    'ZS Associates',
    'Josh Technologies',
    'InfyTQ',
    'DXC',
    'HSBC',
    'MindTree',
    'mPhasis',
    'Cognizant GenC Next',
    'Infosys',
    'Tech Mahindra',
    'Hexaware',
    'HCL',
    'LTI',
    'Capgemini',
  ];

  const codingCourses = [
    'Top 100 codes on C',
    'Top 100 codes on C++',
    'Top 100 codes on Java',
    'Top 100 codes on Python',
  ];

  // Show 12 items initially (3 rows × 4 columns on xl screens)
  const ITEMS_PER_VIEW = 12;
  
  const displayedInterviewCourses = showAllInterview ? interviewPrepCourses : interviewPrepCourses.slice(0, ITEMS_PER_VIEW);
  const displayedProductCompanies = showAllProduct ? productBasedCompanies : productBasedCompanies.slice(0, ITEMS_PER_VIEW);
  const displayedServiceCompanies = showAllService ? serviceBasedCompanies : serviceBasedCompanies.slice(0, ITEMS_PER_VIEW);
  const displayedCodingCourses = showAllCoding ? codingCourses : codingCourses.slice(0, ITEMS_PER_VIEW);

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            All <span className="text-primary">Courses</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive preparation resources for interviews, company-specific tracks, and coding practice
          </p>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('interview')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'interview'
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card border border-border text-foreground hover:border-primary/50'
              }`}
            >
              <BookOpen size={20} />
              <span className="font-medium">Interview Prep</span>
            </button>
            <button
              onClick={() => setActiveTab('product')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'product'
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card border border-border text-foreground hover:border-primary/50'
              }`}
            >
              <Building2 size={20} />
              <span className="font-medium">Product Based</span>
            </button>
            <button
              onClick={() => setActiveTab('service')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'service'
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card border border-border text-foreground hover:border-primary/50'
              }`}
            >
              <Briefcase size={20} />
              <span className="font-medium">Service Based</span>
            </button>
            <button
              onClick={() => setActiveTab('coding')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === 'coding'
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card border border-border text-foreground hover:border-primary/50'
              }`}
            >
              <Code size={20} />
              <span className="font-medium">Top 100 Codes</span>
            </button>
          </div>

          {/* Content */}
          <div className="bg-card border border-border rounded-2xl p-8">
            {activeTab === 'interview' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <BookOpen className="text-primary" size={28} />
                  Interview Preparation
                </h3>
                <p className="text-muted-foreground mb-8">
                  Master all aspects of the interview process with our comprehensive preparation courses.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayedInterviewCourses.map((course, index) => (
                    <button
                      key={index}
                      onClick={() => onNavigate('login')}
                      className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {course}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {!showAllInterview && interviewPrepCourses.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllInterview(true)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View More ({interviewPrepCourses.length - ITEMS_PER_VIEW} more)
                    </Button>
                  </div>
                )}
                
                {showAllInterview && interviewPrepCourses.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllInterview(false)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Show Less
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'product' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Building2 className="text-primary" size={28} />
                  Product Based Companies
                </h3>
                <p className="text-muted-foreground mb-8">
                  Prepare for top product-based companies with tailored interview questions and coding challenges.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayedProductCompanies.map((company, index) => (
                    <button
                      key={index}
                      onClick={() => onNavigate('login')}
                      className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {company}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {!showAllProduct && productBasedCompanies.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllProduct(true)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View More ({productBasedCompanies.length - ITEMS_PER_VIEW} more)
                    </Button>
                  </div>
                )}
                
                {showAllProduct && productBasedCompanies.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllProduct(false)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Show Less
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'service' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Briefcase className="text-primary" size={28} />
                  Service Based Companies
                </h3>
                <p className="text-muted-foreground mb-8">
                  Get ready for service-based company placements with company-specific preparation materials.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayedServiceCompanies.map((company, index) => (
                    <button
                      key={index}
                      onClick={() => onNavigate('login')}
                      className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {company}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {!showAllService && serviceBasedCompanies.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllService(true)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View More ({serviceBasedCompanies.length - ITEMS_PER_VIEW} more)
                    </Button>
                  </div>
                )}
                
                {showAllService && serviceBasedCompanies.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllService(false)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Show Less
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'coding' && (
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Code className="text-primary" size={28} />
                  Top 100 Coding Problems
                </h3>
                <p className="text-muted-foreground mb-8">
                  Master the essential coding problems in your preferred programming language.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayedCodingCourses.map((course, index) => (
                    <button
                      key={index}
                      onClick={() => onNavigate('login')}
                      className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {course}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {!showAllCoding && codingCourses.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllCoding(true)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View More ({codingCourses.length - ITEMS_PER_VIEW} more)
                    </Button>
                  </div>
                )}
                
                {showAllCoding && codingCourses.length > ITEMS_PER_VIEW && (
                  <div className="mt-6 text-center">
                    <Button
                      onClick={() => setShowAllCoding(false)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Show Less
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need to Succeed
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Interview Topics</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">40+</div>
              <div className="text-muted-foreground">Company Tracks</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">400+</div>
              <div className="text-muted-foreground">Coding Problems</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Students Learning</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Start Learning Today
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of students who are already preparing for their dream jobs with Coditsu.
            </p>
            <Button
              onClick={() => onNavigate('login')}
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
            >
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
