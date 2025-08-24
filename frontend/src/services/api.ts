const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    // Add default headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<{ token: string; _id: string; email: string; firstName: string; lastName: string; userType: 'host' | 'user' | 'admin'; isVerified: boolean }> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: any): Promise<{ token: string; _id: string; email: string; firstName: string; lastName: string; userType: 'host' | 'user' | 'admin'; isVerified: boolean }> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getProfile(): Promise<{ _id: string; email: string; firstName: string; lastName: string; userType: string; isVerified: boolean }> {
    return this.request('/auth/profile');
  }

  async updateProfile(userData: any) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Charger endpoints
  async getChargers(filters: any = {}): Promise<Array<{
    _id: string;
    name: string;
    description: string;
    chargerType: string;
    powerOutput: string;
    pricePerHour: string;
    pricePerKWh: string;
    location: {
      address: string;
      city: string;
      state: string;
      coordinates: { lat: number; lng: number };
    };
    host: string;
    isAvailable: boolean;
  }>> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const endpoint = queryParams.toString() ? `/chargers?${queryParams}` : '/chargers';
    return this.request(endpoint);
  }

  async getChargerById(id: string) {
    return this.request(`/chargers/${id}`);
  }

  async createCharger(chargerData: any) {
    return this.request('/chargers', {
      method: 'POST',
      body: JSON.stringify(chargerData),
    });
  }

  async updateCharger(id: string, chargerData: any) {
    return this.request(`/chargers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(chargerData),
    });
  }

  async deleteCharger(id: string) {
    return this.request(`/chargers/${id}`, {
      method: 'DELETE',
    });
  }

  // Booking endpoints
  async createBooking(bookingData: any) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  async getUserBookings() {
    return this.request('/bookings');
  }

  async getHostBookings() {
    return this.request('/bookings/host');
  }

  async updateBookingStatus(id: string, status: string) {
    return this.request(`/bookings/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Payment endpoints
  async verifyPayment(paymentData: any) {
    return this.request('/payments/verify', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }

  async getPaymentDetails(bookingId: string) {
    return this.request(`/payments/${bookingId}`);
  }

  // Health check
  async healthCheck(): Promise<{ status: string; message?: string }> {
    return this.request('/health');
  }
}

export const apiService = new ApiService();
export default apiService;
