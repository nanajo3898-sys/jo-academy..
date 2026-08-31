import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function generateExamQuestions(subject: string, count: number, level: string) {
  const prompt = `Generate ${count} multiple choice questions about ${subject} for ${level} level. Return ONLY a JSON array with no markdown formatting. Each object must have: question_text (string), options (array of 4 strings), correct_answer (string, must match one option), explanation (string). Make questions in Arabic if subject is Arabic, otherwise English.`

  const chat = await groq.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'llama-3.1-70b-versatile',
    temperature: 0.7,
  })

  const content = chat.choices[0]?.message?.content || '[]'
  try {
    const clean = content.replace(/```json/g, '').replace(/```/g, '').trim()
    return JSON.parse(clean)
  } catch {
    return []
  }
}
