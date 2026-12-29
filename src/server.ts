import fastify from 'fastify'
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { transcriptionRoutes } from './routes/transcription.ts'
import type { UserPayload } from './types/fastify.d.ts'

const app = fastify()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler((error, _, reply) => {
  if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.status(400).send({
      message: 'Validation error',
      issues: error.validation,
    })
  }

  return reply.status(500).send({message: 'Internal Server Error'})
})

app.decorateRequest<UserPayload>('user', undefined as unknown as UserPayload)

app.addHook('preHandler', async (request) => {
  request.user = {
    id: 'user-/001',
    name: 'Mock User',
    email: 'mock@example.com',
  }
})

app.register(transcriptionRoutes)

const port = process.env.PORT ? Number(process.env.PORT) : 3000

app
  .listen({ port, host: '0.0.0.0' })
  .then(() => {
    console.log(`Server running on http://localhost:${port}`)
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
