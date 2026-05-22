export default defineEventHandler(() => {
    return {
        message: 'Hello depuis le backend !',
        timestamp: new Date().toISOString()
    }
})