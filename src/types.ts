// 타입 | 유니온
export type Genre = "Action" | "Fantasy" | "Thriller";
export type AgeRating = "AllAges" | "Rated 12" | "Rated 15" | "AdultsOnly";
export type ShowStatus = "NowShowing" | "ComingSoon" | "NoLongerShowing";

// 객체 타입
export type Movie = {
  id: number;
  name: string;
  genre: Genre;
  agerating: AgeRating;
  status: ShowStatus;
};

export type CastMember = {
  movieid: number;
  maincast: string;
  supportingcast: string;
  director: string;
};

export type Review = {
  movieid: number;
  reviewscore: number;
  content: string;
  id: string;
};
