export default defineEventHandler(async (event) => {
    const protectedRoutes = ['/api/notes', 'api/tags']
    const path = getRequestURL(event).pathname

    const isProtected = protectedRoutes.some(route => path.startsWith(route))

    if (isProtected) {
        const session = await getUserSession(event)
        if (!session.user) {
            throw createError({statusCode: 401, message: 'Non authentifié'})
        }
    }
})