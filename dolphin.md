```mermaid
graph TD
  Login[Login Page] --> Dashboard[Dashboard]
  
  subgraph ProductPages
    ProductEntry[Product Entry Page] --> InputValidation[Input Validation and Error Feedback]
    ProductEntry --> barcodeScanner[Barcode Scanner Integration]
    ProductEntry --> InventorySearch[Inventory Search Page]
  end
  
  Dashboard --> ProductPages
  Dashboard --> Checkout[Checkout Page]
  Checkout --> PaymentModal[Payment Modal]
  Dashboard --> Returns[Returns / Lookup Page]