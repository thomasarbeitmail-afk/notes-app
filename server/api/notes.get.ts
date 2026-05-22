export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)
    if (!session.user) {
        throw createError({statusCode: 400, message: 'Non authentifié'})
    }

    const { search, tagId, archived} = getQuery(event);

    const notes = await prisma.note.findMany({
        where: {
            userId: session.user.id,
            ...(archived ? {archived: archived === true} : {archived: false}),
            ...(search ? {
                OR : [
                    {title: { contains: search as string, mode : 'insensitive'}},
                    {content: {contains: search as string, mode : 'insensitive'}},
                ]
            }: {}),
            ...(tagId ? {
                noteTags: { some : {tagId: tagId as string}}
            }: {})
        },
        orderBy: {updatedAt: 'desc'},
        include : {
            noteTags: {
                include: {tag:true}
            }
        }
    })
    
    return notes.map(note => ({
    ...note,
    tags: note.noteTags.map(nt => nt.tag)
  }))
})