import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    isOnSale: boolean;
    name: string;
    description: string;
    category: string;
    priceCents: bigint;
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getProductsOnSale(): Promise<Array<Product>>;
    submitContactMessage(name: string, email: string, message: string): Promise<void>;
}
