export function applyErrorInterceptor(client) {
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const code = error.response?.data?.error?.code ?? 'UNKNOWN_ERROR'
      const rawMessage = error.response?.data?.error?.message ?? error.message ?? 'Something went wrong'
      const apiError = {
        code,
        message: rawMessage,
        status: error.response?.status ?? 0
      }
      return Promise.reject(apiError)
    }
  )
}
