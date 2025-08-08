import * as React from "react";
import { X, Plus, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface EnhancedTagInputProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  className?: string;
  disabled?: boolean;
  suggestions?: string[];
}

export function EnhancedTagInput({
  tags,
  onTagsChange,
  placeholder = "Add interests...",
  maxTags = 10,
  className,
  disabled = false,
  suggestions = [],
}: EnhancedTagInputProps) {
  const [inputValue, setInputValue] = React.useState("");
  const [isInputFocused, setIsInputFocused] = React.useState(false);
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Filter suggestions based on input and exclude already selected tags
  const filteredSuggestions = React.useMemo(() => {
    if (!inputValue || !showSuggestions) return [];

    return suggestions
      .filter(
        (suggestion) =>
          suggestion.toLowerCase().includes(inputValue.toLowerCase()) &&
          !tags.includes(suggestion),
      )
      .slice(0, 5); // Limit to 5 suggestions
  }, [inputValue, suggestions, tags, showSuggestions]);

  const handleAddTag = (tagValue?: string) => {
    const value = tagValue || inputValue.trim();
    if (value && !tags.includes(value) && tags.length < maxTags) {
      onTagsChange([...tags, value]);
      setInputValue("");
      setShowSuggestions(false);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    onTagsChange(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === "," && inputValue.trim()) {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      onTagsChange(tags.slice(0, -1));
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setShowSuggestions(value.length > 0);
  };

  const handleInputFocus = () => {
    setIsInputFocused(true);
    if (inputValue) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = () => {
    setIsInputFocused(false);
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => setShowSuggestions(false), 200);
  };

  return (
    <div className={cn("space-y-3", className)}>
      {/* Tags Display */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-md text-xs font-medium border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 group"
            >
              <Hash className="h-2.5 w-2.5 text-blue-500" />
              <span className="max-w-24 truncate">{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                disabled={disabled}
                className="ml-0.5 hover:bg-blue-200 rounded-full p-0.5 transition-colors opacity-70 hover:opacity-100"
              >
                <X className="h-2.5 w-2.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input Section */}
      <div className="relative">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              placeholder={
                tags.length >= maxTags
                  ? `Maximum ${maxTags} interests`
                  : placeholder
              }
              disabled={disabled || tags.length >= maxTags}
              className={cn(
                "pr-8 text-sm transition-all",
                isInputFocused && "ring-2 ring-blue-500/20 border-blue-400",
                tags.length >= maxTags && "bg-gray-50 text-gray-500",
              )}
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => {
                  setInputValue("");
                  setShowSuggestions(false);
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <Button
            type="button"
            onClick={() => handleAddTag()}
            disabled={!inputValue.trim() || disabled || tags.length >= maxTags}
            size="sm"
            className="px-3 bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-300"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-32 overflow-y-auto">
            {filteredSuggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleAddTag(suggestion)}
                className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors first:rounded-t-lg last:rounded-b-lg flex items-center gap-2"
              >
                <Hash className="h-3 w-3 text-blue-500" />
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span>
          {tags.length}/{maxTags} interests added
          {tags.length > 0 && (
            <button
              type="button"
              onClick={() => onTagsChange([])}
              className="ml-2 text-red-500 hover:text-red-700 underline"
            >
              Clear all
            </button>
          )}
        </span>
        <span className="text-gray-400">Press Enter or comma to add</span>
      </div>
    </div>
  );
}

// Popular interest suggestions for the form
export const INTEREST_SUGGESTIONS = [
  "Photography",
  "Wine Tasting",
  "Chess",
  "Cooking",
  "Hiking",
  "Reading",
  "Travel",
  "Music",
  "Art",
  "Gardening",
  "Yoga",
  "Dancing",
  "Theater",
  "Crafting",
  "Volunteering",
  "Technology",
  "History",
  "Science",
  "Nature",
  "Films",
  "Board Games",
  "Meditation",
  "Language Learning",
  "Astronomy",
  "Cycling",
  "Running",
  "Swimming",
  "Basketball",
  "Soccer",
  "Tennis",
  "Golf",
  "Fishing",
  "Sailing",
  "Skiing",
  "Rock Climbing",
  "Martial Arts",
  "Painting",
  "Drawing",
  "Sculpture",
  "Writing",
  "Poetry",
  "Blogging",
  "Investment",
  "Real Estate",
  "Entrepreneurship",
  "Marketing",
  "Fashion",
  "Interior Design",
  "Architecture",
  "Collecting",
  "Antiques",
];
