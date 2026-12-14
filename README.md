# Rick and Morty Character Explorer

An interactive character explorer built with React, allowing users to search for Rick and Morty characters, explore their details, view episode lists, and manage their favorite characters.

## Features

- **Character Search:** Search for characters by name using the Rick and Morty API.
- **Character Details:** View character images, names, status, species, gender, and last known location.
- **Episode List:** Explore episodes featuring the selected character.
- **Episode Sorting:** Sort episodes by air-related creation date in ascending or descending order.
- **Favorites Management:** Add or remove characters from your favorites list.
- **Persistent Favorites:** Save favorite characters in Local Storage so they remain available after refreshing the page.
- **Search Results:** Display the number of characters matching the search.
- **Loading States:** Show loading indicators while fetching data.
- **Error Notifications:** Display API errors using React Hot Toast.

## Tech Stack

- React
- JavaScript (ES6+)
- Axios
- React Hooks
- Custom Hooks
- Local Storage
- Rick and Morty API
- Heroicons
- React Hot Toast

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-folder>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## API

This project uses the public [Rick and Morty API](https://rickandmortyapi.com/) to retrieve character and episode information.

## Project Structure

```text
src/
├── components/
│   ├── CharacterDetail.jsx
│   ├── CharacterList.jsx
│   ├── Loader.jsx
│   ├── Modal.jsx
│   └── navbar.jsx
├── hooks/
│   ├── useCharacters.js
│   └── useLocalStorage.js
├── data/
│   └── data.js
├── App.jsx
└── App.css
```

## Notes

- Favorite characters are stored in the browser's Local Storage.
- Character and episode information is fetched from the Rick and Morty API.
- An internet connection is required to retrieve API data.

## License

This project is for educational and portfolio purposes.
