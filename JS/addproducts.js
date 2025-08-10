document.addEventListener('DOMContentLoaded', () => {

    const addProductForm = document.getElementById('add-product-form');

    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('product-name').value;
        const price = parseFloat(document.getElementById('product-price').value);

        const imageName = document.getElementById('product-image-link').value;

        const imagePath = `products/${imageName}`;

        if (!name || isNaN(price) || !imageName) {
            Swal.fire('Error', 'Please fill in all fields correctly.', 'error');
            return;
        }

        let products = JSON.parse(localStorage.getItem('products')) || [];
        
        const lastProduct = products.length > 0 ? products[products.length - 1] : null;
        const nextId = lastProduct ? lastProduct.id + 1 : 1;

        const newProduct = {
            id: nextId,
            name: name,
            price: price,
            image: imagePath 
        };

        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));

        Swal.fire({
            title: 'Success!',
            text: 'New product added successfully.',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500
        }).then(() => {
            window.location.href = 'products.html';
        });
    });
});