import { useState } from "react";
import LangIcon from "../assets/icons/lang-icon.svg";

export const ContentLang = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLangSelect = (lang) => {
    setSelectedLang(lang);
    setIsOpen(false);
  };

  return (
    <div className="content__lang" onClick={toggleDropdown}>
      <img src={LangIcon} alt="lang" />
      <h4>
        {selectedLang}
        <span className="arrow" />
      </h4>
      {isOpen && (
        <ul className="lang-dropdown">
          {["EN", "UZ", "RU"].map((lang) => (
            <li
              key={lang}
              onClick={(e) => {
                e.stopPropagation();
                handleLangSelect(lang);
              }}
              className={lang === selectedLang ? "active" : ""}
            >
              {lang}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
