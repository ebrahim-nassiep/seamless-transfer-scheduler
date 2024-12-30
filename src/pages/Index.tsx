import { BookingForm } from "@/components/BookingForm";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <div className="container mx-auto px-4 -mt-16 relative z-10 mb-20">
        <BookingForm />
      </div>
      <Features />
    </div>
  );
};

export default Index;