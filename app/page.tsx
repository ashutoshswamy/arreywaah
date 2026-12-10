import Link from "next/link"
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"
import { CTA } from "@/components/CTA"
import { LazyMount } from "@/components/LazyMount"
import { LightsOut } from "@/components/LightsOut"
import { Hero } from "@/components/Hero"
import { company, work } from "@/lib/data"
import { ytId } from "@/lib/youtube"

// Real YouTube thumbnails; first 10 videos fill the ribbon (RIBBON_CARDS)
const projects = work.items
  .flatMap((w) => {
    const id = ytId(w.url)
    return id ? [{ src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, title: w.title, video: w.embed === false ? undefined : id }] : []
  })
  .slice(0, 10)

export default function Home() {
  return (
    <div data-home>
      <LightsOut>
        <Hero />
        {/* "We are Arrey Waah" starts only once the Banani scroll above has finished */}
        <LazyMount minHeight="calc(100svh * 6)" background="#e50914">
          <HelixRibbonHero
            showNav={false}
            greeting="We are"
            name="Arrey Waah"
            portrait=""
            projects={projects}
            count={`( ${work.items.length} projects )`}
            bio={company.intro[0]}
            background="#e50914"
            foreground="#f1e6c8"
          />
          <div className="home-more">
            <Link href="/our-work" className="btn btn-on-red">
              View all of our work →
            </Link>
          </div>
        </LazyMount>
      </LightsOut>
      <CTA />
    </div>
  )
}
