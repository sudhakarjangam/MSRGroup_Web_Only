import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShiprocketPickupLocation, ShiprocketSettings, ShiprocketTestShipment } from '../core/models';
import { StoreService } from '../core/store.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  styles: [`
    .settings-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
    .settings-grid .panel { min-width:0; }
    .panel h2 { margin:0 0 8px; font:600 19px 'Playfair Display',serif; }
    .panel > p { line-height:1.6; }
    .card-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; }
    .card-head .small { flex:0 0 auto; }
    .settings-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:18px; }
    .status { padding:12px 14px; border-radius:4px; font-size:13px; }
    .status.success { background:#edf5ed; color:#315d3b; }
    .status.failure { background:#fff0ed; color:#a52e29; }
    .pickup-details { padding:12px; background:#f7f3ee; border-radius:4px; color:#71665c; font-size:12px; line-height:1.6; }
    .wide-card { grid-column:1/-1; }
    .test-result { margin-top:14px; padding:14px; background:#f7f3ee; border-radius:4px; overflow-wrap:anywhere; }
    .test-result p { margin:5px 0; font-size:13px; }
    .small-note { color:#8a5a18; }
    @media(max-width:700px) { .settings-grid { grid-template-columns:1fr; } .wide-card { grid-column:auto; } .card-head { flex-direction:column; } }
  `],
  template: `
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">SHIPPING INTEGRATION</p>
          <h1>Shiprocket Settings</h1>
          <p class="muted">Connect Shiprocket, select the store pickup point and configure parcel defaults.</p>
        </div>
        <button type="button" class="secondary" (click)="testConnection()" [disabled]="connectionBusy">
          {{ connectionBusy ? 'Testing…' : 'Test API connection' }}
        </button>
      </div>

      @if (connectionMessage) {
        <p class="status" [class.success]="connectionOk" [class.failure]="!connectionOk" role="status">{{ connectionMessage }}</p>
      }

      <div class="settings-grid">
        <section class="panel">
          <div class="card-head">
            <div>
              <h2>Store pickup location</h2>
              <p class="muted">Retrieve registered locations from your Shiprocket account, then select the dispatch address.</p>
            </div>
            <button type="button" class="small secondary" (click)="loadPickupLocations()" [disabled]="locationsBusy">
              {{ locationsBusy ? 'Loading…' : 'Retrieve locations' }}
            </button>
          </div>

          <label for="pickupLocation">Pickup location
            <select id="pickupLocation" name="pickupLocation" [(ngModel)]="settings.pickupLocation" (ngModelChange)="markDirty()" [disabled]="!locationsLoaded">
              <option value="">Select a registered location</option>
              @for (location of locations; track location.pickupLocation) {
                <option [value]="location.pickupLocation">{{ location.pickupLocation }}{{ location.city ? ' · ' + location.city : '' }}</option>
              }
            </select>
          </label>

          @if (selectedLocation; as location) {
            <div class="pickup-details">
              @if (location.name) { <strong>{{ location.name }}</strong><br> }
              @if (location.address) { {{ location.address }}<br> }
              @if (location.address2) { {{ location.address2 }}<br> }
              {{ location.city }}{{ location.state ? ', ' + location.state : '' }}{{ location.postalCode ? ' ' + location.postalCode : '' }}
            </div>
          }
          @if (locationMessage) {
            <p class="status" [class.success]="locationsLoaded && locations.length > 0" [class.failure]="!locationsLoaded || locations.length === 0" role="status">{{ locationMessage }}</p>
          }
        </section>

        <section class="panel">
          <h2>Package dimensions and weight</h2>
          <p class="muted">These defaults are used when creating shipments for store orders.</p>
          <form (ngSubmit)="saveSettings()">
            <div class="form-grid">
              <label>Length (cm)
                <input type="number" name="lengthCm" [(ngModel)]="settings.lengthCm" (ngModelChange)="markDirty()" required min="0.01" max="1000" step="0.01">
              </label>
              <label>Breadth (cm)
                <input type="number" name="breadthCm" [(ngModel)]="settings.breadthCm" (ngModelChange)="markDirty()" required min="0.01" max="1000" step="0.01">
              </label>
              <label>Height (cm)
                <input type="number" name="heightCm" [(ngModel)]="settings.heightCm" (ngModelChange)="markDirty()" required min="0.01" max="1000" step="0.01">
              </label>
              <label>Weight (kg)
                <input type="number" name="weightKg" [(ngModel)]="settings.weightKg" (ngModelChange)="markDirty()" required min="0.001" max="1000" step="0.001">
              </label>
            </div>
            <div class="settings-actions">
              <button type="submit" [disabled]="saving || !canSave">{{ saving ? 'Saving…' : 'Save settings' }}</button>
              @if (saved) { <span class="muted">Saved to the store database.</span> }
            </div>
          </form>
          @if (saveMessage) { <p class="status" [class.success]="saved" [class.failure]="!saved" role="status">{{ saveMessage }}</p> }
        </section>

        <section class="panel wide-card">
          <h2>Test shipment creation</h2>
          <p class="muted">Creates a synthetic, clearly labeled test order using your selected pickup address as the destination. It is not stored as a store order.</p>
          <p class="small-note"><strong>Important:</strong> Shiprocket will receive and retain this test order in your account. It is a real Shiprocket order, not a sandbox booking.</p>
          <div class="settings-actions">
            <button type="button" (click)="testShipment()" [disabled]="shipmentBusy || !canTest">
              {{ shipmentBusy ? 'Creating test shipment…' : 'Create test shipment' }}
            </button>
          </div>
          @if (shipmentMessage) {
            <p class="status" [class.success]="shipmentResult !== null" [class.failure]="shipmentResult === null" role="status">{{ shipmentMessage }}</p>
          }
          @if (shipmentResult; as result) {
            <div class="test-result">
              <p><strong>Test order:</strong> {{ result.orderNumber }}</p>
              @if (result.shipmentId) { <p><strong>Shipment ID:</strong> {{ result.shipmentId }}</p> }
              @if (result.awb) { <p><strong>AWB:</strong> {{ result.awb }}</p> }
              @if (result.courier) { <p><strong>Courier:</strong> {{ result.courier }}</p> }
              <p><strong>Status:</strong> {{ result.status }}</p>
            </div>
          }
        </section>
      </div>
    </div>
  `
})
export class ShiprocketSettingsComponent implements OnInit {
  settings: ShiprocketSettings = { pickupLocation: '', lengthCm: 20, breadthCm: 15, heightCm: 10, weightKg: 0.5 };
  locations: ShiprocketPickupLocation[] = [];
  locationsLoaded = false;
  locationsBusy = false;
  locationMessage = '';
  connectionBusy = false;
  connectionMessage = '';
  connectionOk = false;
  saving = false;
  saved = false;
  saveMessage = '';
  shipmentBusy = false;
  shipmentMessage = '';
  shipmentResult: ShiprocketTestShipment | null = null;

  constructor(private store: StoreService) {}

  get selectedLocation(): ShiprocketPickupLocation | undefined {
    return this.locations.find(location => location.pickupLocation === this.settings.pickupLocation);
  }

  get canSave(): boolean {
    return !!this.selectedLocation && this.validPackage();
  }

  get canTest(): boolean {
    return !!this.selectedLocation && this.validPackage();
  }

  ngOnInit(): void {
    this.store.shiprocketSettings().subscribe({
      next: settings => {
        this.settings = { ...settings };
        this.saved = !!settings.isSaved;
        this.saveMessage = settings.isSaved ? 'Settings loaded from the database.' : 'Save settings to store them in the database.';
      },
      error: error => {
        this.saveMessage = this.errorMessage(error, 'Could not load Shiprocket settings.');
        this.saved = false;
      }
    });
  }

  testConnection(): void {
    this.connectionBusy = true;
    this.connectionMessage = '';
    this.store.testShiprocketConnection().subscribe({
      next: response => {
        this.connectionBusy = false;
        this.connectionOk = true;
        this.connectionMessage = `${response.message} ${response.pickupLocationCount} registered location(s) found.`;
      },
      error: error => {
        this.connectionBusy = false;
        this.connectionOk = false;
        this.connectionMessage = this.errorMessage(error, 'Shiprocket connection test failed.');
      }
    });
  }

  loadPickupLocations(): void {
    this.locationsBusy = true;
    this.locationsLoaded = false;
    this.locationMessage = '';
    this.store.shiprocketPickupLocations().subscribe({
      next: locations => {
        this.locationsBusy = false;
        this.locations = locations;
        this.locationsLoaded = true;
        this.locationMessage = locations.length
          ? `${locations.length} registered pickup location(s) retrieved.`
          : 'No registered pickup locations were returned by Shiprocket.';
      },
      error: error => {
        this.locationsBusy = false;
        this.locations = [];
        this.locationMessage = this.errorMessage(error, 'Could not retrieve pickup locations.');
      }
    });
  }

  saveSettings(): void {
    if (!this.canSave) return;
    this.saving = true;
    this.saved = false;
    this.saveMessage = '';
    this.store.saveShiprocketSettings(this.settings).subscribe({
      next: settings => {
        this.settings = { ...settings };
        this.saving = false;
        this.saved = true;
        this.saveMessage = 'Pickup location and package defaults saved to the database.';
      },
      error: error => {
        this.saving = false;
        this.saveMessage = this.errorMessage(error, 'Could not save Shiprocket settings.');
      }
    });
  }

  markDirty(): void {
    this.saved = false;
    this.saveMessage = 'You have unsaved changes.';
  }

  testShipment(): void {
    if (!this.canTest) return;
    this.shipmentBusy = true;
    this.shipmentMessage = '';
    this.shipmentResult = null;
    this.store.testShiprocketShipment(this.settings).subscribe({
      next: result => {
        this.shipmentBusy = false;
        this.shipmentResult = result;
        this.shipmentMessage = 'Synthetic test order created in Shiprocket.';
      },
      error: error => {
        this.shipmentBusy = false;
        this.shipmentMessage = this.errorMessage(error, 'Test shipment creation failed.');
      }
    });
  }

  private validPackage(): boolean {
    return [this.settings.lengthCm, this.settings.breadthCm, this.settings.heightCm, this.settings.weightKg]
      .every(value => Number.isFinite(value) && value > 0 && value <= 1000);
  }

  private errorMessage(error: HttpErrorResponse, fallback: string): string {
    const message = error.error?.message;
    return typeof message === 'string' && message ? message : fallback;
  }
}
