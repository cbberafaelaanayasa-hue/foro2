export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

export const STOCK_STATUS = {
  OUT: 'out',
  LOW: 'low',
  AVAILABLE: 'available',
};

export const SALE_STATUS = {
  COMPLETED: 'completed',
};

/**
 * @typedef {'light'|'dark'|'system'} ThemeMode
 * @typedef {{id:string,name:string,description:string,color:string,isActive:boolean,createdAt:string}} Collection
 * @typedef {{id:string,sku:string,name:string,collectionId:string,gemstone:string,material:string,price:number,cost:number,stock:number,minStock:number,certificateCode:string,description:string,image:string,isFeatured:boolean,isActive:boolean,createdAt:string,updatedAt:string}} JewelryProduct
 * @typedef {{productId:string,quantity:number}} CartItem
 * @typedef {{productId:string,sku:string,name:string,quantity:number,unitPrice:number,total:number}} SaleItem
 * @typedef {{id:string,code:string,items:SaleItem[],subtotal:number,taxRate:number,taxAmount:number,total:number,paymentMethod:string,customerName:string,createdAt:string,status:string}} Sale
 * @typedef {{id:string,productId:string,type:string,quantity:number,previousStock:number,newStock:number,reason:string,createdAt:string}} InventoryMovement
 * @typedef {{brandName:string,currency:string,taxRate:number,themeMode:ThemeMode}} JewelrySettings
 */
