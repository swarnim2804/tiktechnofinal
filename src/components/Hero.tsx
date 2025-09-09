import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-event.jpg";

const Hero = () => {
  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elegant event setup showcasing TikTechno's professional event planning"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up">
            <span className="block text-foreground">Crafting</span>
            <span className="block bg-hero-gradient bg-clip-text text-transparent">
              Unforgettable
            </span>
            <span className="block text-foreground">Events</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed animate-fade-up">
            From dream weddings to corporate galas, we bring your vision to life with
            creative décor, stunning lighting, and personalized experiences that leave
            lasting impressions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up">
            <Button variant="hero" size="lg" className="text-lg" onClick={scrollToRegistration}>
              Book Your Event
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="outline" size="lg" className="text-lg" onClick={scrollToGallery}>
              View Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/2 right-10 opacity-20 animate-float">
        <div className="w-32 h-32 bg-purple-gradient rounded-full blur-xl"></div>
      </div>
      <div className="absolute bottom-1/4 right-1/4 opacity-30 animate-float" style={{ animationDelay: "1s" }}>
        <div className="w-20 h-20 bg-gold-gradient rounded-full blur-lg"></div>
      </div>
    </section>
  );
};

export default Hero;