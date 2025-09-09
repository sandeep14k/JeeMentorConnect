import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Navbar } from "@/components/navbar";
import { MentorCard } from "@/components/mentor-card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/use-auth";
import { Calendar, Clock, Filter, Search } from "lucide-react";

export default function Mentors() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<any>(null);
  const [bookingForm, setBookingForm] = useState({
    scheduledAt: "",
    notes: "",
  });

  // Check URL params for booking flow
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const mentorId = urlParams.get('mentor');
    const shouldBook = urlParams.get('book') === 'true';
    
    if (mentorId && shouldBook && mentors) {
      const mentor = (mentors as any).find((m: any) => m.id === mentorId);
      if (mentor) {
        setSelectedMentor(mentor);
        setShowBookingDialog(true);
      }
    }
  }, []);

  const { data: mentors, isLoading: mentorsLoading } = useQuery({
    queryKey: ["/api/mentors"],
  });

  const bookSessionMutation = useMutation({
    mutationFn: async (sessionData: any) => {
      const response = await apiRequest("POST", "/api/sessions", sessionData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
      toast({
        title: "Success",
        description: "Session booked successfully!",
      });
      setShowBookingDialog(false);
      setSelectedMentor(null);
      setBookingForm({ scheduledAt: "", notes: "" });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to book session",
        variant: "destructive",
      });
    },
  });

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !bookingForm.scheduledAt) return;

    bookSessionMutation.mutate({
      mentorId: selectedMentor.id,
      scheduledAt: new Date(bookingForm.scheduledAt).toISOString(),
      duration: 60, // 1 hour default
      sessionType: "free",
      notes: bookingForm.notes,
    });
  };

  // Filter mentors based on search and subject
  const filteredMentors = (mentors as any)?.filter((mentor: any) => {
    const matchesSearch = !searchTerm || 
      mentor.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.branch.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSubject = !selectedSubject || 
      mentor.specialization?.some((s: string) => s.toLowerCase().includes(selectedSubject.toLowerCase()));
    
    return matchesSearch && matchesSubject;
  }) || [];

  const subjects = ["Physics", "Chemistry", "Mathematics"];

  if (!user) {
    setLocation("/auth");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-mentors">Find Your Perfect Mentor</h1>
          <p className="text-muted-foreground">
            Connect with IIT toppers who have cracked JEE Advanced
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8" data-testid="card-filters">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="search">Search Mentors</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search by name, college, or branch..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    data-testid="input-search"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <Label htmlFor="subject">Subject</Label>
                <select
                  id="subject"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm"
                  data-testid="select-subject"
                >
                  <option value="">All Subjects</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mentors Grid */}
        {mentorsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <Card key={i} className="shadow-lg" data-testid={`skeleton-mentor-${i}`}>
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-muted rounded-full mx-auto mb-4 animate-pulse" />
                  <div className="h-4 bg-muted rounded mx-auto mb-2 animate-pulse" />
                  <div className="h-3 bg-muted rounded mx-auto mb-3 animate-pulse w-2/3" />
                  <div className="h-6 bg-muted rounded mx-auto mb-4 animate-pulse w-1/2" />
                  <div className="h-8 bg-muted rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredMentors.length === 0 ? (
          <Card className="text-center py-12" data-testid="mentors-empty">
            <CardContent>
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No mentors found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="mentors-grid">
            {filteredMentors.map((mentor: any) => (
              <div key={mentor.id} className="relative">
                <MentorCard mentor={mentor} />
                <Button
                  className="absolute bottom-4 left-4 right-4 mx-auto"
                  onClick={() => {
                    setSelectedMentor(mentor);
                    setShowBookingDialog(true);
                  }}
                  data-testid={`book-session-${mentor.id}`}
                >
                  Book Free Session
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Booking Dialog */}
        <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
          <DialogContent className="sm:max-w-md" data-testid="dialog-booking">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Book Free Session</span>
              </DialogTitle>
              <DialogDescription>
                {selectedMentor && (
                  <>
                    Schedule your first free session with{" "}
                    <span className="font-semibold">
                      {selectedMentor.user?.fullName || selectedMentor.user?.username}
                    </span>
                  </>
                )}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleBookSession} className="space-y-4" data-testid="form-booking">
              <div>
                <Label htmlFor="scheduledAt">Preferred Date & Time</Label>
                <Input
                  id="scheduledAt"
                  type="datetime-local"
                  value={bookingForm.scheduledAt}
                  onChange={(e) => setBookingForm({ ...bookingForm, scheduledAt: e.target.value })}
                  min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 16)}
                  required
                  data-testid="input-scheduled-at"
                />
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any specific topics you'd like to discuss..."
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  rows={3}
                  data-testid="textarea-notes"
                />
              </div>

              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Duration: 60 minutes</span>
              </div>

              <div className="bg-accent/10 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
                    FREE
                  </Badge>
                  <span className="font-semibold">First Session</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your first session is completely free. No commitments, just value!
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowBookingDialog(false)}
                  className="flex-1"
                  data-testid="button-cancel-booking"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={bookSessionMutation.isPending}
                  className="flex-1"
                  data-testid="button-confirm-booking"
                >
                  {bookSessionMutation.isPending ? "Booking..." : "Book Session"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
