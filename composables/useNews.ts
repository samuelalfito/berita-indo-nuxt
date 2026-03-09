import type { NewsResponse } from '~/types/news'

export const useNews = () => {
  const proxyBase = '/api/news'

  const fetchNews = async (source: string, category?: string) => {
    try {
      let endpoint = `${proxyBase}/${source}`
      if (category) {
        endpoint += `/${category}`
      }

      const { data, error } = await useFetch<NewsResponse>(endpoint, {
        key: `news-${source}-${category || 'all'}`,
        timeout: 10000
      })

      if (error.value) {
        console.error('Error fetching news:', error.value)
        return {
          success: false,
          data: null,
          error: error.value
        }
      }

      return {
        success: true,
        data: data.value,
        error: null
      }
    } catch (err) {
      console.error('Unexpected error:', err)
      return {
        success: false,
        data: null,
        error: err
      }
    }
  }

  const useNewsData = (source: string, category: Ref<string> | string = '') => {
    return useFetch<NewsResponse>(
      () => {
        const cat = isRef(category) ? category.value : category
        let endpoint = `${proxyBase}/${source}`
        if (cat) endpoint += `/${cat}`
        return endpoint
      },
      {
        watch: [isRef(category) ? category : ref(category)]
      }
    )
  }

  return {
    fetchNews,
    useNewsData
  }
}
