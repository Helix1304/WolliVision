import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Home, 
  Settings, 
  LogOut, 
  Sparkles, 
  FileText, 
  Mail, 
  Palette, 
  MessageSquare,
  Target,
  TrendingUp,
  Send
} from "lucide-react";
import { SocialMediaHero } from "@/components/tools/SocialMediaHero";
import { BlogGenerator } from "@/components/tools/BlogGenerator";
import { EmailGenerator } from "@/components/tools/EmailGenerator";
import { BrandManager } from "@/components/tools/BrandManager";
import { SiliconSampling } from "@/components/tools/SiliconSampling";

type ToolType = "social-media" | "blog" | "email" | "brands" | "sampling" | null;
type CategoryType = "kampagnen" | "performance" | "email" | "content" | "social" | "whatsapp";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const [selectedTool, setSelectedTool] = useState<ToolType>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("social");

  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [user, isLoading, toast]);

  if (isLoading || !user) {
    return null;
  }

  const tools = [
    {
      id: "social-media",
      icon: Sparkles,
      title: "Social Media Hero",
      description: "Erstelle Posts für alle Plattformen",
      category: "social"
    },
    {
      id: "blog",
      icon: FileText,
      title: "Blog Artikel Generator",
      description: "SEO-optimierte Blog-Artikel",
      category: "content"
    },
    {
      id: "email",
      icon: Mail,
      title: "HTML E-Mail Generator",
      description: "Professionelle E-Mail Templates",
      category: "email"
    },
    {
      id: "brands",
      icon: Palette,
      title: "Marken & Produkte",
      description: "Markenidentität definieren",
      category: "kampagnen"
    },
    {
      id: "sampling",
      icon: MessageSquare,
      title: "Silicon Sampling",
      description: "Ideen testen und optimieren",
      category: "performance"
    }
  ];

  const filteredTools = tools.filter(tool => tool.category === selectedCategory);

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Left Sidebar - Icon Navigation */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-6 gap-4">
        <div className="p-2 bg-wolli-green text-white rounded-lg">
          <Home className="w-6 h-6" data-testid="icon-home" />
        </div>
        <div className="p-2 hover-elevate rounded-lg cursor-pointer">
          <Target className="w-6 h-6 text-wolli-subtle" data-testid="icon-campaigns" />
        </div>
        <div className="p-2 hover-elevate rounded-lg cursor-pointer">
          <Settings className="w-6 h-6 text-wolli-subtle" data-testid="icon-settings" />
        </div>
        <div className="mt-auto p-2 hover-elevate rounded-lg cursor-pointer" onClick={() => window.location.href = "/api/logout"}>
          <LogOut className="w-6 h-6 text-wolli-subtle" data-testid="button-logout" />
        </div>
      </div>

      {/* Middle Column - Tool Selection */}
      <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-extrabold text-wolli-dark mb-1">wolli.ai</h2>
          <p className="text-sm text-wolli-subtle">KI-Marketing Platform</p>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-4 border-b border-gray-200 overflow-x-auto">
          <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as CategoryType)}>
            <TabsList className="inline-flex gap-2">
              <TabsTrigger value="kampagnen" className="text-xs" data-testid="tab-kampagnen">Kampagnen</TabsTrigger>
              <TabsTrigger value="performance" className="text-xs" data-testid="tab-performance">Performance</TabsTrigger>
              <TabsTrigger value="email" className="text-xs" data-testid="tab-email">E-Mail</TabsTrigger>
              <TabsTrigger value="content" className="text-xs" data-testid="tab-content">Content</TabsTrigger>
              <TabsTrigger value="social" className="text-xs" data-testid="tab-social">Social Media</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tool Cards */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredTools.map((tool) => (
            <Card 
              key={tool.id}
              className={`hover-elevate cursor-pointer transition-all ${selectedTool === tool.id ? "border-wolli-green border-2" : ""}`}
              onClick={() => setSelectedTool(tool.id as ToolType)}
              data-testid={`card-tool-${tool.id}`}
            >
              <CardContent className="p-4 flex items-start gap-3">
                <div className="bg-wolli-lavender p-2 rounded-lg">
                  <tool.icon className="w-5 h-5 text-wolli-dark" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-wolli-text mb-1 truncate">{tool.title}</h3>
                  <p className="text-xs text-wolli-subtle line-clamp-2">{tool.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Right Column - Workspace */}
      <div className="flex-1 bg-white overflow-y-auto">
        {!selectedTool && (
          <div className="h-full flex items-center justify-center p-12">
            <div className="text-center max-w-md">
              <Sparkles className="w-24 h-24 text-wolli-green mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-wolli-text mb-4">Willkommen bei wolli.ai!</h2>
              <p className="text-wolli-subtle mb-6">
                Wähle ein Tool aus der linken Spalte, um mit der Content-Generierung zu beginnen.
              </p>
              <div className="text-sm text-wolli-subtle">
                <p className="font-medium mb-2">Angemeldet als:</p>
                <p>{user.email || "Benutzer"}</p>
              </div>
            </div>
          </div>
        )}
        
        {selectedTool === "social-media" && <SocialMediaHero userId={user.id} />}
        {selectedTool === "blog" && <BlogGenerator userId={user.id} />}
        {selectedTool === "email" && <EmailGenerator userId={user.id} />}
        {selectedTool === "brands" && <BrandManager userId={user.id} />}
        {selectedTool === "sampling" && <SiliconSampling userId={user.id} />}
      </div>
    </div>
  );
}
