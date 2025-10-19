import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Sparkles, Target, TrendingUp, Globe, Shield, Zap, MessageSquare } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Sparkles,
      title: "Echtzeit-Optimierung",
      description: "KI-gestützte Content-Optimierung in Echtzeit für maximale Performance"
    },
    {
      icon: Target,
      title: "Testen statt riskieren",
      description: "Silicon Sampling testet deine Ideen bevor du sie veröffentlichst"
    },
    {
      icon: Globe,
      title: "Mehrsprachige Ergebnisse",
      description: "Generiere Content in über 20 Sprachen automatisch"
    },
    {
      icon: Shield,
      title: "Marken-Konsistenz",
      description: "Deine Markenidentität bleibt über alle Kanäle hinweg erhalten"
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Detaillierte Einblicke in die Performance deines Contents"
    },
    {
      icon: Zap,
      title: "Schnelle Generierung",
      description: "Erhalte professionellen Content in Sekunden statt Stunden"
    },
    {
      icon: MessageSquare,
      title: "Multi-Channel",
      description: "Ein Tool für Social Media, E-Mail, Blog und mehr"
    },
    {
      icon: Check,
      title: "24/7 Verfügbar",
      description: "Dein KI-Mitarbeiter arbeitet rund um die Uhr für dich"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <div className="bg-wolli-mint rounded-3xl p-12 lg:p-16">
              <h1 className="text-6xl font-extrabold text-wolli-text mb-6 leading-tight" data-testid="text-hero-title">
                Dein Mitarbeiter, der nie schläft und alles regelt
              </h1>
              <p className="text-xl text-wolli-subtle leading-relaxed mb-8" data-testid="text-hero-subtitle">
                Mit Wolli erstellst und skalierst du personalisierten Content für Social Media, Performance-Marketing, Blogs, Newsletter & Webseiten, während dein Marketing wächst.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-wolli-dark text-white text-lg px-8 py-6 shadow-lg hover-elevate active-elevate-2"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-hero-cta"
                >
                  Jetzt bestellen
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-wolli-subtle" />
                  <span className="text-sm text-wolli-subtle font-medium">Jederzeit kündbar</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-wolli-subtle" />
                  <span className="text-sm text-wolli-subtle font-medium">24/7 einsatzbereit</span>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative hidden lg:block">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl p-8 aspect-[4/3]">
                <div className="bg-white rounded-xl h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <Sparkles className="w-24 h-24 text-wolli-green mx-auto mb-4" />
                    <p className="text-2xl font-bold text-wolli-text">Dashboard Preview</p>
                    <p className="text-wolli-subtle mt-2">Intuitive KI-Marketing Platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-wolli-text mb-4">Leistungsstarke Features</h2>
            <p className="text-xl text-wolli-subtle max-w-2xl mx-auto">
              Alles was du brauchst, um dein Marketing auf das nächste Level zu bringen
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate transition-shadow" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <feature.icon className="w-12 h-12 text-wolli-green mb-4" />
                  <h3 className="text-lg font-bold text-wolli-text mb-2">{feature.title}</h3>
                  <p className="text-sm text-wolli-subtle leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wolli-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Bereit durchzustarten?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Starte jetzt mit wolli.ai und erlebe die Zukunft des KI-gestützten Marketings
          </p>
          <Button
            size="lg"
            className="bg-wolli-green text-white text-lg px-8 py-6 shadow-lg hover-elevate active-elevate-2"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-footer-cta"
          >
            Kostenlos testen
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 border-t border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center text-wolli-subtle text-sm">
            <p>&copy; 2025 wolli.ai. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
