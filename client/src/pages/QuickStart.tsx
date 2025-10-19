import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Sparkles, Target, Mail, FileText, MessageSquare } from "lucide-react";

export default function QuickStart() {
  const steps = [
    {
      icon: Target,
      title: "Marken & Produkte anlegen",
      description: "Definiere deine Markenidentität mit Logo, Farben und Produktinformationen für konsistenten Content."
    },
    {
      icon: Sparkles,
      title: "Social Media Hero",
      description: "Erstelle ansprechende Social Media Posts für Instagram, Facebook und LinkedIn in Sekunden."
    },
    {
      icon: FileText,
      title: "Blog Artikel Generator",
      description: "Generiere SEO-optimierte Blog-Artikel mit strukturiertem Inhalt und relevanten Keywords."
    },
    {
      icon: Mail,
      title: "HTML E-Mail Generator",
      description: "Erstelle professionelle E-Mail-Templates für Newsletter, Produktlaunches und mehr."
    },
    {
      icon: MessageSquare,
      title: "Silicon Sampling",
      description: "Teste deine Marketing-Ideen bevor du sie veröffentlichst mit KI-gestütztem Feedback."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section with Lavender Background */}
      <section className="bg-wolli-lavender py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-extrabold text-wolli-text mb-6" data-testid="text-quick-start-title">
              Quick-Start Guide
            </h1>
            <p className="text-xl text-wolli-subtle leading-relaxed">
              Starte in wenigen Minuten mit wolli.ai und entdecke die wichtigsten Funktionen deiner KI-Marketing-Plattform
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {steps.map((step, index) => (
              <Card key={index} className="hover-elevate transition-shadow" data-testid={`card-step-${index}`}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-wolli-lavender p-4 rounded-xl">
                    <step.icon className="w-8 h-8 text-wolli-dark" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-wolli-green text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </span>
                      <CardTitle className="text-2xl">{step.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pl-24">
                  <p className="text-wolli-subtle leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-wolli-mint max-w-2xl mx-auto">
              <CardContent className="p-8">
                <CheckCircle className="w-16 h-16 text-wolli-green mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-wolli-text mb-3">Bereit loszulegen?</h3>
                <p className="text-wolli-subtle mb-6">
                  Melde dich an und starte mit der Erstellung deines ersten KI-generierten Contents
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
