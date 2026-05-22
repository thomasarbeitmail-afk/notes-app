export default defineEventHandler(async(event) => {
    const id = getRouterParam(event, 'id')
    if(!id) throw createError({statusCode: 400, message:'id manquant'});

    const tag = await prisma.tag.findUnique({where:{id} })
    if (!tag) throw createError({statusCode: 404, message: 'Tag introuvable'})
    return tag
})