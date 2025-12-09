"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface DownloadReportButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function DownloadReportButton({
  onClick,
  disabled = false,
}: DownloadReportButtonProps) {
  return (
    <Button
      size="lg"
      onClick={onClick}
      disabled={disabled}
      className="w-full md:w-auto"
    >
      <Download className="mr-2 h-4 w-4" />
      Download PDF Report
    </Button>
  );
}
