import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dumbbell } from "lucide-react";
import { toast } from "sonner";

interface AddWorkoutDialogProps {
  onAddWorkout: (workout: { name: string; caloriesBurned: number; duration: number; time: Date }) => void;
}

export const AddWorkoutDialog = ({ onAddWorkout }: AddWorkoutDialogProps) => {
  const [open, setOpen] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const [caloriesBurned, setCaloriesBurned] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workoutName || !caloriesBurned || !duration) {
      toast.error("Please fill in all fields");
      return;
    }

    onAddWorkout({
      name: workoutName,
      caloriesBurned: parseInt(caloriesBurned),
      duration: parseInt(duration),
      time: new Date(),
    });

    toast.success("Workout logged successfully!");
    setWorkoutName("");
    setCaloriesBurned("");
    setDuration("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full md:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all">
          <Dumbbell className="w-4 h-4 mr-2" />
          Add Workout
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log a Workout</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="workout-name">Workout Name</Label>
            <Input
              id="workout-name"
              placeholder="e.g., Running"
              value={workoutName}
              onChange={(e) => setWorkoutName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="calories-burned">Calories Burned</Label>
            <Input
              id="calories-burned"
              type="number"
              placeholder="e.g., 300"
              value={caloriesBurned}
              onChange={(e) => setCaloriesBurned(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              placeholder="e.g., 30"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
            Log Workout
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
