import type { Review } from "../types";

type Props = { reviews: Review[] };

export default function ReviewList({ reviews }: Props) {
  return (
    <div className="w-full">
      {/* 타이틀 */}
      <section className="flex flex-col mb-3">
        <h2 className="text-xl font-bold">관객 리뷰</h2>
      </section>
      {/* 리뷰 카드 */}
      <section className="flex flex-col">
        <div className="grid grid-cols-3 gap-2">
          {reviews.map((review) => (
            <article
              key={review.reviewscore}
              className="rounded-xl bg-white border-b-blue-200 p-2 shadow-xs"
            >
              <div className="text-amber-400 text-sm pb-1">
                {review.reviewscore}
              </div>
              <div className="text-black text-sm pb-1">{review.content}</div>
              <div className="text-stone-400 text-xs">{review.nickname}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
