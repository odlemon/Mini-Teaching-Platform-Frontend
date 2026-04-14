export function applyAuthInterceptor(client, tokenStore) {
  client.interceptors.request.use((config) => {
    const token = tokenStore.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
}
