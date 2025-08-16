import Rating from "@mui/material/Rating";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FaPlay } from "react-icons/fa6";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useGet } from "../../hooks/useGet";

export const Hero = () => {
  const { data, loading, error } = useGet(
    "https://api.themoviedb.org/3/trending/movie/day?api_key=a073853ae987a4f2044f6acaab2d4c16"
  );

  return (
    <>
      <section className="hero">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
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
              const imageUrl = `https://image.tmdb.org/t/p/w500/${item.backdrop_path}`;
              return (
                <SwiperSlide>
                  <div
                    className="hero__swiper"
                    style={{ backgroundImage: `url(${imageUrl})` }}
                  >
                    <div className="container">
                      <div className="hero__wrapper">
                        <h3>{item.title}</h3>
                        <h2>{item.overview}</h2>
                        <h4>{item.release_date}</h4>
                        <Rating
                          name="customized-10"
                          defaultValue={item.vote_average / 2}
                          precision={0.1}
                          max={7}
                        />

                        <button>
                          <FaPlay /> PLAY NOW
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
        </Swiper>
      </section>
      <div className="up"></div>
    </>
  );
};
