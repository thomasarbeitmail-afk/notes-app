export default defineEventHandler(async () => {
  const user = await prisma.user.create({
    data: {
      email: 'test@test.com',
      password: 'temp-password'
    }
  })
  return user
})