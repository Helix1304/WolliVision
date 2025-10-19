import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Loader2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BlogGeneratorProps {
  userId: string;
}

export function BlogGenerator({ userId }: BlogGeneratorProps) {
  const [keyword, setKeyword] = useState("");
  const [length, setLength] = useState([50]);
  const [seoKeywords, setSeoKeywords] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState("");
  const [generatedArticle, setGeneratedArticle] = useState<string | null>(null);
  const { toast } = useToast();

  const addKeyword = () => {
    if (keywordInput && !seoKeywords.includes(keywordInput)) {
      setSeoKeywords([...seoKeywords, keywordInput]);
      setKeywordInput("");
    }
  };

  const removeKeyword = (keyword: string) => {
    setSeoKeywords(seoKeywords.filter(k => k !== keyword));
  };

  const generateMutation = useMutation({
    mutationFn: async (input: { keyword: string; length: number; seoKeywords: string[] }) => {
      return await apiRequest("POST", "/api/generate", {
        toolType: "blog",
        input
      });
    },
    onSuccess: (data) => {
      setGeneratedArticle(data.output);
      toast({
        title: "Erfolg!",
        description: "Blog-Artikel wurde generiert und gespeichert",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Artikel konnte nicht generiert werden",
        variant: "destructive",
      });
    }
  });

  const handleGenerate = () => {
    generateMutation.mutate({ keyword, length: length[0], seoKeywords });
  };

  const lengthLabel = length[0] < 40 ? "Kurz (~300 Wörter)" : length[0] < 70 ? "Mittel (~600 Wörter)" : "Lang (~1000 Wörter)";

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-wolli-text mb-2">Blog Artikel Generator</h1>
        <p className="text-wolli-subtle mb-8">Erstelle SEO-optimierte Blog-Artikel mit strukturiertem Inhalt</p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Artikel-Einstellungen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="keyword">Haupt-Keyword / Thema</Label>
                  <Input
                    id="keyword"
                    placeholder="z.B. KI-Marketing"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="focus:ring-2 focus:ring-yellow-400"
                    data-testid="input-keyword"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Artikel-Länge: {lengthLabel}</Label>
                  <Slider
                    value={length}
                    onValueChange={setLength}
                    max={100}
                    step={1}
                    className="my-4"
                    data-testid="slider-length"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seo-keywords">SEO-Keywords</Label>
                  <div className="flex gap-2">
                    <Input
                      id="seo-keywords"
                      placeholder="Keyword hinzufügen..."
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addKeyword())}
                      data-testid="input-seo-keyword"
                    />
                    <Button type="button" variant="outline" onClick={addKeyword} data-testid="button-add-keyword">
                      Hinzufügen
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {seoKeywords.map((kw) => (
                      <Badge key={kw} className="bg-wolli-lavender text-wolli-dark" data-testid={`badge-keyword-${kw}`}>
                        {kw}
                        <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => removeKeyword(kw)} />
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  className="w-full bg-wolli-green text-white hover-elevate active-elevate-2"
                  onClick={handleGenerate}
                  disabled={generateMutation.isPending || !keyword}
                  data-testid="button-generate"
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generiere Artikel...
                    </>
                  ) : (
                    "Artikel generieren"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div>
            {generatedArticle && (
              <Card>
                <CardHeader>
                  <CardTitle>Generierter Artikel</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none bg-gray-50 p-4 rounded-lg max-h-[600px] overflow-y-auto whitespace-pre-wrap" data-testid="text-generated-article">
                    {generatedArticle}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" className="flex-1" data-testid="button-edit">
                      Bearbeiten
                    </Button>
                    <Button className="flex-1 bg-wolli-green text-white" data-testid="button-export">
                      Exportieren
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
