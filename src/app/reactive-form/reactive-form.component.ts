import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {
productForm = new FormGroup({
    productid: new FormControl(0, [
      Validators.required,
      Validators.min(1000),
      Validators.max(9999),
    ]),
    brand: new FormControl('', Validators.maxLength(20)),
    description: new FormControl(''),
    qty: new FormControl(0),
    price: new FormControl(0),
  });

  onSubmit() {
    console.error(this.productForm);
    console.warn(this.productForm.value);
    console.log(this.productForm.controls['price'].value);
  }
}
