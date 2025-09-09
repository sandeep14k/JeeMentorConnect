import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/navbar";
import { ProgressChart } from "@/components/progress-chart";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Calendar,
  Target,
  TrendingUp,
  MessageCircle,
  BookOpen,
  Users,
  Award,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: sessions } = useQuery({
    queryKey: ["/api/sessions"],
  });

  const { data: progress } = useQuery({
    queryKey: ["/api/progress"],
  });

  const { data: testAnalyses } = useQuery({
    queryKey: ["/api/test-analysis"],
  });

  const upcomingSessions = (sessions as any)?.filter((s: any) => 
    new Date(s.scheduledAt) > new Date() && s.status === 'scheduled'
  ) || [];

  const completedSessions = (sessions as any)?.filter((s: any) => s.status === 'completed') || [];
  
  const currentStreak = (progress as any)?.length > 0 ? (progress as any)[(progress as any).length - 1].streak : 0;
  
  const todayProgress = (progress as any)?.find((p: any) => 
    new Date(p.date!).toDateString() === new Date().toDateString()
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-dashboard">
            Welcome back, {user?.fullName || user?.username}!
          </h1>
          <p className="text-muted-foreground">
            Let's continue your JEE preparation journey
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card data-testid="stat-streak">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Study Streak</p>
                  <p className="text-2xl font-bold">{currentStreak} days</p>
                </div>
                <Target className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-sessions">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Sessions Completed</p>
                  <p className="text-2xl font-bold">{completedSessions.length}</p>
                </div>
                <Users className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-tests">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tests Analyzed</p>
                  <p className="text-2xl font-bold">{(testAnalyses as any)?.length || 0}</p>
                </div>
                <Award className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-progress">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Today's Progress</p>
                  <p className="text-2xl font-bold">
                    {todayProgress ? `${todayProgress.tasksCompleted}/${todayProgress.totalTasks}` : '0/0'}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-chart-1" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Sessions */}
          <Card data-testid="card-upcoming-sessions">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Sessions</span>
              </CardTitle>
              <CardDescription>
                Your scheduled mentorship sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingSessions.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No upcoming sessions</p>
                  <Button asChild data-testid="button-book-session">
                    <Link href="/mentors">Book a Session</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingSessions.slice(0, 3).map((session: any) => (
                    <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`session-${session.id}`}>
                      <div>
                        <p className="font-medium">
                          {session.sessionType === 'free' ? 'Free Session' : 'Mentorship Session'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(session.scheduledAt).toLocaleDateString()} at{' '}
                          {new Date(session.scheduledAt).toLocaleTimeString()}
                        </p>
                      </div>
                      <Badge variant="outline">
                        {session.duration} min
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Daily Targets */}
          <Card data-testid="card-daily-targets">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Today's Targets</span>
              </CardTitle>
              <CardDescription>
                Your daily goals and progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!todayProgress || todayProgress.totalTasks === 0 ? (
                <div className="text-center py-8">
                  <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No targets set for today</p>
                  <p className="text-sm text-muted-foreground">
                    Connect with your mentor to set daily targets
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {todayProgress.tasksCompleted}/{todayProgress.totalTasks}
                    </span>
                  </div>
                  <Progress 
                    value={(todayProgress.tasksCompleted / todayProgress.totalTasks) * 100} 
                    className="w-full"
                    data-testid="progress-daily-targets"
                  />
                  <div className="space-y-2">
                    {Array.from({ length: todayProgress.totalTasks }, (_, i) => (
                      <div key={i} className="flex items-center space-x-2" data-testid={`target-${i}`}>
                        <CheckCircle 
                          className={`h-4 w-4 ${
                            i < todayProgress.tasksCompleted ? 'text-accent' : 'text-muted-foreground'
                          }`} 
                        />
                        <span className={`text-sm ${
                          i < todayProgress.tasksCompleted ? 'line-through text-muted-foreground' : ''
                        }`}>
                          Target {i + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progress Chart */}
          <Card className="lg:col-span-2" data-testid="card-progress-chart">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Progress Overview</span>
              </CardTitle>
              <CardDescription>
                Your study progress over the past week
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressChart data={(progress as any) || []} />
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-6" data-testid="heading-quick-actions">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2" asChild data-testid="button-book-session-action">
              <Link href="/mentors">
                <Calendar className="h-6 w-6" />
                Book Session
              </Link>
            </Button>
            
            <Button variant="outline" className="h-20 flex-col gap-2" asChild data-testid="button-chat-mentor">
              <Link href="/chat">
                <MessageCircle className="h-6 w-6" />
                Chat with Mentor
              </Link>
            </Button>
            
            <Button variant="outline" className="h-20 flex-col gap-2" data-testid="button-study-materials">
              <BookOpen className="h-6 w-6" />
              Study Materials
            </Button>
            
            <Button variant="outline" className="h-20 flex-col gap-2" asChild data-testid="button-subscription">
              <Link href="/subscription">
                <Award className="h-6 w-6" />
                Subscription
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
