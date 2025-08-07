import { connectDB } from '@/lib/mongo'
import Quiz from '@/model/Quiz'

export async function POST(req) {
  try {
    await connectDB()
    const body = await req.json()
    
    // Save to MongoDB
    const quiz = await Quiz.create(body)

    return Response.json({ success: true, data: quiz })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
