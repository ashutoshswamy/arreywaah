import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"
import { CTA } from "@/components/CTA"
import { LazyMount } from "@/components/LazyMount"
import { LightsOut } from "@/components/LightsOut"
import { ServiceScroll } from "@/components/ServiceScroll"
import { company, work } from "@/lib/data"

// Stock stills (no thumbnails exist yet): swap for real frames from each film.
const stills = [
  "1485846234645-a62644f84728",
  "1492691527719-9d1e07e534b4",
  "1536440136628-849c177e76a1",
  "1478720568477-152d9b164e26",
  "1598899134739-24c46f58b8c0",
  "1574717024653-61fd2cf4d44d",
  "1440404653325-ab127d49abc1",
]

const projects = work.items.map((w, i) => ({
  src: `https://images.unsplash.com/photo-${stills[i % stills.length]}?auto=format&fit=crop&w=900&q=75`,
  title: w.title,
}))

export default function Home() {
  return (
    <div data-home>
      <LightsOut images={projects.map((p) => p.src)}>
        <ServiceScroll />
        {/* "We are Arrey Waah" starts only once the Banani scroll above has finished */}
        <LazyMount minHeight="calc(100svh * 6)" background="#e50914">
          <HelixRibbonHero
            showNav={false}
            greeting="We are"
            name="Arrey Waah"
            portrait=""
            projects={projects}
            count={`( ${projects.length} projects )`}
            bio={company.intro[0]}
            background="#e50914"
            foreground="#f1e6c8"
          />
        </LazyMount>
      </LightsOut>
      <CTA owl={false} tear={false} />
    </div>
  )
}
