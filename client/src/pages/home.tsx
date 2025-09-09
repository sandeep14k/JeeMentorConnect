import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navbar } from "@/components/navbar";
import { MentorCard } from "@/components/mentor-card";
import { PricingCard } from "@/components/pricing-card";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { 
  Star, 
  Video, 
  Play, 
  UserCog, 
  ListTodo, 
  Medal, 
  Check, 
  CalendarCheck, 
  ChartLine, 
  MessageCircle, 
  Flame, 
  Users, 
  Smartphone,
  Gift,
  GraduationCap,
  Trophy,
  Rocket,
  Phone,
  Instagram,
  Linkedin,
  Youtube,
  Send
} from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  const [referralCode, setReferralCode] = useState("");

  const { data: mentors, isLoading: mentorsLoading } = useQuery({
    queryKey: ["/api/mentors"],
  });

  const displayedMentors = (mentors as any)?.slice(0, 3) || [];
  const additionalMentorsCount = Math.max(0, ((mentors as any)?.length || 7) - 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-8 inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium" data-testid="hero-badge">
            <Star className="h-4 w-4" />
            <span>New Platform - 7 Expert IIT Mentors Available</span>
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" data-testid="hero-title">
            Master JEE with<br />
            <span className="text-foreground">IIT Toppers</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
            Connect 1:1 with IITian mentors who cracked JEE Advanced. Get personalized syllabus, 
            curated questions, and the discipline that guarantees success.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="px-8 py-4 text-lg font-semibold shadow-lg"
              asChild
              data-testid="button-book-free-session"
            >
              <Link href={user ? "/mentors" : "/auth"}>
                <Video className="mr-2 h-5 w-5" />
                Book Free Session
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-4 text-lg font-semibold"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
          
          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center" data-testid="stat-mentors">
              <div className="text-3xl font-bold text-primary">7</div>
              <div className="text-muted-foreground">Expert IIT Mentors</div>
            </div>
            <div className="text-center" data-testid="stat-syllabus">
              <div className="text-3xl font-bold text-secondary">60%</div>
              <div className="text-muted-foreground">Syllabus for 99%ile</div>
            </div>
            <div className="text-center" data-testid="stat-free">
              <div className="text-3xl font-bold text-accent">FREE</div>
              <div className="text-muted-foreground">First Session</div>
            </div>
          </div>
        </div>
      </section>

      {/* Three X-Factors Section */}
      <section className="py-24 bg-muted/30" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="heading-x-factors">Our 3 Game-Changing X-Factors</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              What makes AchieveX different? These three pillars that guarantee your JEE success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="shadow-lg hover:shadow-xl transition-all" data-testid="card-x-factor-1">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <UserCog className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Personalized Syllabus</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Every student is unique. We create a custom syllabus based on YOUR strengths and weaknesses. 
                  Why do 100% when 60% gives you 99%ile?
                </p>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">Tailored to your level & goals</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg hover:shadow-xl transition-all" data-testid="card-x-factor-2">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                  <ListTodo className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Curated Questions</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Stop wasting time on random questions. Get handpicked problems from JEE Mains, Advanced PYQs 
                  and reference books - selected by IITians for YOUR level.
                </p>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-muted-foreground">Quality over quantity approach</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg hover:shadow-xl transition-all" data-testid="card-x-factor-3">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Medal className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">"Sar Pe Danda" Effect</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  When an IITian mentor gives you daily tasks, weekly checks, and regular deadlines, 
                  you automatically become disciplined and consistent.
                </p>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-muted-foreground">Accountability that works</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="heading-pricing">Choose Your Success Path</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed specifically for Class 11th students and Class 12th/Droppers with different intensities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <PricingCard
              title="Class 11th Plan"
              description="Perfect foundation year preparation"
              price="₹999"
              period="per month"
              features={[
                "4 Test Analysis - Deep performance insights",
                "1:1 Mentorship with personalized syllabus",
                "Weekly Performance Check to stay on track",
                "Daily Targets for consistency",
                "FREE First Session with IIT mentor"
              ]}
              buttonText="Start Class 11th Journey"
              planType="class_11"
              variant="primary"
              data-testid="card-pricing-class-11"
            />
            
            <PricingCard
              title="Class 12th/Dropper"
              description="Intensive final year preparation"
              price="₹1,499"
              period="per month"
              features={[
                "6 Test Analysis - Comprehensive evaluation",
                "1:1 Mentorship for efficient time utilization",
                "Weekly Performance Check with detailed feedback",
                "Daily Targets + priority-based planning",
                "FREE First Session + Emergency doubt support"
              ]}
              buttonText="Secure Your IIT Seat"
              planType="class_12_dropper"
              variant="secondary"
              popular
              data-testid="card-pricing-class-12"
            />
          </div>
          
          {/* Referral Code Section */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-accent/10 px-6 py-3 rounded-full" data-testid="section-referral">
              <Gift className="h-5 w-5 text-accent" />
              <span className="text-accent font-semibold">Have a referral code? Get 10% discount!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Mentors */}
      <section className="py-24 bg-muted/30" id="mentors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="heading-mentors">Meet Your IIT Mentors</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              7 carefully selected IIT toppers who've cracked JEE Advanced with flying colors.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mentorsLoading ? (
              Array(4).fill(0).map((_, i) => (
                <Card key={i} className="shadow-lg" data-testid={`skeleton-mentor-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-muted rounded-full mx-auto mb-4 animate-pulse" />
                    <div className="h-4 bg-muted rounded mx-auto mb-2 animate-pulse" />
                    <div className="h-3 bg-muted rounded mx-auto mb-3 animate-pulse w-2/3" />
                    <div className="h-6 bg-muted rounded mx-auto mb-4 animate-pulse w-1/2" />
                  </CardContent>
                </Card>
              ))
            ) : (
              <>
                {displayedMentors.map((mentor: any) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
                
                {/* View All Mentors Card */}
                <Card className="bg-gradient-to-br from-primary to-secondary shadow-lg hover:shadow-xl transition-all" data-testid="card-view-all-mentors">
                  <CardContent className="p-6 text-center text-primary-foreground">
                    <div className="text-3xl font-bold mb-2">+{additionalMentorsCount}</div>
                    <div className="text-lg font-semibold mb-2">More Expert</div>
                    <div className="text-lg font-semibold mb-4">Mentors</div>
                    <p className="text-sm opacity-90 mb-4">
                      All from top IITs with proven track records
                    </p>
                    <Button variant="secondary" size="sm" asChild data-testid="button-view-all-mentors">
                      <Link href="/mentors">
                        View All Mentors
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="heading-features">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beyond mentorship, we provide a complete ecosystem for JEE preparation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: CalendarCheck, title: "Smart Scheduling", description: "Book sessions with mentors based on their availability and your convenience.", testId: "feature-scheduling" },
              { icon: ChartLine, title: "Progress Analytics", description: "Visual dashboards showing your improvement across all subjects and topics.", testId: "feature-analytics" },
              { icon: MessageCircle, title: "Real-time Chat", description: "Direct messaging with your mentor for quick doubt resolution anytime.", testId: "feature-chat" },
              { icon: Flame, title: "Study Streaks", description: "Gamified consistency tracking to keep you motivated every single day.", testId: "feature-streaks" },
              { icon: Users, title: "Peer Community", description: "Connect with fellow JEE aspirants for motivation and healthy competition.", testId: "feature-community" },
              { icon: Smartphone, title: "Mobile App", description: "Study on-the-go with our fully responsive mobile experience.", testId: "feature-mobile" }
            ].map((feature, index) => (
              <div key={index} className="text-center" data-testid={feature.testId}>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-24 bg-muted/30" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="heading-founder">Built by JEE Toppers, For JEE Aspirants</h2>
            </div>
            
            <Card className="shadow-lg" data-testid="card-founder">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="md:w-1/3">
                    <Avatar className="w-48 h-48 mx-auto" data-testid="img-founder">
                      <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" alt="Founder" />
                      <AvatarFallback>FD</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="md:w-2/3">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4" data-testid="text-founder-name">Meet Our Founder</h3>
                    <Badge variant="outline" className="mb-4 text-primary border-primary" data-testid="badge-founder-credentials">
                      IIT Kanpur Graduate • JEE Advanced Rank 42
                    </Badge>
                    <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-founder-quote">
                      "Having cracked JEE Advanced with a top 50 rank, I understand the exact pain points every 
                      aspirant faces. AchieveX was born from my personal experience of what actually works - 
                      not studying everything, but studying the RIGHT things with the RIGHT guidance."
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center space-x-2" data-testid="badge-college">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        <span>IIT Kanpur, CSE</span>
                      </div>
                      <div className="flex items-center space-x-2" data-testid="badge-rank">
                        <Trophy className="h-4 w-4 text-secondary" />
                        <span>JEE Adv. Rank 42</span>
                      </div>
                      <div className="flex items-center space-x-2" data-testid="badge-students">
                        <Users className="h-4 w-4 text-accent" />
                        <span>500+ Students Mentored</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8" data-testid="heading-cta">
              Ready to Transform Your JEE Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-12" data-testid="text-cta-description">
              Join hundreds of students already working with our IIT mentors. 
              Your first session is completely FREE - no commitments, just results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold shadow-lg"
                asChild
                data-testid="button-start-free-session"
              >
                <Link href={user ? "/mentors" : "/auth"}>
                  <Rocket className="mr-2 h-5 w-5" />
                  Start Free Session Now
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold"
                data-testid="button-call"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call: +91-XXXXXXXXX
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
              {[
                "No hidden charges",
                "Cancel anytime",
                "Money-back guarantee"
              ].map((text, index) => (
                <div key={index} className="flex items-center space-x-2" data-testid={`guarantee-${index}`}>
                  <Check className="h-4 w-4 text-accent" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div data-testid="footer-brand">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">A</span>
                </div>
                <span className="text-xl font-bold">AchieveX</span>
              </div>
              <p className="text-background/70 mb-4">
                Connecting JEE aspirants with IIT toppers for personalized mentorship and guaranteed success.
              </p>
              <div className="flex space-x-4">
                <Instagram className="h-6 w-6 hover:text-primary cursor-pointer transition-colors" data-testid="link-instagram" />
                <Linkedin className="h-6 w-6 hover:text-primary cursor-pointer transition-colors" data-testid="link-linkedin" />
                <Youtube className="h-6 w-6 hover:text-primary cursor-pointer transition-colors" data-testid="link-youtube" />
                <Send className="h-6 w-6 hover:text-primary cursor-pointer transition-colors" data-testid="link-telegram" />
              </div>
            </div>
            
            <div data-testid="footer-platform">
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-background/70">
                <li><Link href="/mentors" className="hover:text-background transition-colors">Find Mentors</Link></li>
                <li><Link href="#pricing" className="hover:text-background transition-colors">Pricing Plans</Link></li>
                <li><a href="#" className="hover:text-background transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Free Resources</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-support">
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-background/70">
                <li><a href="#" className="hover:text-background transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-background transition-colors">WhatsApp Support</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Technical Support</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-legal">
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-background/70">
                <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Refund Policy</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-background/70 text-sm" data-testid="text-copyright">
                © 2024 AchieveX. All rights reserved. Built with ❤️ for JEE aspirants.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-background/70">Made in India</span>
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-background/70">🇮🇳</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
