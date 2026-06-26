export const login = async (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Login attempt:", { username, password });
      if (username === "admin" && password === "password") {
        resolve({ token: "fake-jwt-token" });
      } else {
        reject(new Error("Invalid username or password"));
      }
    }, 1000);
  });
};
