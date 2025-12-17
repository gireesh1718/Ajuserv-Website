import { Component, OnInit, ChangeDetectionStrategy, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Service, ServiceBulletPoint } from '../../models/service.model';
import { GalleryComponent } from './gallery/gallery.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, GalleryComponent],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesComponent implements OnInit {
  services: Service[] = [];
  serviceRows: Service[][] = [];
  selectedService: Service | null = null;
  selectedRowIndex: number = -1;
  selectedCardIndex: number = -1;
  loading = false;
  error: string | null = null;
  isExpandedWithDetails = false;
  selectedBulletPoint: ServiceBulletPoint | null = null;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadServices();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.createServiceRows();
    this.cdr.markForCheck();
  }

  loadServices() {
    this.loading = true;
    this.error = null;

    this.apiService.getServices().subscribe({
      next: (services) => {
        this.services = services;
        this.createServiceRows();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading services:', error);
        this.error = 'Failed to load services. Please try again later.';
        this.loading = false;
      }
    });
  }

  createServiceRows(): void {
    this.serviceRows = [];
    const cardsPerRow = this.getCardsPerRow();
    
    for (let i = 0; i < this.services.length; i += cardsPerRow) {
      this.serviceRows.push(this.services.slice(i, i + cardsPerRow));
    }
  }

  private getCardsPerRow(): number {
    const width = window.innerWidth;
    
    if (width >= 2560) {
      return 4; // Display 4 cards for 2560px and above with adjusted spacing
    } else if (width >= 1200) {
      return 4; // Display 4 cards for desktop screens
    } else if (width >= 768) {
      return 3; // Display 3 cards for tablets
    } else if (width >= 568) {
      return 2; // Display 2 cards for mobile landscape
    } else {
      return 1; // Display 1 card for mobile portrait
    }
  }

  trackByServiceId(index: number, service: Service): string {
    return service.id.toString();
  }

  selectService(service: Service, rowIndex: number, cardIndex: number, event?: Event): void {
    // Prevent card selection when clicking on the card itself
    // Only allow selection through explicit methods like expandWithDetails
    event?.preventDefault();
    event?.stopPropagation();
  }

  expandWithDetails(service: Service, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    
    // If the same service is already expanded, collapse it
    if (this.selectedService?.id === service.id && this.isExpandedWithDetails) {
      this.selectedService = null;
      this.selectedRowIndex = -1;
      this.selectedCardIndex = -1;
      this.isExpandedWithDetails = false;
      this.selectedBulletPoint = null;
      return;
    }
    
    // Set the service as selected and expand
    this.selectedService = service;
    // Find the row and card index for this service
    for (let rowIndex = 0; rowIndex < this.serviceRows.length; rowIndex++) {
      const cardIndex = this.serviceRows[rowIndex].findIndex(s => s.id === service.id);
      if (cardIndex !== -1) {
        this.selectedRowIndex = rowIndex;
        this.selectedCardIndex = cardIndex;
        break;
      }
    }
    
    this.isExpandedWithDetails = true;
    this.selectedBulletPoint = null;
  }

  collapseDetails(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.selectedService = null;
    this.selectedRowIndex = -1;
    this.selectedCardIndex = -1;
    this.isExpandedWithDetails = false;
    this.selectedBulletPoint = null;
  }

  selectBulletPoint(bulletPoint: ServiceBulletPoint, event: Event): void {
    event.stopPropagation();
    this.selectedBulletPoint = bulletPoint;
  }

  isCardCompressed(service: Service, rowIndex: number): boolean {
    // Only compress cards in the same row as the selected card
    return this.selectedService !== null && 
           this.selectedRowIndex === rowIndex && 
           this.selectedService.id !== service.id;
  }

}