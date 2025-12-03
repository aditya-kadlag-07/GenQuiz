export const BASE_URL = "http://localhost:8080"; // your backend base URL

export const getAuthHeaders = () => {
  const token = localStorage.getItem("jwtToken");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// Example protected API call
export const testProtectedAPI = async () => {
  const response = await fetch(`${BASE_URL}/user/protected`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) throw new Error("Unauthorized");
  return await response.text();
};
