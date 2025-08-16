// import { useGet } from "../../hooks/useGet";

// export const Test = () => {
//   const { data, loading, error } = useGet(
//     `https://api.themoviedb.org/3/movie/1311031/videos?api_key=a073853ae987a4f2044f6acaab2d4c16&language=en-US`
//   );

//   if (loading, error) return <div>Yuklanmoqda...</div>;

//   console.log(data); // bu yerda endi null bo‘lmaydi

//   return <div>Test</div>;
// };


import { useGet } from "../../hooks/useGet";

export const Test = () => {
  const { data, loading } = useGet(
    `https://api.themoviedb.org/3/movie/1125257/videos?api_key=a073853ae987a4f2044f6acaab2d4c16&language=en-US`
  );

  if (loading) return <div>Yuklanmoqda...</div>;

  if (data?.results?.length) {
    const trailer = data.results.find(
      (video) => video.type === "Trailer" && video.site === "YouTube"
    );

    console.log("Trailer obyekt:", trailer);

    if (trailer) {
      console.log("Trailer URL:", `https://www.youtube.com/watch?v=${trailer.key}`);
    }
  }

  return <div>Test</div>;
};
