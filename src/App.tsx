import Header from "./components/Header";
import CastList from "./components/CastList";
import MovieInfo from "./components/MovieInfo";
import { members, reviews } from "./data/movies";
import Synopsis from "./components/Synopsis";
import ReviewList from "./components/ReviewList";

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
          <div className="flex felx-col p-5">
            <ReviewList reviews={reviews} />
          </div>
          {/* 함께보면 좋을 영화  */}
          <div className="lg:col-span-3"></div>
        </main>
      </div>
    </main>
  );
}

export default App;
