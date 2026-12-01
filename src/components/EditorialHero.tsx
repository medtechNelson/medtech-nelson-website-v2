import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import headshot from "@/assets/nelson-headshot.jpg";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

export default function EditorialHero() {
  return (
    <section id="top" className="pt-24 pb-9 md:pt-28 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-4">
            <img src={headshot} alt="Nelson Igbiriki" className="h-16 w-16 shrink-0 rounded-full object-cover" loading="eager" />
            <div>
              <h1 className="text-3xl md:text-4xl">{profile.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{profile.location}</p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-xs font-medium leading-relaxed text-primary md:text-sm">{profile.role}</p>
          <p className="mt-4 max-w-4xl font-display text-2xl leading-[1.15] sm:text-4xl md:text-[2.75rem]">
            I build healthcare products where <em className="text-primary">clinical science, engineering and AI</em> meet.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Biomedical engineer and product leader, taking healthcare technologies from concept to deployment across clinical, engineering and commercial teams.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild><Link to="/work">See my work <ArrowRight /></Link></Button>
            <Button asChild variant="ghost"><Link to="/story">My story <ArrowRight /></Link></Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
