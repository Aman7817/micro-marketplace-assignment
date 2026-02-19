import type { AuthResponse, Product, ProductsResponse, User, ApiResponse, LoginCredentials, RegisterCredentials, ProductFilters } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const config: RequestInit = {
      ...options,
      headers
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth APIs
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.request<{ user: User }>('/auth/me');
    return response.data.user;
  }

  // Product APIs
  async getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });

    const queryString = params.toString();
    const endpoint = queryString ? `/products?${queryString}` : '/products';
    
    const response = await this.request<ProductsResponse>(endpoint);
    return response.data;
  }

  async getProduct(id: string): Promise<Product> {
    const response = await this.request<{ product: Product }>(`/products/${id}`);
    return response.data.product;
  }

  async createProduct(productData: Partial<Product>): Promise<Product> {
    const response = await this.request<{ product: Product }>('/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    });
    return response.data.product;
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    const response = await this.request<{ product: Product }>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    });
    return response.data.product;
  }

  async deleteProduct(id: string): Promise<void> {
    await this.request<void>(`/products/${id}`, {
      method: 'DELETE'
    });
  }

  // Favorite APIs
  async getFavorites(page: number = 1, limit: number = 10): Promise<ProductsResponse> {
    const response = await this.request<ProductsResponse>(`/favorites?page=${page}&limit=${limit}`);
    return response.data;
  }

  async addFavorite(productId: string): Promise<void> {
    await this.request<void>('/favorites', {
      method: 'POST',
      body: JSON.stringify({ productId })
    });
  }

  async removeFavorite(productId: string): Promise<void> {
    await this.request<void>(`/favorites/${productId}`, {
      method: 'DELETE'
    });
  }

  async checkFavorite(productId: string): Promise<boolean> {
    const response = await this.request<{ isFavorite: boolean }>(`/favorites/check/${productId}`);
    return response.data.isFavorite;
  }
}

export const api = new ApiService();
