'use server'

import { analyzeComments, AnalyzeCommentsInput } from '@/ai/flows/analyze-comments'
import { z } from 'zod'

const actionSchema = z.object({
  comments: z.string(),
  prompt: z.string(),
})

export async function analyzeCommentsAction(formData: FormData) {
  const inputData = {
    comments: formData.get('comments'),
    prompt: formData.get('prompt'),
  }

  const parsed = actionSchema.safeParse(inputData)

  if (!parsed.success) {
    return {
      error: 'Invalid input.',
    }
  }

  try {
    const result = await analyzeComments(parsed.data as AnalyzeCommentsInput)
    return { data: result }
  } catch (e) {
    console.error(e)
    return {
      error: 'An error occurred during analysis.',
    }
  }
}
