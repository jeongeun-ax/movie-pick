export default function RecommendedMovie() {
  return (
    <div>
      {/* 제목: 추천 영화 */}
      <h2 className="text-xl font-bold mb-2">추천 영화</h2>

      {/* 영화 카드 */}
      <div className="grid grid-cols-3 gap-3">
        {/* 첫번째 카드 */}
        <section className="flex flex-col gap-1 rounded-2xl border-b-blue-200 bg-white p-3 shadow-sm">
          <div>
            <img
              src="/호프 포스터.jpg"
              alt="호프 포스터"
              className="w-full aspect-2/3 object-cover rounded-xl shadow-md"
            />
          </div>
          <h2 className="text-xl font-bold px-2">호프</h2>
          <p className=" text-stone-600 px-2 text-xs"> 판타지 | 2시간 30분 </p>
        </section>
        {/* 두번째 카드 */}
        <section className="flex flex-col gap-1 rounded-2xl border-b-blue-200 bg-white p-3 shadow-sm">
          <div>
            <img
              src="/아저씨 포스터.jpg"
              alt="아저씨 포스터"
              className="w-full aspect-2/3 object-cover rounded-xl shadow-md"
            />
          </div>
          <h2 className="text-xl font-bold px-2">아저씨</h2>
          <p className=" text-stone-600 px-2 text-xs"> 느와르 | 1시간 30분 </p>
        </section>
        {/* 세번째카드 */}
        <section className="flex flex-col gap-1 rounded-2xl border-b-blue-200 bg-white p-3 shadow-sm">
          <div>
            <img
              src="/파묘 포스터.jpg"
              alt="파묘 포스터"
              className="w-full aspect-2/3 object-cover rounded-xl shadow-md"
            />
          </div>
          <h2 className="text-xl font-bold px-2">파묘</h2>
          <p className=" text-stone-600 px-2 text-xs"> 미스터리 | 3시간 </p>
        </section>
      </div>
    </div>
  );
}
