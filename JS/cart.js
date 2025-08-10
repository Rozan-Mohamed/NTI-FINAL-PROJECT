document.addEventListener('DOMContentLoaded', () => {

    const cartItemsContainer = document.getElementById('cart-items-container');
    const totalCartPriceElement = document.getElementById('total-cart-price');
    const shippingPriceElement = document.getElementById('shipping-price');
    const totalAmountPriceElement = document.getElementById('total-amount-price');

    function renderCartItems() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartItemsContainer.innerHTML = '';
        let totalCart = 0;
        const shipping = 15.00;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty.</p>';
        } else {
            cart.forEach((product, index) => {
                const itemTotal = product.price * (product.quantity || 1);

                const cartItem = document.createElement('div');
                cartItem.classList.add('d-flex', 'align-items-center', 'py-3', 'border-bottom', 'cart-item');
                cartItem.innerHTML = `
                    <div class="me-3">
                        <img src="${product.image}" alt="${product.name}" class="img-fluid" style="width: 80px; height: 80px; object-fit: cover;">
                    </div>
                    <div class="flex-grow-1 details-section">
                        <h5 class="mb-0">${product.name}</h5>
                        <p class="mb-0 text-muted">Price: $${product.price.toFixed(2)}</p>
                    </div>
                    <div class="mx-3 d-flex flex-column align-items-center">
                        <input type="number" value="${product.quantity || 1}" min="1" class="form-control quantity-input" data-index="${index}" style="width: 70px;">
                        <strong class="item-total-price">$${itemTotal.toFixed(2)}</strong>
                    </div>
                    <div class="ms-auto">
                        <button class="btn btn-outline-danger btn-sm remove-from-cart-btn" data-index="${index}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);

                totalCart += itemTotal;
            });
        }

        totalCartPriceElement.textContent = `$${totalCart.toFixed(2)}`;
        shippingPriceElement.textContent = `$${shipping.toFixed(2)}`;
        totalAmountPriceElement.textContent = `$${(totalCart + shipping).toFixed(2)}`;

        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const indexToRemove = parseInt(e.currentTarget.dataset.index);
                const cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.splice(indexToRemove, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCartItems();
            });
        });

        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const newQuantity = parseInt(e.target.value);
                const indexToUpdate = parseInt(e.target.dataset.index);
                
                if (newQuantity >= 1) {
                    const cart = JSON.parse(localStorage.getItem('cart')) || [];
                    cart[indexToUpdate].quantity = newQuantity;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    renderCartItems();
                } else {
                    e.target.value = 1;
                }
            });
        });
    }

    renderCartItems();
});