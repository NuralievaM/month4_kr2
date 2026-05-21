const loadBtn = document.querySelector('.load-btn');
const productsElement = document.querySelector('.products');
const searchInput = document.querySelector('.search');

let products = [];

const renderProducts = (items) => {
    productsElement.innerHTML = '';
    items.forEach(product => {
        productsElement.innerHTML += `
            <div class="card">
                <h3>${product.title}</h3>
                <p>Цена: ${product.price}$</p>
                <p>Рейтинг: ${product.rating.rate}</p>
            </div>
        `;
    });
};

const loadProducts = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error('Ошибка сервера');
        }
        const data = await response.json();
        products = data;
        renderProducts(products);
    } catch (error) {
        console.error(error.message);
        productsElement.innerHTML = `
            <h2>Произошла ошибка</h2>
        `;
    }
};

loadBtn.addEventListener('click', loadProducts);

searchInput.addEventListener('input', (event) => {
    const searchValue = event.target.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchValue)
    );
    renderProducts(filteredProducts);
});