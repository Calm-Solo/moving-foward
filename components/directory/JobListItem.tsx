import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface JobListItemProps {
  title: string;
  category: string;
  requirements: string;
  onViewDetails: () => void;
}

export function JobListItem({
  title,
  category,
  requirements,
  onViewDetails,
}: JobListItemProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Category: {category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-gray-600">
          <strong>Requirements:</strong> {requirements}
        </p>
        <Button variant="outline" onClick={onViewDetails}>
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
