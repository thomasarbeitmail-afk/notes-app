import {z} from 'zod';

const noteSchema = z.object({
  title: z.string().min(1, 'Le titre est requis').max(255),
  content: z.string().optional().default('')
})


export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session.user) throw createError({ statusCode: 401, message: 'Non authentifié' })

  const body = await readBody(event)
  const result = noteSchema.safeParse(body);

  if(!result.success) {
    throw createError({
      statusCode: 400,
      message: result.error.issues[0]?.message ?? 'Données invalides'
    })
  }

  const note = await prisma.note.create({
    data: {
      title: result.data.title,
      content: result.data.content,
      userId: session.user.id
    }
  })

  return note
})