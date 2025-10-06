import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Briefcase, Calendar, MessageSquare, Search, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Landing = () => {
  const features = [
    {
      icon: Users,
      title: "Connect with Alumni",
      description: "Build meaningful connections with alumni from your institution across the globe.",
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description: "Discover job openings and mentorship opportunities from fellow alumni.",
    },
    {
      icon: Calendar,
      title: "Events & Reunions",
      description: "Stay updated on alumni events, reunions, and networking sessions.",
    },
    {
      icon: MessageSquare,
      title: "Discussion Groups",
      description: "Join groups based on your batch, department, or interests.",
    },
    {
      icon: Search,
      title: "Advanced Search",
      description: "Find alumni by company, location, skills, or graduation year.",
    },
    {
      icon: TrendingUp,
      title: "Mentorship Program",
      description: "Give back or learn from experienced alumni in your field.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground mb-6 leading-tight">
              Connect. Grow. Give Back.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed font-sans">
              Join thousands of alumni building meaningful connections, advancing careers, and making an impact together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" variant="secondary" className="shadow-glow font-semibold">
                <Link to="/register">Get Started</Link>
              </Button>
              <Button asChild size="xl" variant="outline" className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-card/20 font-medium">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Everything You Need</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-sans">
              AlmaConnect provides all the tools you need to stay connected with your alumni network.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center mb-4 shadow-md">
                  <feature.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold font-heading mb-2">{feature.title}</h3>
                <p className="text-muted-foreground font-sans">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold mb-2">50,000+</div>
              <div className="text-primary-foreground/80">Active Alumni</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
              <div className="text-primary-foreground/80">Job Postings</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Annual Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-12 text-center bg-primary shadow-glow">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-4">
              Ready to Reconnect?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 font-sans">
              Join your alumni community today and start building meaningful connections.
            </p>
            <Button asChild size="xl" variant="secondary">
              <Link to="/register">Create Your Profile</Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold">AlmaConnect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting alumni worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/feed" className="hover:text-foreground transition-colors">Feed</Link></li>
                <li><Link to="/jobs" className="hover:text-foreground transition-colors">Jobs</Link></li>
                <li><Link to="/events" className="hover:text-foreground transition-colors">Events</Link></li>
                <li><Link to="/groups" className="hover:text-foreground transition-colors">Groups</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Guidelines</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 AlmaConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
