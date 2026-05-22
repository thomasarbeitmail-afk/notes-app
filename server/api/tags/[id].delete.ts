export default defineEventHandler(async(event) => {
    const id = getRouterParam(event, 'id');
    if(!id) throw createError({statusCode: 400, message:'id manquant'})
        
    await prisma.tag.delete({where: {id}});

    return { success: true }
})