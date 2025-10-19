import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Target, FileText, Mail, MessageSquare, Palette, Globe, TrendingUp } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "Social Media Hero",
      badge: "Beliebt",
      description: "Erstelle ansprechende Social Media Posts für alle wichtigen Plattformen",
      benefits: [
        "Instagram, Facebook, LinkedIn Support",
        "Tonfall-Anpassung (Professionell, Locker, Enthusiastisch)",
        "Automatische Bild-Vorschläge",
        "Hashtag-Optimierung"
      ]
    },
    {
      icon: FileText,
      title: "Blog Artikel Generator",
      badge: "SEO",
      description: "Generiere SEO-optimierte Blog-Artikel mit strukturiertem Inhalt",
      benefits: [
        "Keyword-Optimierung",
        "Strukturierte H2-Überschriften",
        "Anpassbare Artikellänge",
        "Markdown-Export"
      ]
    },
    {
      icon: Mail,
      title: "HTML E-Mail Generator",
      badge: "Neu",
      description: "Professionelle E-Mail-Templates für Newsletter und Kampagnen",
      benefits: [
        "Responsive Design",
        "Newsletter-Templates",
        "Produkt-Launch E-Mails",
        "Reaktivierungs-Kampagnen"
      ]
    },
    {
      icon: Palette,
      title: "Marken & Produkte",
      badge: "Essential",
      description: "Definiere deine Markenidentität für konsistenten Content",
      benefits: [
        "Logo-Upload",
        "Markenfarben-Definition",
        "Produkt-Katalog",
        "Brand Voice Einstellungen"
      ]
    },
    {
      icon: MessageSquare,
      title: "Silicon Sampling",
      badge: "Premium",
      description: "Teste deine Marketing-Ideen mit KI-Feedback",
      benefits: [
        "Potenzial-Bewertung",
        "Zielgruppen-Analyse",
        "Konkurrenz-Vergleich",
        "Optimierungs-Empfehlungen"
      ]
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      badge: "Global",
      description: "Content in über 20 Sprachen generieren",
      benefits: [
        "Automatische Übersetzung",
        "Kulturelle Anpassung",
        "Lokale SEO-Optimierung",
        "Region-spezifische Inhalte"
      ]
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      badge: "Insights",
      description: "Detaillierte Einblicke in die Content-Performance",
      benefits: [
        "Engagement-Tracking",
        "Conversion-Analyse",
        "A/B-Testing",
        "ROI-Berichte"
      ]
    },
    {
      icon: Target,
      title: "Campaign Management",
      badge: "Pro",
      description: "Verwalte alle deine Marketing-Kampagnen an einem Ort",
      benefits: [
        "Multi-Channel-Planung",
        "Content-Kalender",
        "Team-Kollaboration",
        "Automatische Veröffentlichung"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-wolli-mint to-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-extrabold text-wolli-text mb-6" data-testid="text-features-title">
              Alle Features im Überblick
            </h1>
            <p className="text-xl text-wolli-subtle leading-relaxed">
              Entdecke die vollständige Suite an KI-Marketing-Tools, die dein Business transformieren werden
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate transition-shadow" data-testid={`card-feature-${index}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-wolli-lavender p-3 rounded-xl">
                      <feature.icon className="w-8 h-8 text-wolli-dark" />
                    </div>
                    <Badge className="bg-wolli-green text-white">{feature.badge}</Badge>
                  </div>
                  <CardTitle className="text-2xl mb-2">{feature.title}</CardTitle>
                  <p className="text-wolli-subtle">{feature.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-wolli-green mt-1">✓</span>
                        <span className="text-sm text-wolli-subtle">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
