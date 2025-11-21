import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Camera, Send, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  role: "user" | "assistant";
  content: string;
  image?: string;
}

interface AIChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddMeal: (meal: { name: string; calories: number; time: Date }) => void;
  onAddWorkout: (workout: { name: string; caloriesBurned: number; duration: number; time: Date }) => void;
}

export const AIChatbot = ({ open, onOpenChange, onAddMeal, onAddWorkout }: AIChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I can analyze your food and workout pictures to estimate calories. Just upload an image and I'll help you track it!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setPreviewImage(base64);
    };
    reader.readAsDataURL(file);
    
    // Reset file input so same file can be uploaded again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePaste = (e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        e.preventDefault();
        const file = items[i].getAsFile();
        if (!file) continue;

        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          setPreviewImage(base64);
          toast.success("Image pasted! Ready to analyze.");
        };
        reader.readAsDataURL(file);
        break;
      }
    }
  };

  useEffect(() => {
    if (open) {
      document.addEventListener("paste", handlePaste);
    }
    return () => {
      document.removeEventListener("paste", handlePaste);
    };
  }, [open]);

  const handleSend = async () => {
    if (!previewImage && !input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input || "Analyze this image",
      image: previewImage || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    
    // Clear preview image immediately after sending
    const imageToAnalyze = previewImage;
    setPreviewImage(null);
    
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-image", {
        body: {
          image: imageToAnalyze,
          prompt: input || "Analyze this image and identify if it's food or workout.",
        },
      });

      if (error) throw error;

      // Create natural language response from the result
      let naturalResponse = "";
      
      if (data.result && typeof data.result === "object") {
        const { type, name, calories, duration } = data.result;

        if (type === "meal" && name && calories) {
          naturalResponse = `I can see this is a delicious meal! This looks like **${name}**, which contains approximately **${calories} calories**. I've added it to your meal tracker. Enjoy! 🍽️`;
          
          onAddMeal({
            name,
            calories: parseInt(calories),
            time: new Date(),
          });
          toast.success(`Added ${name} (${calories} cal) to your meals!`);
        } else if (type === "workout" && name && calories && duration) {
          naturalResponse = `Great workout! This appears to be **${name}**, which burns around **${calories} calories** in about **${duration} minutes**. I've logged it to your workout tracker. Keep it up! 💪`;
          
          onAddWorkout({
            name,
            caloriesBurned: parseInt(calories),
            duration: parseInt(duration),
            time: new Date(),
          });
          toast.success(`Logged ${name} (${calories} cal burned, ${duration} min)!`);
        } else {
          naturalResponse = data.raw || "I analyzed the image, but I'm not quite sure what it is. Could you tell me more about it?";
        }
      } else {
        naturalResponse = data.raw || "I analyzed the image! What would you like to know about it?";
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: naturalResponse,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error analyzing image:", error);
      toast.error("Failed to analyze image. Please try again.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't analyze that image. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle>AI Food & Workout Assistant</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Upload or paste an image to analyze
          </p>
        </DialogHeader>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 p-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <Card
                className={`max-w-[80%] p-4 ${
                  message.role === "user"
                    ? "bg-gradient-primary text-primary-foreground"
                    : "bg-card"
                }`}
              >
                {message.image && (
                  <img
                    src={message.image}
                    alt="Uploaded"
                    className="rounded-lg mb-2 max-h-48 object-cover"
                  />
                )}
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </Card>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <Card className="p-4 bg-card">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
              </Card>
            </div>
          )}
        </div>

        {/* Image Preview */}
        {previewImage && (
          <div className="relative mx-4">
            <img
              src={previewImage}
              alt="Preview"
              className="rounded-lg max-h-32 object-cover"
            />
            <Button
              size="icon"
              variant="destructive"
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
              onClick={() => setPreviewImage(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2 p-4 border-t">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <Button
            size="icon"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
          >
            <Camera className="h-5 w-5" />
          </Button>
          <Input
            placeholder="Ask about the image or upload one..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSend()}
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || (!previewImage && !input.trim())}
            className="bg-gradient-primary hover:opacity-90"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
