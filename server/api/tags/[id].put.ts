export default defineEventHandler(async(event) => {
    const id = getRouterParam(event, 'id')
    const body = await readBody(event);
    if(!id) throw createError({statusCode: 400, message:'id manquant'})

    const tag = await prisma.tag.update({
        where : {id},
        data : {
            name: body.name
        }
    })
    return tag;
})