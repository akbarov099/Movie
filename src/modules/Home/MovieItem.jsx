import Clock from "../../assets/icons/clock.svg";
import Star from "../../assets/icons/star.svg";
import { FaRegHeart } from "react-icons/fa";

export const MovieItem = ({ img, name, year, clock, population }) => {
  return (
    <li>
        <img className="movie__img" src={img} alt={name} />
        <div class="movie__item-content">
          <h4 class="content__name">{name}</h4>
          <h5 class="content__year">{year}</h5>
        </div>
        <div class="movie__item-content2">
          <FaRegHeart className="content__icon" />
          <div class="content__info">
            <div class="flex">
              <img src={Clock} alt="Clock" />

              <b>{clock}</b>
            </div>
            <div class="flex">
              <img src={Star} alt="Star" />

              <b>{population}</b>
            </div>
          </div>
        </div>
    </li>
  );
};
