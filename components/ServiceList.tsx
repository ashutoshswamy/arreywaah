import { services } from "@/lib/data";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";

/** One panel per service: illustration on one side, copy on the other, alternating down the page. */
export function ServiceList() {
  return (
    <ol className="svc">
      {services.map((s, i) => (
        <li key={s.name}>
          <ScrollTilt>
            <article className="panel panel-ink svc-row">
              <div className="svc-art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" width={1000} height={667} loading="lazy" draggable={false} />
              </div>
              <div className="svc-copy">
                <p className="svc-n">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="display svc-name">{s.name}</h2>
                <p className="svc-short">{s.short}</p>
                <p className="lead">{s.body}</p>
                <ul className="svc-tags">
                  {s.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollTilt>
        </li>
      ))}
    </ol>
  );
}
