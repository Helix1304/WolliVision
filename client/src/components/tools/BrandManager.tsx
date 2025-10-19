import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Brand } from "@shared/schema";

interface BrandManagerProps {
  userId: string;
}

export function BrandManager({ userId }: BrandManagerProps) {
  const [brandName, setBrandName] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#000033");
  const { toast } = useToast();

  const { data: savedBrands = [] } = useQuery<Brand[]>({
    queryKey: ["/api/brands"],
  });

  const createBrandMutation = useMutation({
    mutationFn: async (brandData: { name: string; primaryColor: string }) => {
      return await apiRequest("POST", "/api/brands", brandData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
      setBrandName("");
      setPrimaryColor("#000033");
      toast({
        title: "Erfolg!",
        description: "Marke wurde gespeichert",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Marke konnte nicht gespeichert werden",
        variant: "destructive",
      });
    }
  });

  const handleSaveBrand = () => {
    if (brandName) {
      createBrandMutation.mutate({ name: brandName, primaryColor });
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-wolli-text mb-2">Marken & Produkte anlegen</h1>
        <p className="text-wolli-subtle mb-8">Definiere deine Markenidentität für konsistenten Content</p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Neue Marke erstellen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="brand-name">Markenname</Label>
                  <Input
                    id="brand-name"
                    placeholder="z.B. Meine Marke GmbH"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="focus:ring-2 focus:ring-yellow-400"
                    data-testid="input-brand-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logo-upload">Logo hochladen (Platzhalter)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover-elevate cursor-pointer" data-testid="upload-logo">
                    <Palette className="w-12 h-12 text-wolli-subtle mx-auto mb-2" />
                    <p className="text-sm text-wolli-subtle">Klicke um Logo hochzuladen</p>
                    <p className="text-xs text-gray-400 mt-1">(Simuliert)</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="primary-color">Primärfarbe der Marke</Label>
                  <div className="flex gap-3 items-center">
                    <Input
                      id="primary-color"
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-20 h-12 cursor-pointer"
                      data-testid="input-primary-color"
                    />
                    <Input
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="flex-1"
                      placeholder="#000033"
                    />
                  </div>
                </div>

                <Button
                  className="w-full bg-wolli-dark text-white hover-elevate active-elevate-2"
                  onClick={handleSaveBrand}
                  disabled={createBrandMutation.isPending || !brandName}
                  data-testid="button-save-brand"
                >
                  {createBrandMutation.isPending ? "Speichere..." : "Marke speichern"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Saved Brands Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Gespeicherte Marken</CardTitle>
              </CardHeader>
              <CardContent>
                {savedBrands.length === 0 ? (
                  <div className="text-center py-12">
                    <Palette className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-wolli-subtle">Noch keine Marken gespeichert</p>
                    <p className="text-sm text-gray-400 mt-1">Erstelle deine erste Marke links</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {savedBrands.map((brand, index) => (
                      <Card key={brand.id} className="hover-elevate" data-testid={`card-brand-${index}`}>
                        <CardContent className="p-4 flex items-center gap-4">
                          <div
                            className="w-12 h-12 rounded-lg flex-shrink-0"
                            style={{ backgroundColor: brand.primaryColor }}
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-wolli-text">{brand.name}</h3>
                            <p className="text-sm text-wolli-subtle">{brand.primaryColor}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
