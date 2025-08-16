import { useState } from "react";
import { MovieItem } from "./MovieItem";
import Pagination from "@mui/material/Pagination";
import { useGet } from "../../hooks/useGet";
import { useTranslation } from "react-i18next";

export const Movie = () => {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useGet(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=a073853ae987a4f2044f6acaab2d4c16&language=en-US&page=${page}`
  );
  

  console.log(data);
  

  const { t } = useTranslation();

  return (
    <section className="movie">
      <div className="container">
        <div className="movie__wrapper">
          <div className="movie__head">
            <h3>{t("onlineStreaming")}</h3>
            <h2>Populare</h2>
          </div>

          <ul className="movie__card">
            {loading && (
              <li className="movie__loading">
                <p>Loading...</p>
              </li>
            )}

            {error && (
              <li className="movie__error">
                <p>Xatolik: {error}</p>
              </li>
            )}

            {!loading &&
              !error &&
              data?.results?.map((item) => {
                const imageUrl = `https://image.tmdb.org/t/p/w500/${item.poster_path}`;
                return (
                  <MovieItem
                    key={item.id}
                    id={item.id}
                    img={imageUrl}
                    name={item.title}
                    year={item.release_date}
                    clock={"130 min"}
                    population={item.vote_average}
                  />
                );
              })}
          </ul>

          <div className="pagination">
            <Pagination
              count={data?.total_pages || 10}
              page={page}
              onChange={(event, value) => setPage(value)}
              variant="outlined"
              shape="rounded"
              sx={{
                "& .MuiPaginationItem-root": {
                  color: "#CCFF00",
                  backgroundColor: "#454545",
                },
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
