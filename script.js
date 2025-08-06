// Create an empty list to store movies
let movies = [];

// This function adds a movie to the list
function addMovie() {
  const input = document.getElementById("movieInput"); // get the input box
  const title = input.value.trim(); // get the text and remove extra spaces

  // Only add if the input is not empty
  if (title !== "") {
    movies.push(title);       // add movie to the list
    input.value = "";         // clear the input box
    alert("Movie added!");    // let the user know it worked
  } else {
    alert("Please enter a movie title."); // show message if input is empty
  }
}

// This function shows the movie list on the page
function displayMovies() {
  const list = document.getElementById("movieList"); // get the list area
  list.innerHTML = ""; // clear any old movie titles

  // Go through each movie and add it to the list
  movies.forEach(movie => {
    const li = document.createElement("li"); // make a new list item
    li.textContent = movie;                  // put the movie name in it
    list.appendChild(li);                    // add it to the list on the page
  });
}

// This function clears the movie list
function resetMovies() {
  movies = []; // empty the list
  document.getElementById("movieList").innerHTML = ""; // clear it from the page
  alert("Movie list has been reset."); // let the user know
}
