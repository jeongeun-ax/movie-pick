import Header from "./components/Header";
import CastList from "./components/CastList";
import MovieInfo from "./components/MovieInfo";
import { members } from "./data/movies";

function App() {
  return (
    <main>
      <div className="min-h-screen bg-gray-950 text-white">
        <header className="bg-blue-950 px-6 py-5 text-white">
          <Header />
        </header>

        {/* 영화 정보*/}
        <main className="mx-auto gap-6 p-6">
          <MovieInfo />
          {/* 줄거리 */}
          <div className="mx-auto flex flex-col gap-6 p-6 ">
            <section className="flex flex-col gap-1">
              <h2 className="text-xl font-bold">📖 줄거리</h2>
            </section>
            <section className="flex flex-col gap-1">
              <p>
                《해리 포터》 시리즈는 어둠의 마법사 볼드모트의 공격에서
                살아남은 소년 해리 포터가 마법학교 호그와트에 입학해 친구들과
                성장하며, 다시 세력을 키우는 볼드모트와 맞서 싸우는 판타지
                대서사시입니다.
              </p>
            </section>
          </div>
          {/* 등장 인물*/}
          <div className="flex flex-col gap-6 p-6">
            <section className="flex flex-col gap-1">
              <h2 className="text-xl font-bold">🥷 등장인물</h2>
              <div className="grid grid-cols-3 gap-2">
                {members.map((member) => (
                  <CastList key={member.actor} member={member} />
                ))}
              </div>
            </section>
          </div>
          {/* 리뷰 */}
          <div className="lg:col-span-3"></div>
          {/* 함께보면 좋을 영화  */}
          <div className="lg:col-span-3"></div>
        </main>
      </div>
    </main>
  );
}

export default App;
