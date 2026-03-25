// =======================================
// 🎬 Movie Watchlist (Dynamic List)
// app.js - Student Task File
// =======================================

// Use ONLY document.getElementById and innerHTML for DOM updates.
// All movies are displayed using JS — no <li> elements exist initially.

// Global array to store movies:
// Each entry is { title: "...", year: number }
var movies = [];

function addMovie(e) {

  // TODO 1: Prevent page reload using e.preventDefault()
  e.preventDefault();


  // TODO 2: Read values:
  // title from #movieTitle
  // year from #movieYear
  const t = document.getElementById("movieTitle").value.trim();
  const y = parseInt(document.getElementById("movieYear").value.trim());



  // TODO 3: Validate:
  // If title is empty OR year is empty:
  //   Show inside #err-msg:
  //   "⚠️ Please enter movie title and year"
  //   Clear movie-list and count display only on first invalid submit.
  //   return;

  const msg=document.getElementById("err-msg");
  msg.textContent="";

  if(!t||!y)
  {
    msg.textContent="⚠️ Please enter movie title and year";
    return;
  }


  // TODO 4: Add valid movie to array:
  // movies.push({ title: ..., year: ... });
  movies.push({title:t, year:y});


  // TODO 5: Build the list HTML string:
  // Use this exact structure:
  // <li>
  //   <span>Inception (2010)</span>
  //   <button onclick="removeMovie('Inception')">Remove</button>
  // </li>
  //
  // Use a normal for-loop to build the HTML for all movies.


  // TODO 8: Clear input fields (.value = "")
  // Clear error message as well.

  renderMovies();

  document.getElementById("movieTitle").value="";
  document.getElementById("movieYear").value="";
  document.getElementById("err-msg").textContent="";

}


// =======================================
// Remove a specific movie from the list
// =======================================
function removeMovie(title) {

  // TODO 1: Loop through movies array
  // TODO 2: If movie title matches parameter, remove it using splice()
  // TODO 3: Refresh the list by calling renderMovies()
  for(let j=0; j<movies.length; j++)
  {
    if(movies[j].title===title)
    {
      movies.splice(j,1);
      break;
    }
  }
  renderMovies();
}


// =======================================
// Render all movies (used after add/remove)
// =======================================
function renderMovies() {

  // TODO 1: Build the list again (same HTML structure as in addMovie)
  // TODO 2: Update #movie-list with innerHTML
  // TODO 3: Update #count with total number of movies

  let html="";
  for(let i=0; i<movies.length; i++)
  {
    html+=`<li>
     <span>${movies[i].title} (${movies[i].year})</span>
     <button onclick="removeMovie('${movies[i].title}')">Remove</button>
   </li>`;
  }

  // TODO 6: Insert the full list into:
  document.getElementById("movie-list").innerHTML = html;


  // TODO 7: Compute total movies and show in #count:
  // Example:
  // Total Movies: 3
  document.getElementById("count").innerHTML = `Total Movies: ${movies.length}`;


}