import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SocialMediaHeroProps {
  userId: string;
}

export function SocialMediaHero({ userId }: SocialMediaHeroProps) {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [tone, setTone] = useState("professional");
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (input: { topic: string; platform: string; tone: string }) => {
      return await apiRequest("POST", "/api/generate", {
        toolType: "social-media",
        input
      });
    },
    onSuccess: (data) => {
      setGeneratedContent(data.output);
      toast({
        title: "Erfolg!",
        description: "Social Media Post wurde generiert und gespeichert",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Content konnte nicht generiert werden",
        variant: "destructive",
      });
    }
  });

  const handleGenerate = () => {
    generateMutation.mutate({ topic, platform, tone });
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-wolli-text mb-2">Social Media Hero</h1>
        <p className="text-wolli-subtle mb-8">Erstelle ansprechende Social Media Posts für alle Plattformen</p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Content-Einstellungen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="topic">Thema / Produktbeschreibung</Label>
                  <Textarea
                    id="topic"
                    placeholder="Beschreibe dein Produkt oder Thema..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    rows={4}
                    className="focus:ring-2 focus:ring-yellow-400"
                    data-testid="input-topic"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="platform">Zielplattform</Label>
                  <Select value={platform} onValueChange={setPlatform}>
                    <SelectTrigger id="platform" data-testid="select-platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tone">Tonfall</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger id="tone" data-testid="select-tone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professionell</SelectItem>
                      <SelectItem value="locker">Locker</SelectItem>
                      <SelectItem value="enthusiastisch">Enthusiastisch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  className="w-full bg-wolli-green text-white hover-elevate active-elevate-2"
                  onClick={handleGenerate}
                  disabled={generateMutation.isPending || !topic}
                  data-testid="button-generate"
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generiere Content...
                    </>
                  ) : (
                    "Content generieren"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div>
            {generatedContent && (
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Generierter Post</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg mb-4 whitespace-pre-wrap text-sm" data-testid="text-generated-content">
                      {generatedContent}
                    </div>
                    
                    <div className="bg-wolli-lavender p-8 rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <ImageIcon className="w-16 h-16 text-wolli-dark mx-auto mb-2" />
                        <p className="text-sm text-wolli-subtle">Bild-Platzhalter</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" data-testid="button-customize">
                        Anpassen
                      </Button>
                      <Button className="flex-1 bg-wolli-green text-white" data-testid="button-publish">
                        Veröffentlichen
                      </Button>
                    </div>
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
