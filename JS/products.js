document.addEventListener('DOMContentLoaded', () => {
    // Array of Objects for initial products (with your local paths)
    const initialProducts = [
        {
            id: 1,
            name: "Black Mini Dress with Tie Straps",
            price: 55.00,
            image: "products/dress (1).png"
        },
        {
            id: 2,
            name: "Beige Cowl Neck Top",
            price: 49.90,
            image: "products/dress (2).png"
        },
        {
            id: 3,
            name: "Brown One-Shoulder Dress",
            price: 65.00,
            image: "products/dress (3).png"
        },
        {
            id: 4,
            name: "Blue Striped Tie-Front Dress",
            price: 38.00,
            image: "products/dress (4).png"
        },
        {
            id: 5,
            name: "Black Strapless Mini Dress",
            price: 59.00,
            image: "products/dress (5).png"
        },
        {
            id: 6,
            name: "Black Cropped Blazer",
            price: 70.00,
            image: "products/dress (6).png"
        },
        {
            id: 7,
            name: "Pink Tie-Front Top",
            price: 35.50,
            image: "products/top (1).png"
        },
        {
            id: 8,
            name: "Light Blue Asymmetrical Top",
            price: 42.00,
            image: "products/top (5).png"
        },
        {
            id: 9,
            name: "Striped Ruched Top",
            price: 38.00,
            image: "products/top (6).png"
        },
        {
            id: 10,
            name: "Black Bell Sleeve Top",
            price: 45.00,
            image: "products/top (10).png"
        },
        {
            id: 11,
            name: "Blue Striped Tie-Front Top",
            price: 39.90,
            image: "products/top (11).png"
        },
        {
            id: 12,
            name: "Red Wrap Blazer Top",
            price: 68.00,
            image: "products/top (12).png"
        },
        {
            id: 13,
            name: "Striped Cropped Top",
            price: 38.00,
            image: "products/top (7).png"
        },
        {
            id: 14,
            name: "Black Cropped Blazer",
            price: 70.00,
            image: "products/top (8).png"
        },
        {
            id: 15,
            name: "Navy Blue Wrap Top",
            price: 45.00,
            image: "products/top (9).png"
        },
        {
            id: 16,
            name: "Navy Wide-Leg Pants",
            price: 55.00,
            image: "products/bottom (1).png"
        },
        {
            id: 17,
            name: "Black Asymmetrical Skirt",
            price: 48.00,
            image: "products/bottom (2).png"
        },
        {
            id: 18,
            name: "Black Tailored Pants",
            price: 62.00,
            image: "products/bottom (3).png"
        },
        {
            id: 19,
            name: "Black High-Waisted Shorts",
            price: 32.50,
            image: "products/bottom (4).png"
        },
        {
            id: 20,
            name: "Maroon Wide-Leg Pants",
            price: 55.00,
            image: "products/bottom (5).png"
        },
        {
            id: 21,
            name: "Beige Tailored Pants",
            price: 58.00,
            image: "products/bottom (6).png"
        }
    ];

    const productsContainer = document.getElementById('products-container');
    let products = JSON.parse(localStorage.getItem('products')) || initialProducts;

    if (localStorage.getItem('products') === null) {
        localStorage.setItem('products', JSON.stringify(products));
    }

    function renderProductCards() {
        productsContainer.innerHTML = '';
        products.forEach(product => {
            const cardCol = document.createElement('div');
            cardCol.classList.add('col-md-4', 'mb-4');

            cardCol.innerHTML = `
                <div class="card h-100 text-center">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text mt-auto">Price: $${product.price.toFixed(2)}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-primary add-to-cart-btn">Add to Cart</button>
                        <button class="btn btn-danger remove-btn" data-id="${product.id}">Remove</button>
                    </div>
                </div>
            `;

            // Add event listener for "Add to Cart"
            cardCol.querySelector('.add-to-cart-btn').addEventListener('click', () => {

                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
                Swal.fire({
                    icon: 'success',
                    title: 'Added!',
                    text: `${product.name} has been added to your cart.`,
                    showConfirmButton: false,
                    timer: 1500
                });
            });

            cardCol.querySelector('.remove-btn').addEventListener('click', (e) => {
                Swal.fire({
                    title: 'Are you sure?',
                    text: "You won't be able to revert this!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes, remove it!'
                }).then((result) => {
                    if (result.isConfirmed) {
                        const productId = parseInt(e.target.dataset.id);
                        products = products.filter(p => p.id !== productId);
                        localStorage.setItem('products', JSON.stringify(products));

                        Swal.fire(
                            'Removed!',
                            'The product has been removed.',
                            'success'
                        );
                        renderProductCards();
                    }
                });
            });

            productsContainer.appendChild(cardCol);
        });
    }

    renderProductCards();
});