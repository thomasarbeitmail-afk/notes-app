export default defineEventHandler(async (event) => {
    const noteId = getRouterParam(event, 'id')
    const tagId = getRouterParam(event, 'tagId')

    if(!noteId) throw createError({statusCode: 400, message: 'noteId manquant'})
    if(!tagId) throw createError({statusCode: 400, message: 'tagId manquant'})

    await prisma.noteTag.delete({
        where: {
            noteId_tagId: {noteId, tagId}
        }
    })

    return {success: true};
})