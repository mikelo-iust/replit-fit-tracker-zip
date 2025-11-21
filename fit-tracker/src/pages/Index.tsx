import { useState } from "react";
import { DashboardStats } from "@/components/DashboardStats";
import { ActivityList } from "@/components/ActivityList";
import { WeightTracker } from "@/components/WeightTracker";
import { AIChatbot } from "@/components/AIChatbot";
import { DateCalendar } from "@/components/DateCalendar";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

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

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dataByDate, setDataByDate] = useState<Record<string, {
    meals: Meal[];
    workouts: Workout[];
    weight: number;
  }>>({
    [format(new Date(), "yyyy-MM-dd")]: {
      meals: [],
      workouts: [],
      weight: 75,
    }
  });
  
  const [targetWeight, setTargetWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [age, setAge] = useState(30);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activityLevel, setActivityLevel] = useState(1.375);
  const [deficitPercentage, setDeficitPercentage] = useState(0.20);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  
  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const currentData = dataByDate[dateKey] || { meals: [], workouts: [], weight: 75 };
  const meals = currentData.meals;
  const workouts = currentData.workouts;
  const currentWeight = currentData.weight;
  
  // Calculate BMR using Mifflin-St Jeor equation
  const calculateBMR = () => {
    const S = gender === "female" ? -161 : 5;
    return 10 * currentWeight + 6.25 * height - 5 * age + S;
  };
  
  // Calculate TDEE
  const calculateTDEE = () => {
    return calculateBMR() * activityLevel;
  };
  
  // Calculate daily calorie goal with deficit
  const calorieGoal = Math.round(calculateTDEE() * (1 - deficitPercentage));

  const caloriesIn = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const caloriesOut = workouts.reduce((sum, workout) => sum + workout.caloriesBurned, 0);

  const updateDateData = (updates: Partial<typeof currentData>) => {
    setDataByDate(prev => ({
      ...prev,
      [dateKey]: {
        ...currentData,
        ...updates,
      }
    }));
  };

  const handleAddMeal = (meal: Meal) => {
    updateDateData({ meals: [...meals, meal] });
    toast.success("Meal added successfully!");
  };

  const handleAddWorkout = (workout: Workout) => {
    updateDateData({ workouts: [...workouts, workout] });
    toast.success("Workout added successfully!");
  };

  const handleUpdateWeight = (weight: number) => {
    updateDateData({ weight });
  };
  
  const handleDeleteMeal = (index: number) => {
    updateDateData({ meals: meals.filter((_, i) => i !== index) });
    toast.success("Meal deleted!");
  };
  
  const handleDeleteWorkout = (index: number) => {
    updateDateData({ workouts: workouts.filter((_, i) => i !== index) });
    toast.success("Workout deleted!");
  };
  
  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* iPhone Status Bar Simulation */}
      <div className="h-11 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-xl border-b border-white/20 dark:border-white/10">
        <div className="max-w-md mx-auto px-6 h-full flex items-center justify-between text-xs font-semibold text-foreground/60">
          <span>9:41</span>
          <span>FitTrack</span>
          <div className="flex items-center gap-1">
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Main Content - iPhone sized container */}
      <div className="max-w-md mx-auto">
        {/* Header with gradient */}
        <header className="sticky top-11 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-white/20 dark:border-white/10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                FitTrack
              </h1>
              <Button
                onClick={() => setChatbotOpen(true)}
                size="icon"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 border-0 shadow-lg shadow-cyan-500/30"
                data-testid="button-ai-assistant"
              >
                <Bot className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="px-6 py-6 space-y-5 pb-20">
          {/* Date Calendar */}
          <DateCalendar 
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
          />
          
          {/* My Profile Section */}
          <WeightTracker
            currentWeight={currentWeight}
            targetWeight={targetWeight}
            height={height}
            age={age}
            gender={gender}
            activityLevel={activityLevel}
            deficitPercentage={deficitPercentage}
            onUpdateWeight={handleUpdateWeight}
            onUpdateTargetWeight={setTargetWeight}
            onUpdateHeight={setHeight}
            onUpdateAge={setAge}
            onUpdateGender={setGender}
            onUpdateActivityLevel={setActivityLevel}
            onUpdateDeficitPercentage={setDeficitPercentage}
          />

          {/* Stats Overview */}
          <DashboardStats
            caloriesIn={caloriesIn}
            caloriesOut={caloriesOut}
            calorieGoal={calorieGoal}
            currentWeight={currentWeight}
            targetWeight={targetWeight}
            onAddMeal={handleAddMeal}
            onAddWorkout={handleAddWorkout}
          />

          {/* Activity Section */}
          <ActivityList 
            meals={meals} 
            workouts={workouts}
            onDeleteMeal={handleDeleteMeal}
            onDeleteWorkout={handleDeleteWorkout}
          />
        </main>
      </div>

      {/* AI Chatbot */}
      <AIChatbot
        open={chatbotOpen}
        onOpenChange={setChatbotOpen}
        onAddMeal={handleAddMeal}
        onAddWorkout={handleAddWorkout}
      />
    </div>
  );
};

export default Index;
