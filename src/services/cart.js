//quais açoes meu carrinho pode fazer

//adicioinar item no carrinho 
async function additem(userCart, item){
userCart.push(item);

}  
//deletar item do carrinho
async function deleteitem(userCart, name){
const index = userCart.findIndex(item => item.name === name);
if (index !== -1) {
    userCart.splice(index, 1);
  } else {
    console.log(`Item ${name} not found in the cart.`);
  }
}
//remover um item 
async function removeitem(userCart, item) {
    const indexfound = userCart.findIndex((p) => p.name === item.name);
  

    if (index >= 0 && index < userCart.length) {
        userCart.splice(deleteIndex, 1);
    } else {
        console.log("Invalid item index.");
    }
}
// calcular o total  do carrinho
async function calculateTotal(userCart){
    console.log(" \n Shopee Cart Total is:")
   const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
   console.log(`\n 🎁Total: $${result}`);
}

   async function displayCart(userCart) {
    console.log("\nShopee cart list:");
    userCart.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} - Price: $${item.price}, Quantity: ${item.quantity}, Subtotal: $${item.subtotal()}`);
    });
  }


  export { additem, deleteitem, removeitem, calculateTotal,displayCart };
