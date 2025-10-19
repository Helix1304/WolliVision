import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBrandSchema, insertGeneratedContentSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - IMPORTANT: Must be set up before routes
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Brand management routes
  app.get('/api/brands', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const brands = await storage.getUserBrands(userId);
      res.json(brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.post('/api/brands', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const brandData = insertBrandSchema.parse({
        ...req.body,
        userId
      });
      const brand = await storage.createBrand(brandData);
      res.json(brand);
    } catch (error) {
      console.error("Error creating brand:", error);
      res.status(400).json({ message: "Failed to create brand" });
    }
  });

  // Content generation routes
  app.post('/api/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { toolType, input } = req.body;

      // Simulate content generation based on tool type
      let output = "";
      
      switch (toolType) {
        case "social-media":
          output = `🎯 ${input.topic || "Neue Innovation"} - Die Zukunft beginnt jetzt!\n\n${
            input.tone === "professional" 
              ? "Wir freuen uns, Ihnen heute eine bahnbrechende Lösung präsentieren zu dürfen." 
              : input.tone === "locker" 
              ? "Hey! Check das mal aus - das wird dir den Tag versüßen! 🚀" 
              : "WOW! Das musst du gesehen haben! 😍"
          }\n\n#${input.platform} #marketing #innovation`;
          break;

        case "blog":
          output = `# ${input.keyword || "Innovation"}: Der ultimative Leitfaden\n\n## Was Sie wissen müssen\n\n${input.keyword || "Diese Innovation"} revolutioniert die Branche.\n\n## Best Practices\n\n- Klare Ziele setzen\n- Team einbeziehen\n- Kontinuierlich optimieren`;
          break;

        case "email":
          output = `<!DOCTYPE html><html><body><h1>${input.emailType === "newsletter" ? "Newsletter" : "Produkt Launch"}</h1><p>Professioneller E-Mail-Content</p></body></html>`;
          break;

        case "sampling":
          const potential = ["Sehr hoch", "Hoch", "Mittel"][Math.floor(Math.random() * 3)];
          output = JSON.stringify({
            potential,
            audience: `${85 + Math.floor(Math.random() * 10)}% Ansprechend`,
            recommendation: "Sofort starten - Großes Marktpotential erkannt!"
          });
          break;

        default:
          output = "Generierter Content";
      }

      // Save to database
      const contentData = insertGeneratedContentSchema.parse({
        userId,
        toolType,
        input,
        output
      });
      const content = await storage.createContent(contentData);
      
      res.json(content);
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(400).json({ message: "Failed to generate content" });
    }
  });

  app.get('/api/content', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const content = await storage.getUserContent(userId);
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
