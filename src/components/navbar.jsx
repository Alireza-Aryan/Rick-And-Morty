import { HeartIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import Modal from "./Modal";
import { Character } from "./CharacterList";

function navbar({ children }) {
  return (
    <nav className="navbar">
      <Logo />
      {children}
    </nav>
  );
}

export default navbar;

function Logo() {
  return <div className="navbar__logo">LOGO 👽</div>;
}

export function Search({ query, setQuery }) {
  return (
    <div>
      <input
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        type="text"
        className="text-field"
        placeholder="Search ..."
      />
    </div>
  );
}

export function SearchResult({ numOfResult }) {
  return <div className="navbar__result">Found {numOfResult} characters</div>;
}

export function Favourite({ favourites, onDeleteFavourite }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Modal title={"List Of Favourites"} isOpen={isOpen} setIsOpen={setIsOpen}>
        {favourites.map((favItem) => (
          <Character item={favItem} key={favItem.id}>
            <button
              className="icon red"
              onClick={() => onDeleteFavourite(favItem.id)}
            >
              <TrashIcon />
            </button>
          </Character>
        ))}
      </Modal>
      <div className={`${isOpen ? "hide" : "favorites-mobile-sec"}`}>
        <button className="favorites" onClick={() => setIsOpen(true)}>
          <HeartIcon className="heart-icon" />
          <span className="badge">{favourites.length}</span>
        </button>
      </div>
    </>
  );
}
