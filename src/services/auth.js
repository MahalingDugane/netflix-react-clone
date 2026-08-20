// ==============================
// GET CURRENT USER
// ==============================

export function getCurrentUser() {
  const user = localStorage.getItem("netflixUser");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}


// ==============================
// REGISTER
// ==============================

export function registerUser(name, email, password) {
  const users = JSON.parse(
    localStorage.getItem("netflixUsers") || "[]"
  );

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
  };

  users.push(newUser);

  localStorage.setItem(
    "netflixUsers",
    JSON.stringify(users)
  );

  localStorage.setItem(
    "netflixUser",
    JSON.stringify({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    })
  );

  return newUser;
}


// ==============================
// LOGIN
// ==============================

export function loginUser(email, password) {
  const users = JSON.parse(
    localStorage.getItem("netflixUsers") || "[]"
  );

  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const loggedInUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  localStorage.setItem(
    "netflixUser",
    JSON.stringify(loggedInUser)
  );

  return loggedInUser;
}


// ==============================
// LOGOUT
// ==============================

export function logoutUser() {
  localStorage.removeItem("netflixUser");
}


// ==============================
// CHECK LOGIN
// ==============================

export function isLoggedIn() {
  return Boolean(
    localStorage.getItem("netflixUser")
  );
}