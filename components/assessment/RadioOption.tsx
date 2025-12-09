import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface RadioOptionProps {
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}

export function RadioOption({
  value,
  label,
  checked,
  onChange,
}: RadioOptionProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center space-x-3 rounded-lg border-2 p-4 transition-all",
        checked
          ? "border-blue-600 bg-blue-50"
          : "border-gray-200 bg-white hover:border-gray-300"
      )}
    >
      <input
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
      />
      <Label className="cursor-pointer font-normal">{label}</Label>
    </label>
  );
}
