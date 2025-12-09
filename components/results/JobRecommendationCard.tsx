import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface JobRecommendationCardProps {
  title: string;
  department: string;
  departmentType: string;
  salaryRange: { min: number; max: number; hourly?: boolean };
  requirements: string[];
  onViewDetails?: () => void;
}

export function JobRecommendationCard({
  title,
  department,
  departmentType,
  salaryRange,
  requirements,
  onViewDetails,
}: JobRecommendationCardProps) {
  const salaryDisplay = salaryRange.hourly
    ? `$${salaryRange.min}-$${salaryRange.max}/hr`
    : `$${salaryRange.min.toLocaleString()}-$${salaryRange.max.toLocaleString()}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {departmentType.charAt(0).toUpperCase() + departmentType.slice(1)} - {department}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <p className="font-semibold text-green-600">Salary: {salaryDisplay}</p>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Requirements:</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
            {requirements.slice(0, 3).map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      </CardContent>
      {onViewDetails && (
        <CardFooter>
          <Button variant="outline" onClick={onViewDetails} className="w-full">
            View Job Guide
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
