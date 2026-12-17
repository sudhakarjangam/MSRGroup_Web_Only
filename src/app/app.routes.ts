import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/auth.guard';
import { HomeComponent } from './pages/home.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { ForgotPasswordComponent } from './pages/forgot-password.component';
import { ResetPasswordComponent } from './pages/reset-password.component';
import { CartComponent } from './pages/cart.component';
import { AdminDashboardComponent } from './pages/admin-dashboard.component';
import { AdminProductsComponent } from './pages/admin-products.component';
import { AdminKeywordsComponent } from './pages/admin-keywords.component';
import { AdminCategoriesComponent } from './pages/admin-categories.component';
import { CheckoutComponent } from './pages/checkout.component';
import { OrdersComponent } from './pages/orders.component';
import { AdminOrdersComponent } from './pages/admin-orders.component';
import { ShiprocketSettingsComponent } from './pages/shiprocket-settings.component';
import { ProductDetailsComponent } from './pages/product-details.component';
import { SearchResultsComponent } from './pages/search-results.component';
import { ContactComponent } from './pages/contact.component';
import { TermsComponent } from './pages/terms.component';
import { AboutComponent } from './pages/about.component';
import { RefundPolicyComponent } from './pages/refund-policy.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'refund-policy', component: RefundPolicyComponent },
  { path: 'terms', component: TermsComponent },
  { path: 'search', component: SearchResultsComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'cart', component: CartComponent, canActivate: [authGuard] },
  { path: 'checkout', component: CheckoutComponent, canActivate: [authGuard] },
  { path: 'orders', component: OrdersComponent, canActivate: [authGuard] },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'admin/products', component: AdminProductsComponent, canActivate: [adminGuard] },
  { path: 'admin/keywords', component: AdminKeywordsComponent, canActivate: [adminGuard] },
  { path: 'admin/categories', component: AdminCategoriesComponent, canActivate: [adminGuard] },
  { path: 'admin/orders', component: AdminOrdersComponent, canActivate: [adminGuard] },
  { path: 'admin/shiprocket', component: ShiprocketSettingsComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
