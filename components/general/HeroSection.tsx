import { Button } from "@/components/ui/button";
import Link from "next/link";

interface HeroSectionProps {
  headline: string;
  subtext: string;
  ctaText?: string;
  ctaLink?: string;
}

export function HeroSection({
  headline,
  subtext,
  ctaText,
  ctaLink,
}: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">{headline}</h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg">{subtext}</p>
        {ctaText && ctaLink && (
          <Link href={ctaLink}>
            <Button size="lg" variant="secondary">
              {ctaText}
            </Button>
          </Link>
        )}
      </div>
    </section>
  );
}
