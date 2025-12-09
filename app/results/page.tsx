"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SummaryCard } from "@/components/results/SummaryCard";
import { JobRecommendationCard } from "@/components/results/JobRecommendationCard";
import { ProgramCard } from "@/components/results/ProgramCard";
import { DownloadReportButton } from "@/components/results/DownloadReportButton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { AssessmentResult, UserTags } from "@/lib/assessment/types";

export default function ResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<AssessmentResult[]>([]);
  const [userTags, setUserTags] = useState<UserTags | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("assessmentResults");
    if (stored) {
      const data = JSON.parse(stored);
      setResults(data.results);
      setUserTags(data.userTags);
      setLoading(false);
    } else {
      router.push("/assessment");
    }
  }, [router]);

  const handleDownloadPDF = async () => {
    // TODO: Implement PDF generation
    alert("PDF download will be implemented with AI integration");
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p>Loading your results...</p>
      </div>
    );
  }

  const topJobs = results.slice(0, 3);
  const pathTitle = results[0]?.matchReasons[0] || "Your Government Career Pathway";

  return (
    <div className="container mx-auto min-h-screen px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-4xl font-bold">Your Government Career Pathway</h1>

        <SummaryCard
          title={pathTitle}
          description={`Based on your answers, we've identified ${results.length} government career opportunities that match your interests and strengths.`}
          highlights={results[0]?.matchReasons || []}
        />

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Recommended Jobs</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topJobs.map((result) => (
              <JobRecommendationCard
                key={result.job.id}
                title={result.job.title}
                department={result.job.departmentName}
                departmentType={result.job.departmentType}
                salaryRange={result.job.salaryRange}
                requirements={result.job.requirements}
              />
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-lg bg-blue-50 p-6">
          <h2 className="mb-4 text-2xl font-bold">Student Assistant Opportunities</h2>
          <p className="mb-4 text-gray-700">
            Start working for the State at 18 while attending college part-time.
          </p>
          <Link href="/student-assistant">
            <Button>Find Student Assistant Jobs</Button>
          </Link>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            College + Chancellor&apos;s Office Programs
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <ProgramCard
              title="Nursing Programs"
              description="Community college to RN programs with financial aid available."
              link="/programs#nursing"
            />
            <ProgramCard
              title="Grants & Loans"
              description="Promise Grants, FAFSA, and workforce development grants."
              link="/programs#grants"
            />
            <ProgramCard
              title="Certificates"
              description="Career education certificates in high-demand fields."
              link="/programs#certificates"
            />
          </div>
        </section>

        <section className="flex justify-center">
          <DownloadReportButton onClick={handleDownloadPDF} />
        </section>
      </div>
    </div>
  );
}
