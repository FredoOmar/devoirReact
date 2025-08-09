import React from './app';
import './src/style.css';

const marvelMovies = [
  {
    id: 1,
    title: "Iron Man",
    image: "iron-man.jpg",
    summary: "Tony Stark crée une armure high-tech après être capturé en Afghanistan."
  },
  {
    id: 2,
    title: "Avengers",
    image: "avengers.jpg", 
    summary: "Les héros s'unissent pour stopper l'invasion de Loki."
  },
  {
    id: 3,
    title: "Black Panther",
    image: "black-panther.jpg",
    summary: "T'Challa devient roi du Wakanda et défend son peuple."
  }
];

function App() {
  return (
    <div className="app">
      <h1>Films Marvel</h1>
      <div className="movies">
        {marvelMovies.map(movie => (
          <div key={movie.id} className="movie">
            <img src={`/images/${movie.image}`} alt={movie.title} />
            <h2>{movie.title}</h2>
            <p>{movie.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;