import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { stripePromise } from "@/lib/stripe";
import { Check, Gift, CreditCard, Shield } from "lucide-react";

const CheckoutForm = ({ planType, referralCode }: { planType: string; referralCode: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + "/dashboard",
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Payment Successful",
          description: "Welcome to AchieveX! Your subscription is now active.",
        });
        setLocation("/dashboard");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-payment">
      <PaymentElement />
      
      <div className="bg-muted/30 p-4 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Shield className="h-4 w-4 text-accent" />
          <span className="text-sm font-semibold">Secure Payment</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Your payment information is encrypted and secure. Powered by Stripe.
        </p>
      </div>

      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full"
        size="lg"
        data-testid="button-pay"
      >
        {isProcessing ? "Processing..." : "Complete Payment"}
      </Button>
    </form>
  );
};

export default function Subscription() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [discount, setDiscount] = useState(0);
  const [isValidatingCode, setIsValidatingCode] = useState(false);
  const [step, setStep] = useState<"select" | "payment">("select");

  // Get plan from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    if (plan && ['class_11', 'class_12_dropper'].includes(plan)) {
      setSelectedPlan(plan);
    }
  }, []);

  if (!user) {
    setLocation("/auth");
    return null;
  }

  const plans = {
    class_11: {
      title: "Class 11th Plan",
      price: 999,
      features: [
        "4 Test Analysis sessions",
        "1:1 Personalized Mentorship",
        "Weekly Performance Check",
        "Daily Target Setting",
        "FREE First Session",
        "Study Materials Access"
      ]
    },
    class_12_dropper: {
      title: "Class 12th/Dropper Plan",
      price: 1499,
      features: [
        "6 Test Analysis sessions",
        "Intensive 1:1 Mentorship",
        "Bi-weekly Performance Check",
        "Priority-based Daily Targets",
        "FREE First Session",
        "Emergency Doubt Support",
        "Advanced Study Materials"
      ]
    }
  };

  const validateReferralCode = async () => {
    if (!referralCode.trim()) {
      setDiscount(0);
      return;
    }

    setIsValidatingCode(true);
    try {
      const response = await apiRequest("GET", `/api/referral/${referralCode}`);
      const referral = await response.json();
      setDiscount(referral.discountPercentage);
      toast({
        title: "Valid Code!",
        description: `${referral.discountPercentage}% discount applied`,
      });
    } catch (error) {
      setDiscount(0);
      toast({
        title: "Invalid Code",
        description: "Please check your referral code",
        variant: "destructive",
      });
    } finally {
      setIsValidatingCode(false);
    }
  };

  const createSubscription = async () => {
    if (!selectedPlan) return;

    try {
      const response = await apiRequest("POST", "/api/create-subscription", {
        planType: selectedPlan,
        referralCode: referralCode.trim() || undefined,
      });
      const data = await response.json();
      setClientSecret(data.clientSecret);
      setStep("payment");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create subscription",
        variant: "destructive",
      });
    }
  };

  const currentPlan = selectedPlan ? plans[selectedPlan as keyof typeof plans] : null;
  const originalPrice = currentPlan?.price || 0;
  const discountAmount = Math.floor((originalPrice * discount) / 100);
  const finalPrice = originalPrice - discountAmount;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-subscription">Choose Your Plan</h1>
          <p className="text-muted-foreground">
            Start your journey to JEE success with personalized mentorship
          </p>
        </div>

        {step === "select" && (
          <>
            {/* Plan Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {Object.entries(plans).map(([key, plan]) => (
                <Card
                  key={key}
                  className={`cursor-pointer transition-all ${
                    selectedPlan === key
                      ? "border-primary shadow-lg ring-2 ring-primary/20"
                      : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedPlan(key)}
                  data-testid={`plan-card-${key}`}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{plan.title}</CardTitle>
                      <div className="text-right">
                        <div className="text-2xl font-bold">₹{plan.price}</div>
                        <div className="text-sm text-muted-foreground">per month</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Referral Code */}
            <Card className="mb-6" data-testid="card-referral">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Gift className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold">Have a Referral Code?</h3>
                </div>
                <div className="flex space-x-3">
                  <div className="flex-1">
                    <Input
                      placeholder="Enter referral code"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      data-testid="input-referral-code"
                    />
                  </div>
                  <Button
                    variant="outline"
                    onClick={validateReferralCode}
                    disabled={isValidatingCode || !referralCode.trim()}
                    data-testid="button-validate-referral"
                  >
                    {isValidatingCode ? "Checking..." : "Apply"}
                  </Button>
                </div>
                {discount > 0 && (
                  <div className="mt-3 p-3 bg-accent/10 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-accent">
                        {discount}% Discount Applied!
                      </span>
                      <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
                        Save ₹{discountAmount}
                      </Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Price Summary */}
            {currentPlan && (
              <Card className="mb-6" data-testid="card-price-summary">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Price Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>{currentPlan.title}</span>
                      <span>₹{originalPrice}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-accent">
                        <span>Referral Discount ({discount}%)</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between font-semibold">
                      <span>Total</span>
                      <span>₹{finalPrice}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Proceed Button */}
            <div className="text-center">
              <Button
                size="lg"
                onClick={createSubscription}
                disabled={!selectedPlan}
                data-testid="button-proceed-payment"
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Proceed to Payment
              </Button>
            </div>
          </>
        )}

        {step === "payment" && clientSecret && currentPlan && (
          <Card data-testid="card-payment">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Complete Your Payment</span>
              </CardTitle>
              <CardDescription>
                {currentPlan.title} - ₹{finalPrice}/month
                {discount > 0 && (
                  <Badge variant="outline" className="ml-2 bg-accent/20 text-accent border-accent/30">
                    {discount}% OFF
                  </Badge>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Elements 
                stripe={stripePromise} 
                options={{ 
                  clientSecret,
                  appearance: {
                    theme: 'stripe',
                  }
                }}
              >
                <CheckoutForm planType={selectedPlan} referralCode={referralCode} />
              </Elements>
            </CardContent>
          </Card>
        )}

        {/* Back Button */}
        {step === "payment" && (
          <div className="text-center mt-4">
            <Button
              variant="ghost"
              onClick={() => setStep("select")}
              data-testid="button-back-to-plans"
            >
              ← Back to Plan Selection
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
