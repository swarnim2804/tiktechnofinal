import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Clock, Heart } from "lucide-react";

const About = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Happy Clients",
      description: "Events planned with passion"
    },
    {
      icon: Award,
      number: "50+",
      label: "Awards Won",
      description: "Recognition for excellence"
    },
    {
      icon: Clock,
      number: "5+",
      label: "Years Experience",
      description: "Creating memorable moments"
    },
    {
      icon: Heart,
      number: "100%",
      label: "Client Satisfaction",
      description: "Dedication to perfection"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="bg-purple-gradient bg-clip-text text-transparent">TikTechno</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Founded with a passion for creating extraordinary experiences, TikTechno has been 
                at the forefront of event planning and management, transforming visions into 
                unforgettable realities.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-3 text-accent">Our Story</h3>
                <p className="text-muted-foreground leading-relaxed">
                  What started as a small team with big dreams has grown into a full-service 
                  event planning company. We believe every celebration deserves to be 
                  extraordinary, and we pour our creativity and expertise into making that happen.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-3 text-accent">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading event planning company that creates magical moments through 
                  innovative design, flawless execution, and personalized service that exceeds 
                  every client's expectations.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-3 text-accent">Our Values</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Creativity in every detail
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Personalized client experience
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Quality without compromise
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Innovation in event design
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={stat.label} className="text-center hover:shadow-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 150}ms` }}>
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-purple-gradient rounded-full">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold mb-2 bg-gold-gradient bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;