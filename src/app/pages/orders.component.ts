import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StoreService } from '../core/store.service';
import { Order } from '../core/models';

@Component({
  standalone: true, imports: [CurrencyPipe, DatePipe, RouterLink],
  styles: [`
    .order-item { display:flex; align-items:center; justify-content:space-between; gap:16px; }
    .order-item-details { min-width:0; }
    .order-item-details a { color:var(--wine); text-decoration:underline; text-underline-offset:3px; }
    .feedback-link { display:inline-block; margin-top:10px; color:var(--wine); text-decoration:underline; text-underline-offset:3px; }
  `],
  template: `
  <div class="container">
  <div class="section-head"><div><p class="eyebrow">YOUR ACCOUNT</p><h1>Your orders</h1><p class="muted">View order status, payment details and invoices.</p></div></div>
  @if(error()){<p class="error">{{error()}}</p>}
  @for(order of orders();track order.id){
    <article class="panel order-card">
      <div class="order-head"><div><strong>{{order.orderNumber}}</strong><p class="muted">{{order.createdUtc | date:'medium'}}</p></div><span class="status-pill">{{order.status}}</span></div>
      <div class="order-items">@for(item of order.items;track item.productId + item.size){
        <div>
          <div class="order-item">
            <div class="order-item-details">
              <a [routerLink]="['/products', item.productId]">{{item.productName}}</a>
              <span> · {{item.size}} × {{item.quantity}}</span>
            </div>
            <strong>{{item.lineTotal | currency:'INR'}}</strong>
          </div>
          @if(isDelivered(order.status)){<a class="feedback-link" [routerLink]="['/products', item.productId]" [fragment]="'reviews'" [queryParams]="{feedback: 'true'}">Rate or write feedback</a>}
        </div>
      }</div>
      <div class="order-total"><span>{{order.paymentMethod}} · {{order.paymentStatus}}</span><strong>{{order.grandTotal | currency:'INR'}}</strong></div>
      @if(order.shipmentAwb){<p class="muted">Courier: {{order.courierName}} · AWB: {{order.shipmentAwb}} @if(order.trackingUrl){· <a [href]="order.trackingUrl" target="_blank" rel="noopener">Track shipment</a>}</p>}
      <button class="secondary small" (click)="downloadInvoice(order)">Print invoice</button>
    </article>
  } @empty { @if(!error()){<div class="empty"><h2>No orders yet</h2><p class="muted">Your completed purchases will appear here.</p></div>} }
  </div>
  `
})
export class OrdersComponent implements OnInit {
  orders=signal<Order[]>([]); error=signal('');
  constructor(private store:StoreService){}
  ngOnInit(){this.store.myOrders().subscribe({next:x=>this.orders.set(x),error:()=>this.error.set('Unable to load your orders.')});}
  isDelivered(status: string): boolean { return status?.trim().toLowerCase() === 'delivered'; }
  downloadInvoice(order:Order){
    this.store.invoice(order.id).subscribe({next:blob=>{
      const url=URL.createObjectURL(blob); const w=window.open(url,'_blank');
      if(!w) { const a=document.createElement('a');a.href=url;a.download=`${order.orderNumber}.html`;a.click(); }
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    },error:()=>this.error.set('Could not generate invoice.')});
  }
}
