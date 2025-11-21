import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { User, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
interface WeightTrackerProps {
  currentWeight: number;
  targetWeight: number;
  height: number;
  age: number;
  gender: "male" | "female";
  activityLevel: number;
  deficitPercentage: number;
  onUpdateWeight: (weight: number) => void;
  onUpdateTargetWeight: (weight: number) => void;
  onUpdateHeight: (height: number) => void;
  onUpdateAge: (age: number) => void;
  onUpdateGender: (gender: "male" | "female") => void;
  onUpdateActivityLevel: (level: number) => void;
  onUpdateDeficitPercentage: (percentage: number) => void;
}
export const WeightTracker = ({
  currentWeight,
  targetWeight,
  height,
  age,
  gender,
  activityLevel,
  deficitPercentage,
  onUpdateWeight,
  onUpdateTargetWeight,
  onUpdateHeight,
  onUpdateAge,
  onUpdateGender,
  onUpdateActivityLevel,
  onUpdateDeficitPercentage
}: WeightTrackerProps) => {
  const [weight, setWeight] = useState(currentWeight.toString());
  const [target, setTarget] = useState(targetWeight.toString());
  const [heightValue, setHeightValue] = useState(height.toString());
  const [ageValue, setAgeValue] = useState(age.toString());
  const [editMode, setEditMode] = useState<"weight" | "target" | "height" | "age" | "gender" | "activity" | "deficit" | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Auto-update deficit based on activity level
  useEffect(() => {
    let suggestedDeficit = 0.20; // default 20%
    if (activityLevel === 1.2) suggestedDeficit = 0.15; // sedentary
    else if (activityLevel === 1.9) suggestedDeficit = 0.15; // very active

    if (suggestedDeficit !== deficitPercentage) {
      onUpdateDeficitPercentage(suggestedDeficit);
    }
  }, [activityLevel]);
  const difference = currentWeight - targetWeight;
  const isOverTarget = difference > 0;
  const currentBMI = height > 0 ? (currentWeight / Math.pow(height / 100, 2)).toFixed(1) : "0.0";
  const targetBMI = height > 0 ? (targetWeight / Math.pow(height / 100, 2)).toFixed(1) : "0.0";
  const activityLevels = [{
    value: 1.2,
    label: "Sedentary (little/no exercise)"
  }, {
    value: 1.375,
    label: "Light (1-3 days/week)"
  }, {
    value: 1.55,
    label: "Moderate (3-5 days/week)"
  }, {
    value: 1.725,
    label: "Active (6-7 days/week)"
  }, {
    value: 1.9,
    label: "Very Active (physical job)"
  }];
  const deficitOptions = [{
    value: 0.15,
    label: "15% (slow, ~0.25-0.4kg/week)"
  }, {
    value: 0.20,
    label: "20% (moderate, ~0.5kg/week)"
  }, {
    value: 0.25,
    label: "25% (faster)"
  }];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editMode === "weight") {
      const newWeight = parseFloat(weight);
      if (isNaN(newWeight) || newWeight <= 0) {
        toast.error("Please enter a valid weight");
        return;
      }
      onUpdateWeight(newWeight);
      toast.success("Weight updated!");
    } else if (editMode === "target") {
      const newTarget = parseFloat(target);
      if (isNaN(newTarget) || newTarget <= 0) {
        toast.error("Please enter a valid target weight");
        return;
      }
      onUpdateTargetWeight(newTarget);
      toast.success("Target weight updated!");
    } else if (editMode === "height") {
      const newHeight = parseFloat(heightValue);
      if (isNaN(newHeight) || newHeight <= 0) {
        toast.error("Please enter a valid height");
        return;
      }
      onUpdateHeight(newHeight);
      toast.success("Height updated!");
    } else if (editMode === "age") {
      const newAge = parseFloat(ageValue);
      if (isNaN(newAge) || newAge <= 0) {
        toast.error("Please enter a valid age");
        return;
      }
      onUpdateAge(newAge);
      toast.success("Age updated!");
    }
    setEditMode(null);
  };
  return <Card className="overflow-hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-white/30 dark:border-white/10 shadow-xl shadow-purple-500/5" data-testid="card-profile">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg shadow-purple-500/30">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">My Profile</h2>
              <p className="text-xs text-muted-foreground">Manage your information</p>
            </div>
          </div>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-toggle-profile">
              <ChevronDown className="w-5 h-5 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
        </div>
        
        <CollapsibleContent className="mt-4">

      <div className="grid gap-3 px-5 pb-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("weight")} data-testid="button-edit-weight">
            <p className="text-xs text-muted-foreground mb-1">Current Weight</p>
            <p className="text-lg font-bold text-foreground">{currentWeight} <span className="text-sm font-medium text-muted-foreground">kg</span></p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("target")} data-testid="button-edit-target">
            <p className="text-xs text-muted-foreground mb-1">Target Weight</p>
            <p className="text-lg font-bold text-foreground">{targetWeight} <span className="text-sm font-medium text-muted-foreground">kg</span></p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("height")} data-testid="button-edit-height">
            <p className="text-xs text-muted-foreground mb-1">Height</p>
            <p className="text-lg font-bold text-foreground">{height} <span className="text-sm font-medium text-muted-foreground">cm</span></p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("age")} data-testid="button-edit-age">
            <p className="text-xs text-muted-foreground mb-1">Age</p>
            <p className="text-lg font-bold text-foreground">{age}</p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60">
            <p className="text-xs text-muted-foreground mb-1">Current BMI</p>
            <p className="text-lg font-bold text-foreground">{currentBMI}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60">
            <p className="text-xs text-muted-foreground mb-1">Target BMI</p>
            <p className="text-lg font-bold text-foreground">{targetBMI}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("gender")} data-testid="button-edit-gender">
            <p className="text-xs text-muted-foreground mb-1">Gender</p>
            <p className="text-sm font-bold text-foreground capitalize">{gender}</p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("activity")} data-testid="button-edit-activity">
            <p className="text-xs text-muted-foreground mb-1">Activity Level</p>
            <p className="text-sm font-bold text-foreground">{activityLevels.find(a => a.value === activityLevel)?.label.split(' ')[0]}</p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/60 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-colors" onClick={() => setEditMode("deficit")} data-testid="button-edit-deficit">
            <p className="text-xs text-muted-foreground mb-1">Deficit</p>
            <p className="text-sm font-bold text-foreground">{(deficitPercentage * 100).toFixed(0)}%</p>
            <p className="text-xs text-muted-foreground/60 mt-0.5">Click to edit</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/90 to-orange-600/90 dark:from-amber-600/90 dark:to-orange-700/90 shadow-lg shadow-orange-500/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/90">
              {isOverTarget ? "To lose" : "Gained"}
            </span>
            <span className="text-lg font-bold text-white">
              {Math.abs(difference).toFixed(1)} <span className="text-sm font-medium">kg</span>
            </span>
          </div>
        </div>

        {editMode && editMode !== "gender" && editMode !== "activity" && editMode !== "deficit" && <form onSubmit={handleSubmit} className="space-y-3">
            <Label htmlFor="edit-value">
              {editMode === "weight" ? "Update Weight (kg)" : editMode === "target" ? "Update Target Weight (kg)" : editMode === "height" ? "Update Height (cm)" : "Update Age"}
            </Label>
            <div className="flex gap-2">
              <Input id="edit-value" type="number" step="0.1" value={editMode === "weight" ? weight : editMode === "target" ? target : editMode === "height" ? heightValue : ageValue} onChange={e => {
                if (editMode === "weight") setWeight(e.target.value);else if (editMode === "target") setTarget(e.target.value);else if (editMode === "height") setHeightValue(e.target.value);else if (editMode === "age") setAgeValue(e.target.value);
              }} placeholder={`Enter ${editMode}`} autoFocus />
              <Button type="submit" className="bg-gradient-success hover:opacity-90">
                Update
              </Button>
              <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
                Cancel
              </Button>
            </div>
          </form>}

        {editMode === "gender" && <div className="space-y-3">
            <Label>Select Gender</Label>
            <div className="flex gap-2">
              <Button onClick={() => {
                onUpdateGender("male");
                setEditMode(null);
                toast.success("Gender updated!");
              }} className="flex-1">
                Male
              </Button>
              <Button onClick={() => {
                onUpdateGender("female");
                setEditMode(null);
                toast.success("Gender updated!");
              }} className="flex-1">
                Female
              </Button>
              <Button variant="outline" onClick={() => setEditMode(null)}>
                Cancel
              </Button>
            </div>
          </div>}

        {editMode === "activity" && <div className="space-y-3">
            <Label>Select Activity Level</Label>
            <div className="flex flex-col gap-2">
              {activityLevels.map(level => <Button key={level.value} onClick={() => {
                onUpdateActivityLevel(level.value);
                setEditMode(null);
                toast.success("Activity level updated!");
              }} variant="outline" className="justify-start">
                  {level.label}
                </Button>)}
              <Button variant="outline" onClick={() => setEditMode(null)}>
                Cancel
              </Button>
            </div>
          </div>}

        {editMode === "deficit" && <div className="space-y-3">
            <Label>Select Calorie Deficit</Label>
            <div className="flex flex-col gap-2">
              {deficitOptions.map(option => <Button key={option.value} onClick={() => {
                onUpdateDeficitPercentage(option.value);
                setEditMode(null);
                toast.success("Deficit updated!");
              }} variant="outline" className="justify-start">
                  {option.label}
                </Button>)}
              <Button variant="outline" onClick={() => setEditMode(null)}>
                Cancel
              </Button>
            </div>
          </div>}
      </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>;
};