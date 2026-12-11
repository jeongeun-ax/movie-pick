// 타입 | 유니온
export type Genre = "Action" | "Fantasy" | "Thriller";
export type AgeRating = "AllAges" | "Rated 12" | "Rated 15" | "AdultsOnly";
export type ShowStatus = "NowShowing" | "ComingSoon" | "NoLongerShowing";

// 유니온 추가
export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";

// 객체 타입
export type Movie = {
  id: number;
  name: string;
  genre: Genre;
  agerating: AgeRating;
  status: ShowStatus;
};

export type CastMember = {
  actor: string;
  role: string;
};

export type Review = {
  reviewscore: string;
  content: string;
  nickname: string;
};

export type ReviewInput = {
  nickname: string;
  starscore: number;
  context: string;
};

export type MovieList = {
  movieid: number;
  movieposter: string;
  moviename: string;
  moviescore: number;
  moviegenre: Genre;
  movietime: string;
};
