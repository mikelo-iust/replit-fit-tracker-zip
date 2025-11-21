import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Apple, Dumbbell, X } from "lucide-react";
import { format } from "date-fns";
interface Meal {
  name: string;
  calories: number;
  time: Date;
}
interface Workout {
  name: string;
  caloriesBurned: number;
  duration: number;
  time: Date;
}
interface ActivityListProps {
  meals: Meal[];
  workouts: Workout[];
  onDeleteMeal: (index: number) => void;
  onDeleteWorkout: (index: number) => void;
}
export const ActivityList = ({
  meals,
  workouts,
  onDeleteMeal,
  onDeleteWorkout
}: ActivityListProps) => {
  const activities = [...meals.map((m, index) => ({
    ...m,
    type: "meal" as const,
    originalIndex: index
  })), ...workouts.map((w, index) => ({
    ...w,
    type: "workout" as const,
    originalIndex: index
  }))].sort((a, b) => b.time.getTime() - a.time.getTime());
  return <Card className="overflow-hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-white/30 dark:border-white/10 shadow-xl shadow-blue-500/5" data-testid="card-activity">
      <div className="p-5">
        <h2 className="text-lg font-bold mb-4 text-foreground">Today's Activity</h2>
        <div className="space-y-2">
          {activities.length === 0 ? <p className="text-center text-muted-foreground py-12 text-sm">No activities logged yet today</p> : activities.map((activity, index) => <div key={index} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/60 dark:bg-slate-800/60 hover:bg-slate-100/80 dark:hover:bg-slate-700/80 transition-all" data-testid={`activity-${index}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${activity.type === "meal" ? "bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30" : "bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/30"}`}>
                    {activity.type === "meal" ? <Apple className="w-4 h-4 text-white" /> : <Dumbbell className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{activity.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(activity.time, "h:mm a")}
                      {activity.type === "workout" && ` • ${activity.duration} min`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-bold text-foreground text-sm">
                      {activity.type === "meal" ? activity.calories : activity.caloriesBurned}
                    </p>
                    <p className="text-xs text-muted-foreground">cal</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => {
              if (activity.type === "meal") {
                onDeleteMeal(activity.originalIndex);
              } else {
                onDeleteWorkout(activity.originalIndex);
              }
            }} className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full h-8 w-8" data-testid={`button-delete-${activity.type}-${index}`}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>)}
        </div>
      </div>
    </Card>;
};