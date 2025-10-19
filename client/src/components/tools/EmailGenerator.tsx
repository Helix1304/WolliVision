import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmailGeneratorProps {
  userId: string;
}

export function EmailGenerator({ userId }: EmailGeneratorProps) {
  const [emailType, setEmailType] = useState("newsletter");
  const [productUrl, setProductUrl] = useState("");
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (input: { emailType: string; productUrl: string }) => {
      return await apiRequest("POST", "/api/generate", {
        toolType: "email",
        input
      });
    },
    onSuccess: (data) => {
      setGeneratedCode(data.output);
      toast({
        title: "Erfolg!",
        description: "E-Mail-Code wurde generiert und gespeichert",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "E-Mail konnte nicht generiert werden",
        variant: "destructive",
      });
    }
  });

  const handleGenerate = () => {
    generateMutation.mutate({ emailType, productUrl });
  };

  const copyToClipboard = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      toast({
        title: "Kopiert!",
        description: "HTML-Code wurde in die Zwischenablage kopiert",
      });
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-wolli-text mb-2">HTML E-Mail Generator</h1>
        <p className="text-wolli-subtle mb-8">Erstelle professionelle E-Mail-Templates für deine Kampagnen</p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>E-Mail-Einstellungen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email-type">E-Mail-Typ</Label>
                  <Select value={emailType} onValueChange={setEmailType}>
                    <SelectTrigger id="email-type" data-testid="select-email-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newsletter">Newsletter</SelectItem>
                      <SelectItem value="produkt-launch">Produkt-Launch</SelectItem>
                      <SelectItem value="reaktivierung">Reaktivierung</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="product-url">Produkt-URL (optional)</Label>
                  <Input
                    id="product-url"
                    placeholder="https://example.com/produkt"
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    className="focus:ring-2 focus:ring-yellow-400"
                    data-testid="input-product-url"
                  />
                </div>

                <Button
                  className="w-full bg-wolli-green text-white hover-elevate active-elevate-2"
                  onClick={handleGenerate}
                  disabled={generateMutation.isPending}
                  data-testid="button-generate"
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generiere E-Mail-Code...
                    </>
                  ) : (
                    "E-Mail-Code generieren"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div>
            {generatedCode && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Generierter HTML-Code</CardTitle>
                    <Button variant="outline" size="sm" onClick={copyToClipboard} data-testid="button-copy">
                      <Copy className="w-4 h-4 mr-2" />
                      Kopieren
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg max-h-[500px] overflow-y-auto font-mono text-xs" data-testid="text-generated-code">
                    <pre>{generatedCode}</pre>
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
