import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, TrendingUp, Users, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SiliconSamplingProps {
  userId: string;
}

export function SiliconSampling({ userId }: SiliconSamplingProps) {
  const [idea, setIdea] = useState("");
  const [feedback, setFeedback] = useState<{
    potential: string;
    audience: string;
    recommendation: string;
  } | null>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async (input: { idea: string }) => {
      return await apiRequest("POST", "/api/generate", {
        toolType: "sampling",
        input
      });
    },
    onSuccess: (data) => {
      const parsedFeedback = JSON.parse(data.output);
      setFeedback(parsedFeedback);
      toast({
        title: "Analyse abgeschlossen!",
        description: "Feedback wurde generiert und gespeichert",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Analyse konnte nicht durchgeführt werden",
        variant: "destructive",
      });
    }
  });

  const handleAnalyze = () => {
    analyzeMutation.mutate({ idea });
  };

  const getPotentialColor = (potential: string) => {
    if (potential === "Sehr hoch") return "bg-green-500";
    if (potential === "Hoch") return "bg-wolli-green";
    if (potential === "Mittel") return "bg-yellow-500";
    return "bg-orange-500";
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-wolli-text mb-2">Silicon Sampling</h1>
        <p className="text-wolli-subtle mb-8">Teste deine Marketing-Ideen mit KI-gestütztem Feedback</p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Idee zum Testen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="idea">Beschreibe deine Marketing-Idee</Label>
                  <Textarea
                    id="idea"
                    placeholder="z.B. Neue Ad-Headline: 'Verdopple deinen Umsatz in 7 Tagen' mit Fokus auf KMU im DACH-Raum"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    rows={8}
                    className="focus:ring-2 focus:ring-purple-500"
                    data-testid="input-idea"
                  />
                  <p className="text-xs text-wolli-subtle">
                    Tipp: Je detaillierter deine Beschreibung, desto präziser das Feedback
                  </p>
                </div>

                <Button
                  className="w-full bg-wolli-green text-white hover-elevate active-elevate-2"
                  onClick={handleAnalyze}
                  disabled={analyzeMutation.isPending || !idea}
                  data-testid="button-analyze"
                >
                  {analyzeMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analysiere Idee...
                    </>
                  ) : (
                    "Feedback anfordern"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Section */}
          <div>
            {feedback && (
              <div className="space-y-4">
                <Card className="border-wolli-green border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-wolli-green" />
                      Potenzial-Bewertung
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={`${getPotentialColor(feedback.potential)} text-white text-lg px-4 py-2`}>
                        {feedback.potential}
                      </Badge>
                    </div>
                    <p className="text-sm text-wolli-subtle">
                      Basierend auf historischen Daten und Markttrends
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-6 h-6 text-wolli-dark" />
                      Zielgruppen-Resonanz
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl font-bold text-wolli-dark">{feedback.audience}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-wolli-green h-3 rounded-full transition-all"
                          style={{ width: feedback.audience }}
                        />
                      </div>
                    </div>
                    <p className="text-sm text-wolli-subtle mt-3">
                      Deine Zielgruppe findet die Idee ansprechend
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-wolli-mint">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-6 h-6 text-wolli-dark" />
                      Empfehlung
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-wolli-text font-medium" data-testid="text-recommendation">
                      {feedback.recommendation}
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
