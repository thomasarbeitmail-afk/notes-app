export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    if(!id) throw createError({statusCode: 400, message:'id manquant'})
    
    const note = await prisma.note.findUnique({
        where: {id}
    })
    if (!note) throw createError({ statusCode: 404, message: 'Note introuvable'})
    return note;
})