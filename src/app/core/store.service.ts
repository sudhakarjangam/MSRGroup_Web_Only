import { firstValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Cart, Category, Dashboard, Keyword, Product, ProductReviewsPage, ProductReview, ProductSizeVariant, CheckoutAddress, Order, RazorpayCheckout, ShiprocketPickupLocation, ShiprocketSettings, ShiprocketTestShipment } from './models';

type ProductWrite = Omit<Partial<Product>, 'sizeVariants'> & {
  sizeVariants?: Array<Partial<ProductSizeVariant> & { keywordIds?: string[] }>;
};

@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly api = `${environment.apiBaseUrl}/api`;
  constructor(private http: HttpClient) {}
  products(search = '', categoryId = '', pageSize = 100, page = 1) { const params: Record<string, string> = { pageSize: String(pageSize), page: String(page) }; if (search) params['search'] = search; if (categoryId) params['categoryId'] = categoryId; return this.http.get<{items: Product[]; total: number}>(`${this.api}/products`, { params }); }
  product(id: string) { return this.http.get<Product>(`${this.api}/products/${id}`); }
  productReviews(id: string, page = 1, pageSize = 5) { return this.http.get<ProductReviewsPage>(`${this.api}/products/${id}/reviews`, { params: { page: String(page), pageSize: String(pageSize) } }); }
  saveProductReview(id: string, review: { rating: number; comment: string }) { return this.http.put<ProductReview>(`${this.api}/products/${id}/reviews/mine`, review); }
  keywords() { return this.http.get<Keyword[]>(`${this.api}/keywords`); }
  createKeyword(name: string) { return this.http.post<Keyword>(`${this.api}/keywords`, { name }); }
  deleteKeyword(id: string) { return this.http.delete<void>(`${this.api}/keywords/${id}`); }
  categories() { return this.http.get<Category[]>(`${this.api}/categories`); }
  adminCategories() { return this.http.get<Category[]>(`${this.api}/categories/admin`); }
  createProduct(data: ProductWrite) { return this.http.post<Product>(`${this.api}/products`, data); }
  updateProduct(id: string, data: ProductWrite) { return this.http.put<Product>(`${this.api}/products/${id}`, data); }
  deleteProduct(id: string) { return this.http.delete<void>(`${this.api}/products/${id}`); }
  createCategory(data: Partial<Category>) { return this.http.post<Category>(`${this.api}/categories`, data); }
  updateCategory(id: string, data: Partial<Category>) { return this.http.put<Category>(`${this.api}/categories/${id}`, data); }
  deleteCategory(id: string) { return this.http.delete<void>(`${this.api}/categories/${id}`); }
  dashboard() { return this.http.get<Dashboard>(`${this.api}/admin/dashboard`); }
  cart() { return this.http.get<Cart>(`${this.api}/cart`); }
  addToCart(productId: string, sizeVariantId: string, quantity = 1) { return this.http.post<Cart>(`${this.api}/cart/items`, { productId, sizeVariantId, quantity }); }
  updateCart(productId: string, sizeVariantId: string, quantity: number) { return this.http.put<Cart>(`${this.api}/cart/items/${productId}/${sizeVariantId}`, { quantity }); }
  removeFromCart(productId: string, sizeVariantId: string) { return this.http.delete<Cart>(`${this.api}/cart/items/${productId}/${sizeVariantId}`); }
  createRazorpayCheckout(data: CheckoutAddress) { return this.http.post<RazorpayCheckout>(`${this.api}/checkout/razorpay`, data); }
  createCodOrder(data: CheckoutAddress) { return this.http.post<Order>(`${this.api}/checkout/cod`, data); }
  savedDeliveryAddress() { return this.http.get<CheckoutAddress | null>(`${this.api}/account/delivery-address`); }
  saveDeliveryAddress(data: CheckoutAddress) { return this.http.put<CheckoutAddress>(`${this.api}/account/delivery-address`, data); }
  deleteSavedDeliveryAddress() { return this.http.delete<void>(`${this.api}/account/delivery-address`); }
  verifyRazorpay(data: { orderId: string; razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }) {
    return this.http.post<{ message: string; orderId: string; orderNumber?: string }>(`${this.api}/payments/razorpay/verify`, data);
  }
  myOrders() { return this.http.get<Order[]>(`${this.api}/orders/mine`); }
  adminOrders(status = '') { return this.http.get<Order[]>(`${this.api}/orders/admin/all`, { params: status ? { status } : {} }); }
  updateOrderStatus(id: string, status: string) { return this.http.put<Order>(`${this.api}/orders/${id}/status`, { status }); }
  markCodPaymentReceived(id: string) { return this.http.post<{message:string}>(`${this.api}/orders/${id}/cod-payment-received`, {}); }
  createShipment(id: string) { return this.http.post<{ shipmentId?: string; awb?: string; courier?: string; status: string }>(`${this.api}/orders/${id}/shiprocket`, {}); }
  shiprocketSettings() { return this.http.get<ShiprocketSettings>(`${this.api}/admin/shiprocket-settings`); }
  shiprocketPickupLocations() { return this.http.get<ShiprocketPickupLocation[]>(`${this.api}/admin/shiprocket-settings/pickup-locations`); }
  testShiprocketConnection() { return this.http.post<{ message: string; pickupLocationCount: number }>(`${this.api}/admin/shiprocket-settings/connection-test`, {}); }
  saveShiprocketSettings(settings: ShiprocketSettings) { return this.http.put<ShiprocketSettings>(`${this.api}/admin/shiprocket-settings`, settings); }
  testShiprocketShipment(settings: ShiprocketSettings) { return this.http.post<ShiprocketTestShipment>(`${this.api}/admin/shiprocket-settings/test-shipment`, settings); }
  invoice(id: string) { return this.http.get(`${this.api}/orders/${id}/invoice`, { responseType: 'blob' }); }

  async uploadProductImage(file: File): Promise<string> {
    const signature = await firstValueFrom(this.http.get<{cloudName:string;apiKey:string;timestamp:number;folder:string;signature:string}>(
      `${this.api}/admin/media/cloudinary-signature`));
    if (!signature) throw new Error('Could not obtain Cloudinary upload signature.');
    const form = new FormData();
    form.append('file', file);
    form.append('api_key', signature.apiKey);
    form.append('timestamp', String(signature.timestamp));
    form.append('folder', signature.folder);
    form.append('signature', signature.signature);
    const result = await firstValueFrom(this.http.post<{secure_url:string}>(
      `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`, form));
    if (!result?.secure_url) throw new Error('Cloudinary did not return an image URL.');
    return result.secure_url;
  }
}
