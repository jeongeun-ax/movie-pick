import type { Movie } from "../types";
import type { CastMember } from "../types";
import type { Review } from "../types";
import type { MovieList } from "../types";

export const movie: Movie[] = [
  {
    id: 1,
    name: "해리포터",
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

export const members: CastMember[] = [
  { actor: "김수현", role: "Herry Potter" },
  { actor: "이수지", role: "Hermione Granger" },
  { actor: "김영광", role: "Draco Malfoy" },
];

export const reviews: Review[] = [
  {
    reviewscore: "★ ★ ★ ★ ★ ",
    content: "세계적인 명작이다.",
    nickname: "해리포터덕후",
  },
  {
    reviewscore: "★ ★ ★ ★ ☆",
    content: "설정이 탄탄하고 결말이 깔끔해요.",
    nickname: "릴리엄마가",
  },
  {
    reviewscore: "★ ★ ★ ★ ☆",
    content: "마지막 10분동안 숨도 못 쉬었어요.",
    nickname: "영화좋아",
  },
];

export const movielist: MovieList[] = [
  {
    movieid: 1,
    movieposter: "/호프 포스터.jpg",
    moviename: "호프",
    moviescore: 4,
    moviegenre: "Action",
    movietime: "1시간 34분",
  },
  {
    movieid: 2,
    movieposter: "./아저씨 포스터.jpg",
    moviename: "아저씨",
    moviescore: 5,
    moviegenre: "Fantasy",
    movietime: "2시간 16분",
  },
  {
    movieid: 3,
    movieposter: "./파묘 포스터.jpg",
    moviename: "파묘",
    moviescore: 3,
    moviegenre: "Thriller",
    movietime: "1시간 42분",
  },
  {
    movieid: 4,
    movieposter: "/해리포터 포스터.jpg",
    moviename: "해리포터",
    moviescore: 5,
    moviegenre: "Fantasy",
    movietime: "3시간 42분",
  },
];
