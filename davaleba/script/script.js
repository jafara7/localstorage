const form = document.getElementById("submit");
const input1 = document.getElementById("name");
const input2 = document.getElementById("year");
const movieList = document.getElementById("movie-list");

let movies = JSON.parse(localStorage.getItem("movies")) || [];

function renderMovies() {
  movieList.innerHTML = "";

  movies.forEach((movie) => {
    const li = document.createElement("li");
    li.className = "movie-item";
    li.textContent = `${movie.name} (${movie.year})`;
    movieList.appendChild(li);
  });
}

form.addEventListener("submit", function (event) {
  const user = {
    name: input1.value,
    year: input2.value,
  };
  movies.push(user);
  event.preventDefault();
  localStorage.setItem("movies", JSON.stringify(movies));

  renderMovies();

  console.log(movies);
});
