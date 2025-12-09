import { HeroSection } from "@/components/general/HeroSection";
import { IconCard } from "@/components/general/IconCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Building2, MapPin, Users, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div>
      <HeroSection
        headline="Launch Your Government Career"
        subtext="Discover state, city, and county careers that match your strengths and interests."
        ctaText="Start My Pathway"
        ctaLink="/assessment"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Three Pathways to Government Careers
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <IconCard
              icon={Building2}
              title="State Jobs"
              description="Stable careers with the State of California offering benefits, pension tracks, and entry-level pathways."
            />
            <IconCard
              icon={MapPin}
              title="City Jobs"
              description="Local opportunities with flexible scheduling and community impact in your city."
            />
            <IconCard
              icon={Users}
              title="County Jobs"
              description="Entry-level roles in county government with on-the-job training and career growth."
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-3xl">
            <CardHeader>
              <GraduationCap className="mb-2 h-10 w-10 text-blue-600" />
              <CardTitle>Student Assistant Spotlight</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4 text-base">
                Work part-time, go to school part-time, and start your government
                career at 18. Student Assistant positions offer flexible scheduling
                and a direct pathway to permanent state employment.
              </CardDescription>
              <Link href="/student-assistant">
                <Button>Learn About Student Assistant Jobs</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Chancellor&apos;s Office Programs
          </h2>
          <p className="mb-8 text-center text-gray-600">
            Grants, nursing programs, certificates, and college pathways. Linked
            directly to CCCCO programs.
          </p>
          <div className="text-center">
            <Link href="/programs">
              <Button size="lg">Explore College & Financial Aid</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}