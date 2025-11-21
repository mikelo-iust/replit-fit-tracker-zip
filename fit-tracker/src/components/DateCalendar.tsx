import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { format } from "date-fns";
interface DateCalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date | undefined) => void;
}
export const DateCalendar = ({
  selectedDate,
  onDateChange
}: DateCalendarProps) => {
  return <Card className="overflow-hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-white/30 dark:border-white/10 shadow-xl shadow-cyan-500/5" data-testid="card-date-calendar">
      <Collapsible>
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl shadow-lg shadow-cyan-500/30">
              <CalendarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {format(selectedDate, "EEEE, MMMM d, yyyy")}
              </h2>
              <p className="text-xs text-muted-foreground">View different dates</p>
            </div>
          </div>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-toggle-calendar">
              <ChevronDown className="w-5 h-5 transition-transform duration-200 data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
        </div>
        
        <CollapsibleContent className="px-5 pb-5">
          <div className="flex justify-center mt-2">
            <Calendar mode="single" selected={selectedDate} onSelect={onDateChange} className="rounded-2xl border-0 bg-slate-50/50 dark:bg-slate-800/50 pointer-events-auto" />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>;
};