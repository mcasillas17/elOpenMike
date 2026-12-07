import { Section } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { YouTubeEmbed } from "@/components/comedy/YouTubeEmbed";
import { clips } from "@/data/comedy";
import { routes } from "@/lib/site";

export function Comedy() {
  const featured = clips[0];
  return (
    <Section id="comedy" title="Stand-up" className="border-t border-edge/60">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:gap-12">
        {featured && (
          <div className="min-w-0">
            <YouTubeEmbed
              youtubeId={featured.youtubeId}
              title={featured.title}
              posterSrc={featured.posterSrc}
              surface="home"
            />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-lg leading-relaxed text-ink/90">
            Away from the keyboard, I write jokes and take them to the mic.
            Here&rsquo;s a featured set from Seattle.
          </p>
          <p className="mt-3 text-sm text-muted">
            Live stage sets, crowd work, and stories from the Northwest open-mic circuit.
          </p>
          <div className="mt-7">
            <LinkButton href={routes.comedy} variant="secondary">
              Watch more →
            </LinkButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
