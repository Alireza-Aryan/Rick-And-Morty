import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import CharacterList from "./components/CharacterList";
import CharacterDetail from "./components/CharacterDetail";
import { Toaster } from "react-hot-toast";
import { Search, SearchResult } from "./components/navbar";
import { Favourite } from "./components/navbar";
import useCharacters from "./hooks/useCharacters";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const { characters, isloding } = useCharacters(
    query,
    "https://rickandmortyapi.com/api/character/?name",
  );
  const [favourites, setFavourites] = useLocalStorage("FAVOURITES", []);

  const handleDeleteFavourite = (id) => {
    setFavourites(favourites.filter((item) => item.id !== id));
  };

  const handleSelectCharacter = (id) => {
    return setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleAddFavourite = (character) => {
    setFavourites((prevFav) => [...prevFav, character]);
  };

  const isAddFavourites = favourites
    .map((favItem) => favItem.id)
    .includes(selectedId);

  const handleRemoveFavourite = () => {
    setFavourites(favourites.filter((favItem) => favItem.id !== selectedId));
  };

  return (
    <div className="app">
      <Toaster />
      <Navbar>
        <Search query={query} setQuery={setQuery} />
        <SearchResult numOfResult={characters.length} />
        <Favourite
          favourites={favourites}
          onDeleteFavourite={handleDeleteFavourite}
        />
      </Navbar>
      <div className="main">
        <CharacterList
          isloding={isloding}
          characters={characters}
          onSelectedCharachter={handleSelectCharacter}
          selectedId={selectedId}
        />
        <CharacterDetail
          selectedId={selectedId}
          onAddFavourite={handleAddFavourite}
          isAddFavourites={isAddFavourites}
          onRemoveFavourite={handleRemoveFavourite}
        />
      </div>
    </div>
  );
}

export default App;
