const BASE_URL = import.meta.env.VITE_API_URL

export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
  if (!response.ok) {
    const error = new Error(`Serveren svarede med fejl ${response.status}. Prøv igen.`)
      console.log('Backend fejl:', error)
    error.status = response.status
    throw error
  }
  if (response.status === 204) return null

return response.json()
}



export function formatDate(value) {
  if (!value) return ''

  // Hvis datoen kommer som [år, måned, dag]
  if (Array.isArray(value)) {
    const [year, month, day] = value
    value = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  return new Date(`${value}T12:00:00`).toLocaleDateString('da-DK')
}