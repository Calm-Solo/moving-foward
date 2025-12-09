import { HeroSection } from "@/components/general/HeroSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function StudentAssistantPage() {
  return (
    <div>
      <HeroSection
        headline="Start your state career as a student worker"
        subtext="Work part-time, go to school part-time, and build your resume at 18"
      />

      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>What is a Student Assistant?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Student Assistant positions are part-time jobs with the State of
                California designed for students. These roles offer flexible
                scheduling, on-the-job training, and a direct pathway to permanent
                state employment. Perfect for students who want to gain work
                experience while completing their education.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Apply on CalCareers</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Create a free CalCareers account</li>
                <li>Complete your profile and resume</li>
                <li>Search for &quot;Student Assistant&quot; positions</li>
                <li>Apply to positions that match your interests</li>
                <li>Check your email for interview invitations</li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resume Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4 text-base">
                Your resume should highlight your education, any work experience,
                volunteer work, and relevant skills. Emphasize soft skills like
                communication, teamwork, and time management.
              </CardDescription>
              <Button variant="outline" disabled>
                Download Resume Template (Coming Soon)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scheduling School + Work</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Student Assistant positions typically require 20-30 hours per week
                and offer flexible scheduling. Many departments work with students
                to accommodate class schedules. Most positions are during business
                hours (8am-5pm), but some offer evening or weekend options.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Convert to Full-Time</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4 text-base">
                Many Student Assistants transition to permanent state positions
                after graduation or when they meet the requirements. Your
                experience as a Student Assistant counts toward state service and
                can help you qualify for higher-level positions.
              </CardDescription>
              <ul className="list-disc space-y-2 pl-5">
                <li>Maintain good performance reviews</li>
                <li>Express interest in permanent positions</li>
                <li>Take civil service exams when eligible</li>
                <li>Network within your department</li>
                <li>Complete any required training or certifications</li>
              </ul>
            </CardContent>
          </Card>

          <div className="text-center">
            <Link href="/jobs">
              <Button size="lg">View Open Positions</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
