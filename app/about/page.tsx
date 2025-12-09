import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto min-h-screen px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">About This Mission</h1>

        <Card>
          <CardHeader>
            <CardTitle>Our Story</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">
              <p className="mb-4">
                Where&apos;s My Path? was founded by a retired state worker with a
                passion for helping youth find stable, rewarding careers in
                government service.
              </p>
              <p className="mb-4">
                After decades of serving the public sector, we saw too many young
                people struggling to find career direction. Many don&apos;t realize that
                government careers offer stability, benefits, pension tracks, and
                entry-level pathways that are perfect for starting a career.
              </p>
              <p>
                Our mission is to expose youth to government careers they may not
                know exist - from State of California positions to city and county
                roles - and help them navigate the application process with
                confidence. We believe everyone deserves access to stable,
                meaningful work that contributes to their community.
              </p>
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Our Approach</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">
              <p className="mb-4">
                We provide a guided pathway discovery tool that introduces:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>State, city, and county career opportunities</li>
                <li>Student Assistant jobs for those in school</li>
                <li>Nursing programs and healthcare pathways</li>
                <li>Financial aid and grant information</li>
                <li>Job application guides and resources</li>
                <li>Training pathways and certificates</li>
              </ul>
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
