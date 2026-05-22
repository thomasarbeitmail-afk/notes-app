export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    if(!id) throw createError({statusCode: 400, message:'id manquant'})

    const body = await readBody(event)

    const note = await prisma.note.update({
        where: {id},
        data: {
            title: body.title,
            content: body.content,
            archived: body.archived
        }
    })
    return note;
})