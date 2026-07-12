const BASE_URL = "https://jsonplaceholder.typicode.com";

//Fetches the full list of users.
export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) {
    throw new Error("Could not load the member list. Please try again.");
  }
  return res.json();
}

//Fetches a single user by id.
export async function getUserById(id) {
  const res = await fetch(`${BASE_URL}/users/${id}`);
  if (!res.ok) {
    throw new Error("Could not load this member record. Please try again.");
  }
  return res.json();
}