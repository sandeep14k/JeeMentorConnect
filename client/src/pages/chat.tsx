import { useState, useEffect, useRef } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";
import { useWebSocket } from "@/hooks/use-websocket";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Send, MessageCircle, Users, Clock } from "lucide-react";

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  messageType: "text" | "file" | "image";
  fileUrl?: string;
  isRead: boolean;
  createdAt: string;
}

export default function Chat() {
  const { mentorId } = useParams();
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [selectedMentorId, setSelectedMentorId] = useState(mentorId || "");
  const [newMessage, setNewMessage] = useState("");

  if (!user) {
    setLocation("/auth");
    return null;
  }

  // Fetch mentors
  const { data: mentors, isLoading: mentorsLoading } = useQuery({
    queryKey: ["/api/mentors"],
  });

  // Fetch messages for selected mentor
  const { data: messages, refetch: refetchMessages } = useQuery<Message[]>({
    queryKey: ["/api/messages", selectedMentorId],
    enabled: !!selectedMentorId,
  });

  // WebSocket for real-time messages
  const { isConnected } = useWebSocket({
    onMessage: (data) => {
      if (data.type === 'new_message') {
        // Refresh messages if it's for the current chat
        if (data.data.senderId === selectedMentorId || data.data.receiverId === selectedMentorId) {
          refetchMessages();
        }
      }
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: { receiverId: string; content: string }) => {
      const response = await apiRequest("POST", "/api/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages", selectedMentorId] });
      setNewMessage("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedMentorId) return;

    sendMessageMutation.mutate({
      receiverId: selectedMentorId,
      content: newMessage.trim(),
    });
  };

  const selectedMentor = (mentors as any)?.find((m: any) => m.id === selectedMentorId);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  // Group messages by date
  const groupedMessages = messages?.reduce((groups: any, message) => {
    const date = formatDate(message.createdAt);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {}) || {};

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
          {/* Mentors List */}
          <Card className="lg:col-span-1" data-testid="card-mentors-list">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Your Mentors</span>
              </CardTitle>
              <div className="flex items-center space-x-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-accent' : 'bg-muted-foreground'}`} />
                <span className={isConnected ? 'text-accent' : 'text-muted-foreground'}>
                  {isConnected ? 'Connected' : 'Connecting...'}
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[calc(100vh-20rem)]">
                {mentorsLoading ? (
                  <div className="p-4 space-y-4">
                    {Array(3).fill(0).map((_, i) => (
                      <div key={i} className="flex items-center space-x-3 animate-pulse" data-testid={`skeleton-mentor-${i}`}>
                        <div className="w-10 h-10 bg-muted rounded-full" />
                        <div className="flex-1">
                          <div className="h-4 bg-muted rounded w-2/3 mb-1" />
                          <div className="h-3 bg-muted rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (mentors as any)?.length === 0 ? (
                  <div className="p-8 text-center" data-testid="mentors-empty">
                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No mentors available</p>
                    <Button variant="outline" size="sm" className="mt-2" asChild>
                      <a href="/mentors">Find Mentors</a>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {(mentors as any)?.map((mentor: any) => (
                      <div
                        key={mentor.id}
                        className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors border-b ${
                          selectedMentorId === mentor.id ? 'bg-primary/5 border-primary/20' : ''
                        }`}
                        onClick={() => setSelectedMentorId(mentor.id)}
                        data-testid={`mentor-item-${mentor.id}`}
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={mentor.user?.profileImage} alt={mentor.user?.fullName} />
                            <AvatarFallback>
                              {(mentor.user?.fullName || mentor.user?.username || 'M').charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">
                              {mentor.user?.fullName || mentor.user?.username}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">
                              {mentor.college}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {mentor.specialization?.[0]}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2 flex flex-col" data-testid="card-chat">
            {selectedMentorId && selectedMentor ? (
              <>
                {/* Chat Header */}
                <CardHeader className="border-b">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={selectedMentor.user?.profileImage} alt={selectedMentor.user?.fullName} />
                      <AvatarFallback>
                        {(selectedMentor.user?.fullName || selectedMentor.user?.username || 'M').charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold" data-testid="chat-mentor-name">
                        {selectedMentor.user?.fullName || selectedMentor.user?.username}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedMentor.college} • {selectedMentor.branch}
                      </p>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-[calc(100vh-28rem)] p-4">
                    {Object.keys(groupedMessages).length === 0 ? (
                      <div className="text-center py-8" data-testid="chat-empty">
                        <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground mb-2">No messages yet</p>
                        <p className="text-sm text-muted-foreground">
                          Start the conversation with your mentor!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4" data-testid="messages-container">
                        {Object.entries(groupedMessages).map(([date, dateMessages]) => (
                          <div key={date}>
                            <div className="text-center py-2">
                              <Badge variant="outline" className="bg-muted/50">
                                {date}
                              </Badge>
                            </div>
                            <div className="space-y-2">
                              {(dateMessages as Message[]).map((message) => (
                                <div
                                  key={message.id}
                                  className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                                  data-testid={`message-${message.id}`}
                                >
                                  <div
                                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                      message.senderId === user.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted'
                                    }`}
                                  >
                                    <p className="text-sm">{message.content}</p>
                                    <div className="flex items-center justify-end space-x-1 mt-1">
                                      <Clock className="h-3 w-3 opacity-70" />
                                      <span className="text-xs opacity-70">
                                        {formatTime(message.createdAt)}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>

                {/* Message Input */}
                <div className="border-t p-4">
                  <form onSubmit={handleSendMessage} className="flex space-x-2" data-testid="form-message">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-1"
                      data-testid="input-message"
                    />
                    <Button
                      type="submit"
                      size="icon"
                      disabled={!newMessage.trim() || sendMessageMutation.isPending}
                      data-testid="button-send"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center">
                <div className="text-center" data-testid="select-mentor-prompt">
                  <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Select a Mentor</h3>
                  <p className="text-muted-foreground">
                    Choose a mentor from the list to start chatting
                  </p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
