export default function MovieInfo() {
  return (
    <div className="grid grid-cols-5 gap-6 p-6 max-w-5xl">
      <section className="col-span-2">
        <img
          src="/해리포터 포스터.jpg"
          alt="영화 포스터"
          className="width=100 rounded-xl shadow-md"
        />
      </section>

      <section className="col-span-3 my-10">
        <div className="flex gap-2">
          <span className="rounded-2xl p-1 text-xs bg-green-700 text-white">
            전체관람
          </span>
          <span className="rounded-2xl p-1 text-xs bg-stone-900 text-white">
            상영종료
          </span>
        </div>
        <h1 className="text-3xl font-bold"> 해리포터</h1>
        <p className="mt-1 text-stone-500">2000 · 판타지 · 128분</p>
        <p className="mt-4 leading-relaxed">감독 봉준호</p>
        <p className="mt-4 leading-relaxed">
          ⭐ <b>4.2</b> / 5 (리뷰 3개)
        </p>
      </section>
    </div>
  );
}
