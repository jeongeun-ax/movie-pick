import type { CastMember } from "../types";

type Props = { members: CastMember[] };

export default function CastList({ members }: Props) {
  return (
    <div>
      {/* 타이틀 */}
      <section className="flex flex-col mb-3">
        <h2 className="text-xl font-bold">등장인물</h2>
      </section>
      {/* 등장인물 카드 */}
      <section className="flex flex-col">
        <div className="grid grid-cols-3 gap-2">
          {members.map((member) => (
            <article
              key={member.actor}
              className="rounded-t-xl bg-white border-b-blue-400 p-4 shadow-xs"
            >
              <div className="font-bold pb-1 text-black">{member.actor}</div>
              <div className="text-stone-400 text-sm">{member.role}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
