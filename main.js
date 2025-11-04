//   <img src="https://flagcdn.com/w320/${flagCode}.png" alt="${e.name.common}">
//         <p class="country_name">country: ${e.name.official}</p>
//         <p class="country_region">region: ${e.region}</p>
//         <button class="getLocation" data-index="${index}">Get location</button>


function render(array) {
    const wrapper = document.querySelector(`.product-container`)
    wrapper.innerHTML = ``

    array.forEach((e) => {

        const div = document.createElement(`div`)
        div.classList = `product-card`

        const price = e.price * 12000

        div.innerHTML = `
        <img src="${e.image}" alt="">
        <p class="product-title">${e.title}</p>
        <p class="product-category">${e.category}</p>
        <p class="product-price">${price.toLocaleString(`ru-RU`)} сум</p>
        <button>Добавить в корзину</button>
        `

        wrapper.append(div)
    });

}

async function prodGet() {
    try {
        const data = await fetch(`https://fakestoreapi.com/products`)
        const res = await data.json()
        console.log(res);

        render(res)

        const search = document.querySelector(`.search`)
        search.addEventListener(`input`, () => {
            const value = search.value.toLowerCase().trim()
            const fil = res.filter(f => f.title.toLowerCase().trim().includes(value))
            render(fil)
        })

        const category = document.querySelector(`.category`)
        category.addEventListener(`change`, () => {

            const catValue = category.value
            if (catValue === `all`) {
                render(res)
                return
            }

            const filter = res.filter(f => f.category === catValue)
            render(filter)
        })



        const sortSelect = document.querySelector(`.sort`)
        sortSelect.addEventListener(`change`, () => {

            const sortValue = sortSelect.value
            if (sortValue === `A-z`) {
                const az = res.sort((a, b) => a.title.localeCompare(b.title))
                render(az)
            } else if (sortValue === `Z-a`) {
                const az = res.sort((a, b) => b.title.localeCompare(a.title))
                render(az)
            } else if (sortValue === `arzon`) {
                const az = res.sort((a, b) => a.price - b.price)
                render(az)
            } else if (sortValue === `qimmat`) {
                const az = res.sort((a, b) => b.price - a.price)
                render(az)
            }

        })

    } catch (err) {
        console.log(err);
    } finally {
        console.log(`Request final`);

    }
}

prodGet()