import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../Model/product';
import { ProductService } from '../../Services/product.service';

@Component({
  selector: 'app-item-master',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './item-master.component.html',
  styleUrl: './item-master.component.css'
})
export class ItemMasterComponent implements OnInit {
  @ViewChild('myModal') modal: ElementRef | undefined;
  productForm : FormGroup = new FormGroup({})
  productList: Product[] = [];

  formValue : any;
  prodService = inject(ProductService);

  constructor(private fb: FormBuilder) { 

  }


  ngOnInit(): void {
    this.setFormState();  
    this.getProduct();
  }


  openModal(){
    const prodmodal = document.getElementById('myModal');
    if(prodmodal!=null){
      prodmodal.style.display = "block";
    }
  }

  closeModal(){
    this.setFormState();
    if(this.modal !=null){
      this.modal.nativeElement.style.display = "none";
    }
  }

  setFormState(){
    this.productForm = this.fb.group({
      id: [0],
      ProductName: ['', [Validators.required]],
      Price: ['', [Validators.required]],
      Description: ['', [Validators.required]],
      Rating: ['', [Validators.required]],
      Status: [false, [Validators.required]]
    });
  }

   onSubmit() {
    if (this.productForm.invalid) {
      alert("Please fill all the fields");
      return;
    }

    const formValue = this.productForm.value;

    if (formValue.id === 0) {
      // Add new product
      this.prodService.addProduct(formValue).subscribe(() => {
        alert("Product added successfully");
        this.getProduct();
        this.closeModal();
      });
    } else {
      // Update existing product
      this.prodService.updateProduct(formValue).subscribe(() => {
        alert("Product updated successfully");
        this.getProduct();
        this.closeModal();
      });
    }
  }

  // onSubmit(){
  //   console.log(this.productForm.value)
  //   if(this.productForm.invalid){
  //     alert("Please fill the all records");
  //     return;
  //   }else{
  //     this.formValue = this.productForm.value;
  //     this.prodService.addProduct(this.formValue).subscribe((res)=>{
  //       alert("Product added successfully");
  //       this.productForm.reset();
  //       this.getProduct();
  //       this.closeModal();
  //    });
  //   }
  // }

  getProduct(){
    this.prodService.getAllProducts().subscribe((res) =>{
      this.productList = res;
    })
  }

  onDelete(id:number){
    const isConfirm = confirm("Are you sure to delete this product?");
      if(isConfirm) {
      this.prodService.deleteProduct(id).subscribe((res)=>{
        alert("Product deleted successfully");
        this.getProduct();
      })
    }else{
      alert("Product deletion cancelled");
    }
  }

  onEdit(item:Product){
    this.openModal();
    this.productForm.patchValue({
      id: item.id,
      ProductName: item.productName,
      Price: item.price,
      Description: item.description,
      Rating: item.rating,
      Status: item.status
    });
  }
}



