import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { createTranscription } from '../repositories/transcriptions.ts'
import { createTranscriptionBodySchema } from '../schemas/transcription.ts'
import { extractYoutubeId } from '../utils/extract-youtube-id.ts'

export async function transcriptionRoutes(app: FastifyInstance) {
  const typedApp = app.withTypeProvider<ZodTypeProvider>()

  typedApp.post(
    '/api/v1/video/transcription',
    { schema: { body: createTranscriptionBodySchema } },
    async (request, reply) => {
      const { url } = request.body

      const transcription = createTranscription(
        url,
        extractYoutubeId(url),
        request.user.id,
      )

      return reply.status(201).send({
        message: 'Transcription created successfully',
        transcription,
        user: request.user,
      })
    },
  )
}
