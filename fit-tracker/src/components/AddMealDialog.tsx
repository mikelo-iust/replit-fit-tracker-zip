import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface AddMealDialogProps {
  onAddMeal: (meal: { name: string; calories: number; time: Date }) => void;
}

export const AddMealDialog = ({ onAddMeal }: AddMealDialogProps) => {
  const [open, setOpen] = useState(false);
  const [mealName, setMealName] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName || !calories) {
      toast.error("Please fill in all fields");
      return;
    }

    onAddMeal({
      name: mealName,
      calories: parseInt(calories),
      time: new Date(),
    });

    toast.success("Meal added successfully!");
    setMealName("");
    setCalories("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full md:w-auto bg-gradient-primary hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4 mr-2" />
          Add Meal
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log a Meal</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="meal-name">Meal Name</Label>
            <Input
              id="meal-name"
              placeholder="e.g., Chicken Salad"
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="calories">Calories</Label>
            <Input
              id="calories"
              type="number"
              placeholder="e.g., 450"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
            Add Meal
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
