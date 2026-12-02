import { Section, Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TeamSlideshow from "@/components/sections/TeamSlideshow";

const team = {
  eyebrow: "The Minds Behind KARM",
  intro: "We are final-year engineering students who asked one simple question:",
  statement: "What if the footsteps around us could power the future?",
  paragraph:
    "What began as curiosity became a mission to challenge conventional thinking and turn an overlooked possibility into reality. Driven by engineering, experimentation, and a willingness to rethink the ordinary, we are committed to building solutions that move beyond ideas and create real-world value.",
  closing:
    "KARM is our first step towards a bigger ambition: turning overlooked possibilities into meaningful impact.",
};

export default function Team() {
  return (
    <Section id="team" hairline={false} width="wide">
      <Reveal className="flex flex-col items-center text-center">
        <Eyebrow>{team.eyebrow}</Eyebrow>

        {/* Team photo: save as public/assets/team/Our_Team.png */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/team/Our_Team.png"
          alt="The KARM team"
          className="mt-8 h-auto w-full max-w-4xl rounded-2xl border border-hairline sm:mt-10"
        />
        <p className="mt-6 max-w-4xl text-pretty text-lg text-paper-dim sm:mt-8 sm:text-2xl">
          {team.intro}
        </p>
        <h2 className="font-display mt-4 max-w-5xl text-balance text-[1.75rem] font-bold leading-[1.3] sm:mt-6 sm:text-5xl sm:leading-[1.4] tracking-tightest lg:text-[3.5rem]">
          {team.statement}
        </h2>
      </Reveal>

      <div className="mx-auto mt-10 max-w-4xl text-center sm:mt-14">
        <Reveal>
          {/* Newspaper-style block: straight left + right edges, last line centred */}
          <p
            lang="en"
            className="mx-auto w-full max-w-3xl text-justify text-base leading-relaxed text-paper-dim [hyphens:auto] [text-align-last:center] [text-justify:inter-word] [text-wrap:pretty] sm:text-2xl"
          >
            {team.paragraph}
          </p>
        </Reveal>

        {/* Photo slideshow */}
        <Reveal className="mt-10 sm:mt-14">
          <TeamSlideshow />
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 rounded-2xl border border-hairline bg-ink-900 px-5 py-8 sm:mt-14 sm:px-12 sm:py-12">
            <p className="font-display text-xl/[1.4] font-semibold tracking-tight text-electric-bright sm:text-3xl/[1.4] lg:text-4xl/[1.35]">
              {team.closing}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}