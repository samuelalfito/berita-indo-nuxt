export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path')
  const { apiBase } = useRuntimeConfig()

  const url = `${apiBase}/api/${path}`

  try {
    const response = await $fetch(url)
    return response
  } catch (error: any) {
    throw createError({
      statusCode: error?.statusCode || 500,
      message: error?.message || 'Failed to fetch news'
    })
  }
})
