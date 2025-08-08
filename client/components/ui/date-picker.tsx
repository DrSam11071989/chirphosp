import * as React from "react";
import { format } from "date-fns";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  maxDate?: Date;
  minDate?: Date;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  className,
  maxDate,
  minDate,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal",
            !value && "text-muted-foreground",
            className,
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? format(value, "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onChange?.(date);
            setOpen(false);
          }}
          disabled={(date) => {
            if (maxDate && date > maxDate) return true;
            if (minDate && date < minDate) return true;
            return false;
          }}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

// Enhanced date picker with quick select options
interface EnhancedDatePickerProps extends DatePickerProps {
  showQuickSelect?: boolean;
}

export function EnhancedDatePicker({
  value,
  onChange,
  placeholder = "Select date",
  disabled = false,
  className,
  maxDate,
  minDate,
  showQuickSelect = true,
}: EnhancedDatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const quickSelectOptions = React.useMemo(() => {
    const today = new Date();
    const options = [];

    // Age-based quick selects for birth dates
    if (placeholder.toLowerCase().includes("birth")) {
      for (let age = 18; age <= 80; age += 5) {
        const birthYear = today.getFullYear() - age;
        const birthDate = new Date(
          birthYear,
          today.getMonth(),
          today.getDate(),
        );
        if (!maxDate || birthDate <= maxDate) {
          options.push({
            label: `${age} years old`,
            value: birthDate,
          });
        }
      }
    }

    return options;
  }, [placeholder, maxDate]);

  const handleQuickSelect = (date: Date) => {
    onChange?.(date);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal transition-all hover:bg-gray-50",
            !value && "text-muted-foreground",
            value && "text-gray-900 border-green-500",
            className,
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? (
            <span className="font-medium">
              {format(value, "MMMM dd, yyyy")}
            </span>
          ) : (
            <span>{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="flex">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange?.(date);
              setOpen(false);
            }}
            disabled={(date) => {
              if (maxDate && date > maxDate) return true;
              if (minDate && date < minDate) return true;
              return false;
            }}
            initialFocus
            className="rounded-r-none border-r"
          />
          {showQuickSelect && quickSelectOptions.length > 0 && (
            <div className="w-48 p-3 bg-gray-50">
              <h4 className="text-sm font-medium mb-2 text-gray-700">
                Quick Select
              </h4>
              <div className="space-y-1">
                {quickSelectOptions.slice(0, 8).map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSelect(option.value)}
                    className="w-full text-left px-2 py-1.5 text-xs hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
