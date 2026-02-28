function getMovies() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const movies = [
        {id:1, title:"InceptiOn", genre: "Sci-Fi", watched: false, releaseYear: 2010},
        {id:2, title:"The WhAle", genre: "Drama", watched: true, releaseYear: 2022},
        {id:3, title:"ThE Shinning", genre: "Terror", watched: false, releaseYear: 1980},
        {id:4, title:"AmAdeUs", genre: "Drama", watched: false, releaseYear: 1984},
        {id:5, title:"ThEre WilL Be blooD", genre: "Drama", watched: true, releaseYear: 2007}
      ];
      resolve(movies);
    }, 1500);
  });
}

function normalizeTitle(title) {
  return title
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

async function initApp() {
  try {
    const rawMovies = await getMovies();

    const movies = rawMovies.map(movie => ({
      ...movie,
      title: normalizeTitle(movie.title),
      type: movie.releaseYear < 2000 ? "Classic" : "Modern"
    }));

    document.getElementById("status").textContent = movies.length + " películas cargadas.";

    const container = document.getElementById("movie-container");

    movies.forEach(movie => {
      const card = document.createElement("div");
      card.classList.add("card");
      if (movie.watched) card.classList.add("watched");

      card.innerHTML =
        "<h3>" + movie.title + "</h3>" +
        "<p><strong>Género:</strong> " + movie.genre + "</p>" +
        "<p><strong>Año:</strong> " + movie.releaseYear + "</p>" +
        "<p><strong>Tipo:</strong> " + movie.type + "</p>" +
        "<p class='vista'><strong>Vista:</strong> " + (movie.watched ? "Sí" : "No") + "</p>" +
        "<button " + (movie.watched ? "disabled" : "") + ">" +
        (movie.watched ? "Ya vista" : "Marcar como vista") +
        "</button>";

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        movie.watched = true;
        card.classList.add("watched");
        card.querySelector("h3").innerHTML = movie.title; 
        card.querySelector(".vista").innerHTML = "<strong>Vista:</strong> Sí";
        btn.textContent = "Ya vista";
        btn.disabled = true;
    });

      container.appendChild(card);
    });

  } catch (error) {
    document.getElementById("status").textContent = "Error al cargar las películas: " + error.message;
  }
}

initApp();