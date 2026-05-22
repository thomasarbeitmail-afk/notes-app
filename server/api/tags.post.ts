import {z} from 'zod';

const tagSchema = z.object({
    name: z.string().min(1, 'Le nom est requis').max(50)
})

export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)
    if (!session.user) throw createError({ statusCode: 401, message: 'Non authentifié' })

    const body = await readBody(event)
    const result = tagSchema.safeParse(body);

    if(!result.success) {
        throw createError({
        statusCode: 400,
        message: result.error.issues[0]?.message ?? 'Données invalides'
        })
    }

    const tag = await prisma.tag.create({
        data: {
            name: result.data.name,
            userId: session.user.id
        }
    })

    return tag
})