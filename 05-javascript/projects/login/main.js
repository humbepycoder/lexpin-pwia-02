/**
 * Retrieves the list of users from localStorage.
 * @returns {Array} An array of user objects stored in localStorage.
 */
export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

/**
 * Stores the provided array of user objects in localStorage.
 * @param {Array} users An array of user objects to be stored in localStorage.
 */
export const setUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));

/**
 * Retrieves the username of the currently logged-in user from the cookies.
 * @returns {string|null} The username of the currently logged-in user, or null if no user is logged in.
 */
export const getCurrentUser = () => {
  const currentUser = document.cookie
    .split("; ")
    .find((row) => row.startsWith("currentUser="))
    ?.split("=")[1];
  return currentUser;
};

/**
 * Sets the username of the currently logged-in user in the cookies.
 * @param {string} username The username of the currently logged-in user
 */
export const setCurrentUser = (username) => {
  document.cookie = `currentUser=${username}; path=/`;
};

/**
 * Checks if a given username is already registered.
 * @param {string} username The username to check for registration.
 * @returns {boolean} Returns true if the username is already registered, false otherwise.
 */
export const isRegistered = (username) =>
  getUsers().some((user) => user.username === username);

/**
 * Registers a new user with the provided username and password.
 * @param {string} username The username to register.
 * @param {string} password The password for the new user.
 * @returns {string} A message indicating the result of the registration attempt.
 */
export const register = (username, password) => {
  if (isRegistered(username)) {
    return "Username is already registered.";
  }

  const users = getUsers();
  users.push({ username, password });
  setUsers(users);
  return "Registration successful.";
};

export const login = (username, password) => {
  const users = getUsers();
  const user = users.find(
    (user) => user.username === username && user.password === password,
  );

  if (user) {
    setCurrentUser(user.username);
    return "Login successful.";
  } else {
    return "Invalid username or password.";
  }
};

export const logout = () => {
  document.cookie = "currentUser=; path=/;";
  window.location.href = "./login.html";
};

const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const logoutButton = document.getElementById("logout-button");

if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const message = register(username, password);

    const messageElement = document.createElement("p");
    messageElement.textContent = message;
    registerForm.appendChild(messageElement);

    registerForm.reset();

    setTimeout(() => {
      registerForm.removeChild(messageElement);
    }, 3000);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const message = login(username, password);

    const messageElement = document.createElement("p");
    messageElement.textContent = message;
    loginForm.appendChild(messageElement);

    setTimeout(() => {
      loginForm.removeChild(messageElement);

      if (getCurrentUser() === username) {
        window.location.href = "./home.html";
      }
    }, 3000);
  });
}

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    logout();
  });
}
