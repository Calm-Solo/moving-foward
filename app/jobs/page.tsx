"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchBar } from "@/components/directory/SearchBar";
import { JobListItem } from "@/components/directory/JobListItem";
import { JobDetailsDialog } from "@/components/directory/JobDetailsDialog";
import stateJobs from "@/data/jobs/state.json";
import cityJobs from "@/data/jobs/city.json";
import countyJobs from "@/data/jobs/county.json";
import type { Job } from "@/lib/assessment/types";

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("state");

  const filterJobs = (jobs: Job[]) => {
    if (!searchQuery) return jobs;
    const query = searchQuery.toLowerCase();
    return jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.departmentName.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query)
    );
  };

  const filteredStateJobs = filterJobs(stateJobs as Job[]);
  const filteredCityJobs = filterJobs(cityJobs as Job[]);
  const filteredCountyJobs = filterJobs(countyJobs as Job[]);

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setDialogOpen(true);
  };

  return (
    <div className="container mx-auto min-h-screen px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold">Government Job Pathways</h1>
        <p className="text-gray-600">
          Explore state, city, and county career opportunities
        </p>
      </div>

      <div className="mb-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="state">State</TabsTrigger>
          <TabsTrigger value="city">City</TabsTrigger>
          <TabsTrigger value="county">County</TabsTrigger>
        </TabsList>

        <TabsContent value="state" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredStateJobs.map((job) => (
              <JobListItem
                key={job.id}
                title={job.title}
                category={job.category}
                requirements={job.requirements.slice(0, 1).join(", ")}
                onViewDetails={() => handleViewDetails(job)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="city" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCityJobs.map((job) => (
              <JobListItem
                key={job.id}
                title={job.title}
                category={job.category}
                requirements={job.requirements.slice(0, 1).join(", ")}
                onViewDetails={() => handleViewDetails(job)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="county" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCountyJobs.map((job) => (
              <JobListItem
                key={job.id}
                title={job.title}
                category={job.category}
                requirements={job.requirements.slice(0, 1).join(", ")}
                onViewDetails={() => handleViewDetails(job)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <JobDetailsDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        job={selectedJob}
      />
    </div>
  );
}
