const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const API_KEY = import.meta.env.VITE_GROQ_API_KEY

export async function analizarInventario(productos) {
  const prompt = `Eres un experto en gestión de inventarios para pequeñas empresas latinoamericanas.
Analiza este inventario y responde en español con formato claro usando emojis:

1. 🚨 Productos críticos que necesitan reorden urgente
2. 📦 Productos con exceso de stock
3. 💰 Valor total del inventario
4. 💡 3 recomendaciones concretas de optimización
5. 📊 Resumen ejecutivo en 2 líneas

INVENTARIO:
${JSON.stringify(productos, null, 2)}`

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    throw new Error('No se pudo conectar con la IA. Verifica tu API key de Groq.')
  }
}
