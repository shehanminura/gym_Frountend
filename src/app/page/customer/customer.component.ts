import { Component } from '@angular/core';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']  // Corrected the typo here to `styleUrls`
})

export class CustomerComponent {
  
  // This will hold the form data
  customer = {
    id: '',
    name: '',
    email: '',
    number: ''
  };

  // This method will be called when the form is submitted
  addCustomer() {
    // Log the customer data to the console or process it as needed
    console.log('Customer Added:', this.customer);
    
    // You can also show an alert or use the data for further processing
    alert(`Customer Added: \nID: ${this.customer.id}\nName: ${this.customer.name}\nEmail: ${this.customer.email}\nPhone: ${this.customer.number}`);
  }
}
