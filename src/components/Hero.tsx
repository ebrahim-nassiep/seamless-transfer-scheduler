import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <div className="relative bg-primary py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-6 animate-fadeIn">
            Professional Airport Transfers for Business
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Reliable, comfortable, and efficient transfer services across South Africa. Perfect for business travelers and corporate clients.
          </p>
          <div className="space-x-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90">
              Book Now
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};