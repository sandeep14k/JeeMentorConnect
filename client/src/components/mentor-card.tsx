import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Users } from "lucide-react";
import { Link } from "wouter";
import type { Mentor } from "@shared/schema";

interface MentorCardProps {
  mentor: Mentor & { user?: any };
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-all border border-border" data-testid={`mentor-card-${mentor.id}`}>
      <CardContent className="p-6">
        <Avatar className="w-20 h-20 mx-auto mb-4" data-testid={`mentor-avatar-${mentor.id}`}>
          <AvatarImage 
            src={mentor.user?.profileImage} 
            alt={mentor.user?.fullName || mentor.user?.username} 
          />
          <AvatarFallback>
            {(mentor.user?.fullName || mentor.user?.username || 'M').charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        
        <h3 className="text-xl font-bold text-center mb-2" data-testid={`mentor-name-${mentor.id}`}>
          {mentor.user?.fullName || mentor.user?.username}
        </h3>
        
        <p className="text-center text-muted-foreground text-sm mb-3" data-testid={`mentor-college-${mentor.id}`}>
          {mentor.college}, {mentor.branch}
        </p>
        
        <div className="text-center text-sm mb-4">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20" data-testid={`mentor-rank-${mentor.id}`}>
            JEE Advanced Rank: {mentor.jeeRank}
          </Badge>
        </div>
        
        <div className="text-xs text-muted-foreground text-center mb-4" data-testid={`mentor-specialization-${mentor.id}`}>
          <strong>Specializes in:</strong> {mentor.specialization?.join(", ")}
        </div>
        
        <div className="flex justify-center items-center space-x-4 text-xs mb-4">
          <div className="flex items-center" data-testid={`mentor-rating-${mentor.id}`}>
            <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
            <span>{mentor.rating}</span>
          </div>
          <div className="flex items-center text-muted-foreground" data-testid={`mentor-students-${mentor.id}`}>
            <Users className="h-4 w-4 mr-1" />
            <span>{mentor.studentsHelped}+ students</span>
          </div>
        </div>
        
        <Button 
          className="w-full" 
          size="sm"
          asChild
          data-testid={`mentor-book-button-${mentor.id}`}
        >
          <Link href={`/mentors?mentor=${mentor.id}&book=true`}>
            Book Free Session
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
