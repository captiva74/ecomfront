import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../Model/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://localhost:7234/api/Product';

  constructor() { }
  http = inject(HttpClient)

  getAllProducts(){
    return this.http.get<Product[]>(this.apiUrl);
  }

  addProduct(data:any){
    return this.http.post(this.apiUrl, data);
  }

  updateProduct(product: Product){
    return this.http.put(`${this.apiUrl}/${product.id}`, product);
  }

  deleteProduct(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}