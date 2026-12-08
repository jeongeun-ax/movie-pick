import type { CastMember } from "../types";

type Props = { member: CastMember };

export default function CastList({ member }: Props) {
  return (
    <article className="rounded-xl bg-cyan-800 p-6 shadow-sm">
      <div className="font-bold pb-2">{member.actor}</div>
      <div className="text-stone-500">{member.role}</div>
    </article>
  );
}
