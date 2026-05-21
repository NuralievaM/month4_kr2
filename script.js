// //---Задание 1---//
const extractNumbers=(string)=>{
    const numbers = string.match(/\d/g).join('');
    console.log(numbers);
    return;
}

extractNumbers("a1fg5hj6")

//---Задание 2---//
const recursionFn = (a = 0, b = 1) => {
    const result = a + b;

    if (result >= 144) {
        console.log("число ограничение 144")
        return
    }
    console.log(result)
    setTimeout(() => { recursionFn(b, result) }, 1000)
}
recursionFn()
//---Задание 3---//
const prodFn = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error('Произошла ошибка на сервере')
        }
        const data = await response.json();
        data.forEach((product) => {
            console.log(product.title)
        })
    } catch (error) {
        console.error(error.message);
    }
}
prodFn();
//---Задание 4---//
const divElement = document.querySelector('.buttons')

divElement.addEventListener('click', (event) => {
    const buttonElement = event.target;
    if (buttonElement.tagName !== 'BUTTON') return;
    document.body.style.background = buttonElement.innerText;
})

//---Задание 5---//
const menuBtn = document.querySelector('.menu-btn')
const navElement = document.querySelector('nav')
menuBtn.addEventListener('click', () => {
    navElement.classList.toggle('active')
    if (navElement.classList.contains('active')) {
        menuBtn.innerText = 'Закрыть меню'
    }
})
//---Задание 6---//
counter = 0;
const counterElement = document.querySelector('.counter')
const interval = setInterval(
    () => {
        counterElement.innerText = counter
        counter++
        if (counter > 100) {
            clearInterval(interval)
        }
    }, 1
)
//---Задание 7---//
const productsCards = document.querySelector('.product_cards');
const productsFn = async () => {
    try {
        const response = await fetch('./products.json')
        const data = await response.json();
        const filteredProducts = data.filter(product => product.inStock === true);
        filteredProducts.forEach(product => {
            productsCards.innerHTML += `
                <div class="card">
                    <h3>name ${product.name}</h3>
                    <p> price ${product.price}</p>
                </div>
            `;
        });
    } catch (error) {
        console.error();
    }
}

productsFn();
//---Задание 8---//
//---ссылкой---//
