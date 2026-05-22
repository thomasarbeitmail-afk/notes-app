import bcrypt from "bcryptjs"

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    if (!body.email || !body.password) {
        throw createError({statusCode: 400, message: 'Email et mot de passe requis'})
    }

    const user = await prisma.user.findUnique({
        where: {email: body.email}
    })

    if (!user) {
        throw createError({statusCode: 401, message: 'Email ou mot de passe incorrect'})
    }

    const valid = await bcrypt.compare(body.password, user.password)

    if(!valid) {
        throw createError({statusCode: 401, message: 'Email ou mot de passe incorrect'})
    }

    await setUserSession(event, {
        user: { id: user.id, email: user.email}
    })

    return {
        id: user.id,
        email: user.email
    }
})