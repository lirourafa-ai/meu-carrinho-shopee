import * as CartService from "./services/cart.js";
import createItem from "./services/item.js";

const mycart = [];
const mywhishlist = [];

console.log("welcome to the your shopee cart");

const item1 = await createItem("laptop", 2000, 1);
const item2 = await createItem("mouse", 50, 2);    

//adicionei 2 itens ao carrinho
await CartService.additem(mycart, item1);
await CartService.additem(mycart, item2);

await CartService.removeitem(mycart, 0 );

await CartService.displayCart(mycart);
//deletei 2 intes do carrinho
//await CartService.deleteitem(mycart, item2.name);



await CartService.calculateTotal(mycart);