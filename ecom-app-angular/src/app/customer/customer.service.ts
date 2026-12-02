import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Customer } from './customer.model';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly customers: Customer[] = [
    { id: 1, name: 'Yasser El Amrani', email: 'yasser@example.com', phone: '+212 6 12 34 56 78', city: 'Casablanca' },
    { id: 2, name: 'Mehdi Alaoui', email: 'mehdi@example.com', phone: '+212 6 23 45 67 89', city: 'Rabat' },
    { id: 3, name: 'Sara Bennani', email: 'sara@example.com', phone: '+212 6 34 56 78 90', city: 'Marrakech' },
  ];

  getCustomers(): Observable<Customer[]> {
    return of(this.customers);
  }
}
