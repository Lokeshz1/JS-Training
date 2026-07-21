class Inventory 
{
    constructor (itemName, quantity, price) {
        this.itemName = itemName;
        this.quantity = quantity;
        this.price = price;
    }
}

let obj1 = new Inventory ('Laptop', 10, '$1200.50')
console.log(`Item Name: ${obj1.itemName}`);
console.log(`Quantity: ${obj1.quantity}`);
console.log(`Price: ${obj1.price}`);

let obj2 = new Inventory ('Mobile', 20, '$800.50')
console.log(`Item Name: ${obj2.itemName}`);
console.log(`Quantity: ${obj2.quantity}`);
console.log(`Price: ${obj2.price}`);