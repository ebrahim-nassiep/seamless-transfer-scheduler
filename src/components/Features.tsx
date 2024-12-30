import { Car, Clock, Shield, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Professional Drivers",
    description: "Experienced, vetted drivers with excellent track records",
    icon: Users,
  },
  {
    title: "Modern Fleet",
    description: "Wide range of well-maintained vehicles for all needs",
    icon: Car,
  },
  {
    title: "24/7 Service",
    description: "Available round the clock for your convenience",
    icon: Clock,
  },
  {
    title: "Secure Booking",
    description: "Safe and encrypted booking process",
    icon: Shield,
  },
];

export const Features = () => {
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-lg">
              <CardHeader>
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};