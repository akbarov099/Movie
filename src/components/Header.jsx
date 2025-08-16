import { IoSearchSharp } from "react-icons/io5";
import Logo from "../assets/icons/Logo.svg";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

export const Header = ({ changeLanguage }) => {
  const { t } = useTranslation();

  const HandleLanguageChange = (e) => {
    changeLanguage(e.target.value);
  };

  return (
    <header>
      <div className="container">
        <div className="header__wrapper">
          <img className="header__wrapper-logo" src={Logo} alt="Logo" />

          <div className="header__wrapper-content">
            <IoSearchSharp className="content__search" />
            <hr className="hr"></hr>
            <select onChange={HandleLanguageChange}>
              <option value="en">En</option>
              <option value="ru">Ru</option>
              <option value="uz">Uz</option>
            </select>
           <NavLink to="/login"> 
              <button>{t("siginIn")}</button>
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};
