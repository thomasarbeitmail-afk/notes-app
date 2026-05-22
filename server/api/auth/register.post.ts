import bcrypt from 'bcryptjs'
import {z} from 'zod';

const registerSchema = z.object({
    email: z.email('Email invalide'),
    password: z.string().min(8, 'Le mot de passe foit faire au moins 8 caractères')
})

export default defineEventHandler(async(event) => {
    const body = await readBody(event)
    const result = registerSchema.safeParse(body);

    if(!result.success) {
        throw createError({
        statusCode: 400,
        message: result.error.issues[0]?.message ?? 'Données invalides'
        })
    }

    const existing = await prisma.user.findUnique({
        where: {email: result.data.email}
    })

    if (existing) {
        throw createError({statusCode: 409, message: 'Email déjà utilisé'})
    }

    const hashedPassword = await bcrypt.hash(result.data.password, 12)

    const user = await prisma.user.create({
        data: {
            email: result.data.email,
            password: hashedPassword
        }
    })

    await setUserSession(event, {
        user: {id: user.id, email: user.email}
    })

    return {id: user.id, email: user.email}
})