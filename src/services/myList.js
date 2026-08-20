// ==============================
// GET MY LIST
// ==============================

export function getMyList() {

  const savedMovies =
    localStorage.getItem("myList");

  if (!savedMovies) {
    return [];
  }

  return JSON.parse(savedMovies);

}


// ==============================
// ADD TO MY LIST
// ==============================

export function addToMyList(movie) {

  const currentList = getMyList();

  const alreadyExists = currentList.some(
    (item) => item.id === movie.id
  );

  if (alreadyExists) {
    return currentList;
  }

  const newList = [
    ...currentList,
    movie
  ];

  localStorage.setItem(
    "myList",
    JSON.stringify(newList)
  );

  return newList;

}


// ==============================
// REMOVE FROM MY LIST
// ==============================

export function removeFromMyList(movieId) {

  const currentList = getMyList();

  const newList = currentList.filter(
    (movie) => movie.id !== movieId
  );

  localStorage.setItem(
    "myList",
    JSON.stringify(newList)
  );

  return newList;

}