export const API_URLS = {
  // Products API
  getAllProducts: 'https://api.escuelajs.co/api/v1/products',
  getProductById: (id: number) => `https://api.escuelajs.co/api/v1/products/${id}`,

  // بيبعت الـ search term في الـ URL كـ query parameter.
  searchProducts: (title: string) => `https://api.escuelajs.co/api/v1/products/?title=${title}`,  

  // Auth API
  login: 'https://api.escuelajs.co/api/v1/auth/login',
};