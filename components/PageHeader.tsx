import type { ReactNode } from "react";

/** Inner-page header: one title size on every page. */
export function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <section className="section" style={{ paddingBlock: "calc(var(--nav-h) + 14px + clamp(24px, 6vw, 72px)) clamp(40px, 6vw, 80px)", overflow: "hidden" }}>
      <div className="wrap" style={{ display: "grid", gap: 28 }}>
        <h1 className="display d-md rise">{title}</h1>
        {children && (
          <p className="lead rise" style={{ ["--d" as string]: 2, fontSize: 16 }}>
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
