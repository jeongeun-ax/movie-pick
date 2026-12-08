export default function MovieInfo() {
  return (
    <div className="mx-auto grid grid-cols-5 gap-6 p-6 max-w-5xl">
      <section className="col-span-2">
        <img
          src="/해리포터 포스터.jpg"
          alt="영화 포스터"
          className="width=100 rounded-xl shadow-md"
        />
      </section>

      <section className="col-span-3">
        <h1 className="text-2xl font-bold"> 🤓 해리포터</h1>
        <p className="mt-1 text-stone-500">2026 · 드라마 · 128분</p>
        <p className="mt-4 leading-relaxed">감독 김감독</p>
        <p className="mt-4 leading-relaxed">⭐ 4.2 / 5 리뷰 3개</p>
      </section>
    </div>
  );
}
