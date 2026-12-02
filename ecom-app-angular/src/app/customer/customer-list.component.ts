import { Component, OnInit, inject } from '@angular/core';
import { Customer } from './customer.model';
import { CustomerService } from './customer.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css',
  standalone: false,
})
export class CustomerListComponent implements OnInit {
  private readonly customerService = inject(CustomerService);

  customers: Customer[] = [];

  ngOnInit(): void {
    this.customerService.getCustomers().subscribe((customers) => {
      this.customers = customers;
    });
  }
}
