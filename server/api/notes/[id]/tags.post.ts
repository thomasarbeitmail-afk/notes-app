export default defineEventHandler(async (event) => {
    const noteId = getRouterParam(event, 'id')
    const body = await readBody(event)

    if(!noteId) throw createError({statusCode: 400, message: 'noteId manquant'})

    const noteTag = await prisma.noteTag.create({
        data: {
            noteId,
            tagId: body.tagId
        }
    })

    return noteTag
})