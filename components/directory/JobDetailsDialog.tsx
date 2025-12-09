"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface JobDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: {
    title: string;
    departmentName: string;
    departmentType: string;
    category: string;
    salaryRange: { min: number; max: number; hourly?: boolean };
    educationRequired: string;
    requirements: string[];
    description: string;
    applicationSteps: string[];
    links?: { apply?: string; exam?: string };
  } | null;
}

export function JobDetailsDialog({
  open,
  onOpenChange,
  job,
}: JobDetailsDialogProps) {
  if (!job) return null;

  const salaryDisplay = job.salaryRange.hourly
    ? `$${job.salaryRange.min}-$${job.salaryRange.max}/hr`
    : `$${job.salaryRange.min.toLocaleString()}-$${job.salaryRange.max.toLocaleString()}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{job.title}</DialogTitle>
          <DialogDescription>
            {job.departmentType.charAt(0).toUpperCase() +
              job.departmentType.slice(1)}{" "}
            - {job.departmentName}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold">Salary Range</h4>
            <p className="text-green-600">{salaryDisplay}</p>
          </div>
          <div>
            <h4 className="font-semibold">Education Required</h4>
            <p className="text-gray-600 capitalize">
              {job.educationRequired.replace("-", " ")}
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Description</h4>
            <p className="text-gray-600">{job.description}</p>
          </div>
          <div>
            <h4 className="font-semibold">Requirements</h4>
            <ul className="list-disc space-y-1 pl-5 text-gray-600">
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Application Steps</h4>
            <ol className="list-decimal space-y-1 pl-5 text-gray-600">
              {job.applicationSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
          {job.links && (
            <div className="flex space-x-2 pt-4">
              {job.links.apply && (
                <Button asChild>
                  <a href={job.links.apply} target="_blank" rel="noopener noreferrer">
                    Apply Now
                  </a>
                </Button>
              )}
              {job.links.exam && (
                <Button variant="outline" asChild>
                  <a href={job.links.exam} target="_blank" rel="noopener noreferrer">
                    View Exam Info
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
