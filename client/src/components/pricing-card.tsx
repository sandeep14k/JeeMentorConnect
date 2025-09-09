import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  buttonText: string;
  planType: "class_11" | "class_12_dropper";
  variant: "primary" | "secondary";
  popular?: boolean;
  "data-testid"?: string;
}

export function PricingCard({
  title,
  description,
  price,
  period,
  features,
  buttonText,
  planType,
  variant,
  popular,
  "data-testid": testId,
}: PricingCardProps) {
  const { user } = useAuth();
  
  const borderClass = variant === "primary" 
    ? "border-2 border-border hover:border-primary/50" 
    : "border-2 border-secondary hover:border-secondary/70";
  
  const buttonClass = variant === "primary" 
    ? "bg-primary text-primary-foreground hover:opacity-90" 
    : "bg-secondary text-secondary-foreground hover:opacity-90";
  
  const iconColor = variant === "primary" ? "text-primary" : "text-secondary";

  return (
    <Card className={`shadow-lg transition-all relative ${borderClass}`} data-testid={testId}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-secondary text-secondary-foreground px-4 py-1">
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold" data-testid={`${testId}-title`}>{title}</h3>
            <p className="text-muted-foreground" data-testid={`${testId}-description`}>{description}</p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${iconColor}`} data-testid={`${testId}-price`}>{price}</div>
            <div className="text-sm text-muted-foreground">{period}</div>
          </div>
        </div>
        
        <div className="space-y-4 mb-8" data-testid={`${testId}-features`}>
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3" data-testid={`${testId}-feature-${index}`}>
              <Check className={`h-5 w-5 mt-0.5 ${iconColor}`} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        <Button 
          className={`w-full py-3 font-semibold transition-all ${buttonClass}`}
          asChild
          data-testid={`${testId}-button`}
        >
          <Link href={user ? `/subscription?plan=${planType}` : "/auth"}>
            {buttonText}
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
