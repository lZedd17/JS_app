const form = document.querySelector('#shopping-form');
const productInput = document.querySelector('#product-input');
const quantity= document.querySelector('#quantity-input');
const productCount = document.querySelector('#product-count');
const shoppingList = document.querySelector('#shopping-list')
const filters = document.querySelectorAll('[data-filter]')
const clearButton = document.querySelector('#clear-purchased')

let products = JSON.parse(localStorage.getItem('products')) || [];
let currentFilter = 'all';

filters.forEach(filterButton =>{
    filterButton.addEventListener('click', ()=>{
        currentFilter = filterButton.dataset.filter;
        renderProducts();
    })
})

let editingId = null;

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = productInput.value.trim();
    const quantityValue = Number(quantity.value);
    if( name === '' || quantityValue <= 0) return

    const product = {
        id: Date.now(),
        name,
        quantity: quantityValue,
        purchased: false
    }
    products.push(product);
    saveProducts();
    renderProducts();
    productInput.value = '';
    quantity.value = '';
})

clearButton.addEventListener('click',() => {
    products = products.filter(product => !product.purchased)
    saveProducts();
    renderProducts();

})


function renderProducts() {
    shoppingList.textContent = '';
    let filterProducts = products;
    if(currentFilter === 'pending'){
        filterProducts = products.filter(product => !product.purchased)}
    if(currentFilter ==='purchased') {
        filterProducts = products.filter(product => product.purchased)
    }
    
    filterProducts.forEach(product=> {

        const item = document.createElement('li')
        item.classList.add('shopping-item')
        if(product.purchased) {
            item.classList.add('purchased')
        }


    const chechbox = document.createElement('input');
    chechbox.type = 'checkbox';
    chechbox.checked = product.purchased;
    chechbox.classList.add('product-checkbox')
    chechbox.addEventListener('change', ()=>{
        product.purchased = !product.purchased;
        saveProducts();
        renderProducts();

    })

    const nameSpan = document.createElement('span');
    nameSpan.classList.add('product-name');
    nameSpan.textContent = product.name
    item.append(chechbox, nameSpan)

    const quantitySpan = document.createElement('span');
    quantitySpan.classList.add('product-quantity');
    quantitySpan.textContent = product.quantity;
    item.append(quantitySpan)

    const button = document.createElement('button');
    button.textContent = 'Удалить'

    button.addEventListener('click', () =>{
        products = products.filter(item=> item !== product)
        saveProducts();
        renderProducts();
    })

    item.append(button);

    shoppingList.append(item, );

    })
    productCount.textContent = products.filter(product => !product.purchased). length

}

function saveProducts() {
    localStorage.setItem('products',JSON.stringify(products))
}

renderProducts();



