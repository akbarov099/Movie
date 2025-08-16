import { useParams } from "react-router-dom";
import { useGet } from "../../hooks/useGet";

export const Single = () => {
  const { id } = useParams();
  const { data, loading, error } = useGet(
    `https://api.themoviedb.org/3/movie/${id}?api_key=a073853ae987a4f2044f6acaab2d4c16&language=en-US`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Xatolik: {error}</p>;

  const imageUrl = `https://image.tmdb.org/t/p/w500/${data?.poster_path}`;

  return (
    <div className="single__movie">
      <img src={imageUrl} alt={data?.title} />
      <h2>{data?.title}</h2>
      <p><strong>Release Date:</strong> {data?.release_date}</p>
      <p><strong>Overview:</strong> {data?.overview}</p>
      <p><strong>Popularity:</strong> {data?.popularity}</p>
      <p><strong>Vote Average:</strong> {data?.vote_average}</p>
      <p><strong>Runtime:</strong> {data?.runtime} minutes</p>
    </div>
  );
};
