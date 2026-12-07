import type { Movie } from "../types";
import type { CastMember } from "../types";
import type { Review } from "../types";

export const movie: Movie[] = [
  {
    id: 1,
    name: "HarryPotter",
    genre: "Fantasy",
    agerating: "AllAges",
    status: "NoLongerShowing",
  },
  {
    id: 2,
    name: "Avengers",
    genre: "Fantasy",
    agerating: "Rated 15",
    status: "ComingSoon",
  },
  {
    id: 3,
    name: "Ikillyou",
    genre: "Thriller",
    agerating: "AdultsOnly",
    status: "NoLongerShowing",
  },
  {
    id: 4,
    name: "Iloveyou",
    genre: "Action",
    agerating: "Rated 12",
    status: "NowShowing",
  },
];

export const member: CastMember[] = [
  {
    movieid: 1,
    maincast: "해리포터, 말포이, 헤르미온느",
    supportingcast: "김영희, 김철수",
    director: "최감독",
  },
];

export const review: Review[] = [
  { movieid: 1, reviewscore: 4.8, content: "세계적인 명작이다.", id: "김포이" },
  {
    movieid: 1,
    reviewscore: 5.0,
    content: "3번째 보는 중인데, 볼 때마다 감동적임",
    id: "해리포터누나",
  },
  {
    movieid: 1,
    reviewscore: 3.2,
    content: "줄거리가 뻔하고, 전편이 훨씬 재밌음",
    id: "프로악플러",
  },
];
