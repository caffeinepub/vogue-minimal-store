import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import List "mo:core/List";

actor {
  type Product = {
    id : Nat;
    name : Text;
    priceCents : Nat;
    category : Text;
    isOnSale : Bool;
    description : Text;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  let products = [
    {
      id = 1;
      name = "Men's T-Shirt";
      priceCents = 1999;
      category = "Men";
      isOnSale = true;
      description = "Comfortable cotton t-shirt.";
    },
    {
      id = 2;
      name = "Women's Jeans";
      priceCents = 2499;
      category = "Women";
      isOnSale = false;
      description = "Stylish denim jeans.";
    },
    {
      id = 3;
      name = "Leather Belt";
      priceCents = 1599;
      category = "Accessories";
      isOnSale = true;
      description = "High-quality leather belt.";
    },
    {
      id = 4;
      name = "Men's Jacket";
      priceCents = 4999;
      category = "Men";
      isOnSale = false;
      description = "Warm winter jacket.";
    },
    {
      id = 5;
      name = "Women's Scarf";
      priceCents = 1299;
      category = "Accessories";
      isOnSale = true;
      description = "Soft and cozy scarf.";
    },
  ];

  let contactMessages = List.empty<ContactMessage>();

  // Get all products
  public query ({ caller }) func getAllProducts() : async [Product] {
    products.sort(); // implicitly uses Product.compare
  };

  // Get only products on sale
  public query ({ caller }) func getProductsOnSale() : async [Product] {
    products.filter(func(p) { p.isOnSale });
  };

  // Submit a contact form message
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let newMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };

    contactMessages.add(newMessage);
  };
};
