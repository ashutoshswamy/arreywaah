import Image from "next/image";
import type { Member } from "@/lib/data";

const initials = (name: string) =>
  name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/** Portrait frame: the member's photo when `photo` is set, otherwise a lettered placeholder in the same frame. */
export function ProfilePhoto({ member, sizes }: { member: Member; sizes: string }) {
  return (
    <div className="pp">
      {member.photo ? (
        <Image src={member.photo} alt={member.name} fill sizes={sizes} className="pp-img" />
      ) : (
        <span className="display pp-init" aria-hidden>
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}
