export interface Product {
    id: number;
    sku: string;
    name: string;
    description: string;
    categoryId: number;
    categoryName: string;
    price: number;
    status: string;
    createdAt: string;
    updatedAt: string;

}


export interface ProductRequest {
    sku: string;
    name: string;
    description: string | null;
    categoryId: number;
    price: number;

}