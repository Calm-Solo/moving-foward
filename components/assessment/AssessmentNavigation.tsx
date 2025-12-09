import { Button } from "@/components/ui/button";

interface AssessmentNavigationProps {
  onBack: () => void;
  onNext: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
  isLastStep?: boolean;
}

export function AssessmentNavigation({
  onBack,
  onNext,
  canGoBack,
  canGoNext,
  isLastStep = false,
}: AssessmentNavigationProps) {
  return (
    <div className="mt-8 flex justify-between">
      <Button
        variant="outline"
        onClick={onBack}
        disabled={!canGoBack}
      >
        Back
      </Button>
      <Button onClick={onNext} disabled={!canGoNext}>
        {isLastStep ? "Get My Results" : "Next"}
      </Button>
    </div>
  );
}
