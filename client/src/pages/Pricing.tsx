import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "49",
      period: "Monat",
      description: "Perfekt für Einzelunternehmer und kleine Teams",
      badge: null,
      features: [
        "5 Marken/Produkte",
        "100 Content-Generierungen/Monat",
        "Social Media Hero",
        "Blog Artikel Generator",
        "E-Mail Support",
        "Basis Analytics"
      ]
    },
    {
      name: "Professional",
      price: "149",
      period: "Monat",
      description: "Ideal für wachsende Unternehmen",
      badge: "Beliebt",
      features: [
        "20 Marken/Produkte",
        "500 Content-Generierungen/Monat",
        "Alle KI-Tools inklusive",
        "Silicon Sampling",
        "Prioritäts-Support",
        "Erweiterte Analytics",
        "Team-Kollaboration (5 Nutzer)",
        "API-Zugang"
      ]
    },
    {
      name: "Enterprise",
      price: "499",
      period: "Monat",
      description: "Für große Teams und Agenturen",
      badge: "Premium",
      features: [
        "Unbegrenzte Marken/Produkte",
        "Unbegrenzte Generierungen",
        "Alle Features inklusive",
        "Dedizierter Account Manager",
        "24/7 Premium Support",
        "Custom Integrationen",
        "Unbegrenzte Team-Mitglieder",
        "White-Label Option",
        "SLA Garantie"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-wolli-lavender to-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-extrabold text-wolli-text mb-6" data-testid="text-pricing-title">
              Transparente Preise
            </h1>
            <p className="text-xl text-wolli-subtle leading-relaxed">
              Wähle den Plan, der am besten zu deinem Business passt. Jederzeit kündbar.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`hover-elevate transition-all ${plan.badge === "Beliebt" ? "border-wolli-green border-2 shadow-lg" : ""}`}
                data-testid={`card-plan-${index}`}
              >
                <CardHeader>
                  {plan.badge && (
                    <Badge className="bg-wolli-green text-white w-fit mb-4">{plan.badge}</Badge>
                  )}
                  <CardTitle className="text-3xl mb-2">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-extrabold text-wolli-dark">€{plan.price}</span>
                    <span className="text-wolli-subtle">/ {plan.period}</span>
                  </div>
                  <p className="text-wolli-subtle">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-wolli-green mt-0.5 flex-shrink-0" />
                        <span className="text-wolli-subtle">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.badge === "Beliebt" ? "bg-wolli-green" : "bg-wolli-dark"} text-white hover-elevate active-elevate-2`}
                    onClick={() => window.location.href = "/api/login"}
                    data-testid={`button-select-plan-${index}`}
                  >
                    Plan auswählen
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="mt-20 max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-wolli-text text-center mb-12">Häufige Fragen</h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-wolli-text mb-2">Kann ich jederzeit kündigen?</h3>
                  <p className="text-wolli-subtle">Ja, alle Pläne sind monatlich kündbar ohne versteckte Kosten oder Bindungsfristen.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-wolli-text mb-2">Gibt es eine kostenlose Testphase?</h3>
                  <p className="text-wolli-subtle">Ja, du kannst wolli.ai 14 Tage kostenlos testen, ohne Kreditkarte anzugeben.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-wolli-text mb-2">Kann ich meinen Plan upgraden?</h3>
                  <p className="text-wolli-subtle">Selbstverständlich! Du kannst jederzeit zu einem höheren Plan wechseln und profitierst sofort von den erweiterten Features.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
