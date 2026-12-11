import Header from "./components/Header";
import CastList from "./components/CastList";
import MovieInfo from "./components/MovieInfo";
import { members, movielist, reviews } from "./data/movies";
import Synopsis from "./components/Synopsis";
import ReviewList from "./components/ReviewList";
import MovieCard from "./components/RecommendedMovie";

function App() {
  return (
    <main>
      <div className="min-h-screen bg-blue-100">
        <header className="bg-black px-5 py-3">
          <Header />
        </header>

        {/* 영화 정보*/}
        <main className="mx-auto gap-6 p-6">
          <MovieInfo />
          {/* 줄거리 */}
          <div className="flex flex-col p-5">
            <Synopsis />
          </div>
          {/* 등장 인물*/}
          <div className="flex flex-col p-5">
            <CastList members={members} />
          </div>
          {/* 리뷰 */}
          <div className="flex flex-col p-5">
            <ReviewList reviews={reviews} />
          </div>

          {/* 추천 영화 */}
          <div className="flex flex-col p-5">
            <MovieCard movielist={movielist} />
          </div>
        </main>
      </div>
    </main>
  );
}

export default App;
