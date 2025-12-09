import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ProgramCardProps {
  title: string;
  description: string;
  link?: string;
  linkText?: string;
}

export function ProgramCard({
  title,
  description,
  link,
  linkText = "Learn More",
}: ProgramCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="mb-4">{description}</CardDescription>
        {link && (
          <Link href={link}>
            <Button variant="outline">{linkText}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
