
const API_BASE_URL =
  "http://localhost/little-learners/little-learners-api";

export const getModules = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/modules/get-modules.php`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch modules");
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
