import { FileText, Video, Headphones, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

interface ResourcesPageProps {
  onNavigate: (page: string) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const resources = [
    {
      icon: FileText,
      title: 'Blog & Articles',
      description: 'Expert insights, industry trends, and learning tips from our team of educators.',
      items: [
        'Career Development Tips',
        'Technology Trends',
        'Student Success Stories',
        'Learning Strategies',
      ],
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Free video content to help you get started with various technologies and concepts.',
      items: [
        'Getting Started Guides',
        'Weekly Webinars',
        'Expert Interviews',
        'Live Q&A Sessions',
      ],
    },
    {
      icon: Headphones,
      title: 'Podcast Series',
      description: 'Listen to conversations with industry leaders and successful graduates.',
      items: [
        'Career Journey Stories',
        'Industry Expert Talks',
        'Tech Deep Dives',
        'Entrepreneurship Tips',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Community Forum',
      description: 'Connect with fellow learners, share knowledge, and get help from our community.',
      items: [
        'Study Groups',
        'Project Collaboration',
        'Peer Support',
        'Networking Events',
      ],
    },
  ];

  const guides = [
    {
      title: 'Career Guide 2025',
      description: 'Complete guide to launching your tech career',
      category: 'Career',
    },
    {
      title: 'Web Development Roadmap',
      description: 'Step-by-step path to becoming a web developer',
      category: 'Development',
    },
    {
      title: 'Data Science Fundamentals',
      description: 'Essential concepts every data scientist should know',
      category: 'Data Science',
    },
    {
      title: 'Interview Preparation Guide',
      description: 'Ace your technical interviews with confidence',
      category: 'Career',
    },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-card to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Learning <span className="text-primary">Resources</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Everything you need to succeed in your learning journey - from articles and videos to podcasts and community support.
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-xl"
                >
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{resource.title}</h3>
                      <p className="text-muted-foreground">{resource.description}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {resource.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {item}
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => onNavigate('login')}
                    className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Explore {resource.title}
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Downloadable Guides */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Free Downloadable Guides
              </h2>
              <p className="text-muted-foreground text-lg">
                Get our comprehensive guides to accelerate your learning
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {guides.map((guide, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
                >
                  <div className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-medium mb-4">
                    {guide.category}
                  </div>
                  <h4 className="font-bold mb-2">{guide.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{guide.description}</p>
                  <Button
                    onClick={() => onNavigate('login')}
                    variant="outline"
                    size="sm"
                    className="w-full border-border hover:bg-card"
                  >
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Stay Updated
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Subscribe to our newsletter for the latest resources, course updates, and industry insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:border-primary"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
