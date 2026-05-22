export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)
    if (!session.user) throw createError({ statusCode: 401, message: "Non authentifié"})
    
    const id = getRouterParam(event, 'id')
    if (!id) throw createError({statusCode: 400, message: 'Id manquant'})

    const note = await prisma.note.findUnique({where: {id}})
    if(!note || note.userId !== session.user.id) {
        throw createError({ statusCode: 404, message: 'Note introuvable'})
    }

    const updated = await prisma.note.update({
        where: {id},
        data: {archived: !note.archived}
    })

    return updated
})