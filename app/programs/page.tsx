import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import nursingPrograms from "@/data/programs/nursing.json";
import grants from "@/data/programs/grants.json";
import certificates from "@/data/programs/certificates.json";
import { Star } from "lucide-react";

export default function ProgramsPage() {
  return (
    <div className="container mx-auto min-h-screen px-4 py-12">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">
          College Programs & Financial Aid
        </h1>
        <p className="text-gray-600">
          Explore educational pathways and financial assistance programs
        </p>
      </div>

      <section className="mb-12">
        <div className="mb-6 flex items-center">
          <Star className="mr-2 h-6 w-6 text-yellow-500" />
          <h2 className="text-2xl font-bold">Nursing Pathway</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {nursingPrograms.map((program) => (
            <Card key={program.id}>
              <CardHeader>
                <CardTitle>{program.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{program.description}</CardDescription>
                <div className="mb-4">
                  <h4 className="mb-2 font-semibold">Requirements:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
                    {program.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                {program.links?.learnMore && (
                  <Button variant="outline" asChild>
                    <a
                      href={program.links.learnMore}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Learn More
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-6 flex items-center">
          <Star className="mr-2 h-6 w-6 text-yellow-500" />
          <h2 className="text-2xl font-bold">Grants & Loans</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {grants.map((grant) => (
            <Card key={grant.id}>
              <CardHeader>
                <CardTitle>{grant.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{grant.description}</CardDescription>
                <div className="mb-4">
                  <h4 className="mb-2 text-sm font-semibold">Requirements:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
                    {grant.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
                {grant.links?.learnMore && (
                  <Button variant="outline" asChild>
                    <a
                      href={grant.links.learnMore}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Learn More
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center">
          <Star className="mr-2 h-6 w-6 text-yellow-500" />
          <h2 className="text-2xl font-bold">Career Education Certificates</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((cert) => (
            <Card key={cert.id}>
              <CardHeader>
                <CardTitle>{cert.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-2">{cert.description}</CardDescription>
                {cert.duration && (
                  <p className="mb-4 text-sm text-gray-600">
                    Duration: {cert.duration}
                  </p>
                )}
                {cert.links?.learnMore && (
                  <Button variant="outline" asChild>
                    <a href={cert.links.learnMore}>Programs Near Me</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
