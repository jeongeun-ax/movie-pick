import type { MovieList } from "../types";

type Props = { movielist: MovieList[] };

export default function RecommendedMovie({ movielist }: Props) {
  return (
    <div>
      {/* 추천 영화 */}
      <h2 className="font-bold text-xl mb-3">추천 영화</h2>
      {/* 그리드 영역 */}
      <div className="grid grid-cols-3 gap-2">
        {movielist.map((movie) => (
          <article
            key={movie.moviename}
            className="border border-blue-200 bg-white rounded-xl shadow-xl"
          >
            <img
              src={movie.movieposter}
              alt={"${moive.moviename}포스터"}
              className="p-2 rounded-xl"
            />
            <div className="font-bold text-l px-3 ">{movie.moviename}</div>
            <div className="text-stone-500 text-sm px-3 py-1 mb-2">
              {movie.moviegenre} | {movie.movietime}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
