import type { ReactNode } from "react";

export function PageHeader({ title, children, small }: { title: ReactNode; children?: ReactNode; small?: boolean }) {
  return (
    <section className="section" style={{ paddingBlock: "clamp(56px, 8vw, 110px) clamp(40px, 6vw, 80px)", overflow: "hidden" }}>
      <div className="wrap" style={{ display: "grid", gap: 28 }}>
        <h1 className={`display ${small ? "d-lg" : "d-xl"} rise`}>{title}</h1>
        {children && (
          <p className="lead rise" style={{ ["--d" as string]: 2, ...(small && { fontSize: 16 }) }}>
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
