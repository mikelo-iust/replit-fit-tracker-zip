import { Card } from "@/components/ui/card";
import { Apple, Flame, TrendingDown } from "lucide-react";
import { AddMealDialog } from "@/components/AddMealDialog";
import { AddWorkoutDialog } from "@/components/AddWorkoutDialog";

interface DashboardStatsProps {
  caloriesIn: number;
  caloriesOut: number;
  calorieGoal: number;
  currentWeight: number;
  targetWeight: number;
  onAddMeal: (meal: { name: string; calories: number; time: Date }) => void;
  onAddWorkout: (workout: { name: string; caloriesBurned: number; duration: number; time: Date }) => void;
}

export const DashboardStats = ({
  caloriesIn,
  caloriesOut,
  calorieGoal,
  currentWeight,
  targetWeight,
  onAddMeal,
  onAddWorkout,
}: DashboardStatsProps) => {
  const netCalories = caloriesIn - caloriesOut;
  const remaining = calorieGoal - netCalories;
  const progress = Math.min((netCalories / calorieGoal) * 100, 100);
  const weightDiff = currentWeight - targetWeight;

  return (
    <div className="flex flex-col gap-4">
      {/* Remaining */}
      <Card className="overflow-hidden bg-gradient-to-br from-emerald-500/90 to-green-600/90 dark:from-emerald-600/90 dark:to-green-700/90 border-0 shadow-xl shadow-emerald-500/20" data-testid="card-remaining">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              <TrendingDown className="w-5 h-5 text-white" />
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-white/80">Remaining</p>
              <p className="text-4xl font-bold text-white">
                {remaining >= 0 ? remaining : 0}
              </p>
              <p className="text-xs text-white/80">calories</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-white/20 rounded-full h-2 backdrop-blur-sm">
              <div
                className="bg-white h-2 rounded-full transition-all duration-500 shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Calories In with Add Meal */}
      <Card className="overflow-hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-white/30 dark:border-white/10 shadow-xl shadow-cyan-500/5" data-testid="card-consumed">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl shadow-lg shadow-cyan-500/30">
              <Apple className="w-5 h-5 text-white" />
            </div>
            <div className="text-right flex-1 mx-4">
              <p className="text-xs font-medium text-muted-foreground">Consumed</p>
              <p className="text-3xl font-bold text-foreground">{caloriesIn}</p>
              <p className="text-xs text-muted-foreground">calories</p>
            </div>
            <AddMealDialog onAddMeal={onAddMeal} />
          </div>
        </div>
      </Card>

      {/* Calories Out with Add Workout */}
      <Card className="overflow-hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-white/30 dark:border-white/10 shadow-xl shadow-orange-500/5" data-testid="card-burned">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg shadow-orange-500/30">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="text-right flex-1 mx-4">
              <p className="text-xs font-medium text-muted-foreground">Burned</p>
              <p className="text-3xl font-bold text-foreground">{caloriesOut}</p>
              <p className="text-xs text-muted-foreground">calories</p>
            </div>
            <AddWorkoutDialog onAddWorkout={onAddWorkout} />
          </div>
        </div>
      </Card>
    </div>
  );
};
