import * as React from "react";
import { cn } from "@/lib/utils";
import { Mail, Phone, MessageSquare, Send, Globe, Check } from "lucide-react";

interface CommunicationMethod {
  value: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const COMMUNICATION_METHODS: CommunicationMethod[] = [
  {
    value: "email",
    label: "Email",
    description: "Digital messages to your inbox",
    icon: Mail,
    color: "blue",
  },
  {
    value: "phone",
    label: "Phone Call",
    description: "Direct voice communication",
    icon: Phone,
    color: "green",
  },
  {
    value: "text",
    label: "Text Message",
    description: "Quick SMS notifications",
    icon: MessageSquare,
    color: "purple",
  },
  {
    value: "mail",
    label: "Postal Mail",
    description: "Traditional mail delivery",
    icon: Send,
    color: "orange",
  },
  {
    value: "all",
    label: "All Methods",
    description: "Use any communication method",
    icon: Globe,
    color: "gray",
  },
];

interface CommunicationSelectorProps {
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function CommunicationSelector({
  value,
  onValueChange,
  disabled = false,
  className,
}: CommunicationSelectorProps) {
  const [selectedMethod, setSelectedMethod] = React.useState<string>(
    value || "",
  );

  const handleSelect = (methodValue: string) => {
    if (disabled) return;

    setSelectedMethod(methodValue);
    onValueChange?.(methodValue);
  };

  const getColorClasses = (color: string, isSelected: boolean) => {
    const colorMap = {
      blue: isSelected
        ? "bg-blue-100 border-blue-500 text-blue-700"
        : "border-blue-200 hover:border-blue-300 hover:bg-blue-50",
      green: isSelected
        ? "bg-green-100 border-green-500 text-green-700"
        : "border-green-200 hover:border-green-300 hover:bg-green-50",
      purple: isSelected
        ? "bg-purple-100 border-purple-500 text-purple-700"
        : "border-purple-200 hover:border-purple-300 hover:bg-purple-50",
      orange: isSelected
        ? "bg-orange-100 border-orange-500 text-orange-700"
        : "border-orange-200 hover:border-orange-300 hover:bg-orange-50",
      gray: isSelected
        ? "bg-gray-100 border-gray-500 text-gray-700"
        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50",
    };

    return colorMap[color as keyof typeof colorMap] || colorMap.gray;
  };

  const getIconColorClasses = (color: string, isSelected: boolean) => {
    const colorMap = {
      blue: isSelected ? "text-blue-600" : "text-blue-500",
      green: isSelected ? "text-green-600" : "text-green-500",
      purple: isSelected ? "text-purple-600" : "text-purple-500",
      orange: isSelected ? "text-orange-600" : "text-orange-500",
      gray: isSelected ? "text-gray-600" : "text-gray-500",
    };

    return colorMap[color as keyof typeof colorMap] || colorMap.gray;
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {COMMUNICATION_METHODS.map((method) => {
          const isSelected = selectedMethod === method.value;
          const Icon = method.icon;

          return (
            <button
              key={method.value}
              type="button"
              onClick={() => handleSelect(method.value)}
              disabled={disabled}
              className={cn(
                "relative p-4 rounded-lg border-2 transition-all duration-200 text-left group",
                "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
                getColorClasses(method.color, isSelected),
                disabled && "opacity-50 cursor-not-allowed",
              )}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-5 h-5 bg-current rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={cn(
                    "p-2 rounded-lg",
                    isSelected
                      ? "bg-white/80"
                      : "bg-white border border-gray-100 group-hover:border-gray-200",
                  )}
                >
                  <Icon
                    className={cn(
                      "w-5 h-5 transition-colors",
                      getIconColorClasses(method.color, isSelected),
                    )}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "font-semibold text-sm",
                      isSelected ? "text-current" : "text-gray-900",
                    )}
                  >
                    {method.label}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p
                className={cn(
                  "text-xs leading-relaxed",
                  isSelected ? "text-current opacity-80" : "text-gray-600",
                )}
              >
                {method.description}
              </p>

              {/* Hover effect overlay */}
              <div
                className={cn(
                  "absolute inset-0 rounded-lg transition-opacity pointer-events-none",
                  isSelected
                    ? "bg-current opacity-5"
                    : "bg-current opacity-0 group-hover:opacity-5",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Selected method summary */}
      {selectedMethod && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Check className="w-4 h-4 text-green-600" />
            <span className="font-medium">Selected:</span>
            <span>
              {
                COMMUNICATION_METHODS.find((m) => m.value === selectedMethod)
                  ?.label
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
