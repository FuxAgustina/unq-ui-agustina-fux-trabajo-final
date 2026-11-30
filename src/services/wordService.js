const API_URL = import.meta.env.VITE_API_URL;

export async function wordExists(word) {
  if (!API_URL) {
    throw new Error("Falta configurar VITE_API_URL en el archivo .env.");
  }

  const response = await fetch(
    `${API_URL}/api/validate?word=${encodeURIComponent(word)}`,
  );

  if (!response.ok) {
    throw new Error("No se pudo validar la palabra.");
  }

  const data = await response.json();

  return data.exists;
}
