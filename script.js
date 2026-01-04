// All Products Data
const allProducts = [
    { id: 1, name: "MSI Gaming Desktop Pro", price: 1299, brand: "MSI", image: "https://i.pinimg.com/1200x/d1/58/5d/d1585dddafc1b5e761f9afda4ee98fd0.jpg" },
    { id: 2, name: "MSI Trident X", price: 1599, brand: "MSI", image: "https://i.pinimg.com/1200x/e9/ce/4f/e9ce4fb954d3d7fcb13669fb32e4ba53.jpg" },
    { id: 3, name: "MSI Infinite S", price: 1099, brand: "MSI", image: "https://i.pinimg.com/736x/37/f8/94/37f894d3a8176e7e7ccbef50dfe47715.jpg" },
    { id: 4, name: "MSI Infinite S", price: 1999, brand: "MSI", image: "https://i.pinimg.com/1200x/bf/4e/46/bf4e464684aed6a22895e21dcdffdca9.jpg" },
    { id: 5, name: "MSI Infinite S", price: 1899, brand: "MSI", image: "https://i.pinimg.com/1200x/3f/0b/60/3f0b60e73bc8f244f231be64f55fd265.jpg" },
    { id: 6, name: "MSI Infinite S", price: 1799, brand: "MSI", image: "https://i.pinimg.com/1200x/e9/ce/4f/e9ce4fb954d3d7fcb13669fb32e4ba53.jpg" },
    { id: 7, name: "ASUS ROG Strix GA35", price: 1499, brand: "ASUS ROG", image: "https://i.pinimg.com/1200x/8e/97/96/8e979688bb06e3061ab13586c268af12.jpg" },
    { id: 8, name: "ASUS ROG Strix GA35", price: 1499, brand: "ASUS ROG", image: "https://i.pinimg.com/1200x/8e/97/96/8e979688bb06e3061ab13586c268af12.jpg" },
    { id: 9, name: "ASUS ROG Huracan G21", price: 1799, brand: "ASUS ROG", image: "https://i.pinimg.com/736x/20/4f/86/204f86872527149e6abf7db2c084286f.jpg" },
    { id: 10, name: "ASUS ROG Huracan G21", price: 1799, brand: "ASUS ROG", image: "https://i.pinimg.com/1200x/5a/e5/24/5ae524e261fd26cbe8fab1d986846d41.jpg" },
    { id: 11, name: "ASUS ROG Huracan G21", price: 1799, brand: "ASUS ROG", image: "https://i.pinimg.com/1200x/7e/9a/1a/7e9a1a1c7b1ef3963083d545e955a5e9.jpg" },
    { id: 12, name: "ASUS ROG Huracan G21", price: 1799, brand: "ASUS ROG", image: "https://i.pinimg.com/736x/73/c2/64/73c2648d9f88cf094fd2b57b6c177554.jpg" },
    // { id: 13, name: "ASUS ROG Strix GL10", price: 1199, brand: "ASUS ROG", image: "https://i.pinimg.com/1200x/a5/fc/f8/a5fcf8b52d7ad78df4017fbfeeb58f13.jpg" },
    { id: 13, name: "MUS ThinkCentre M90", price: 899, brand: "MUS", image: "https://i.pinimg.com/1200x/d7/7e/c5/d77ec53bbd398778f4cf1852bb41fb97.jpg" },
    { id: 14, name: "MUS ThinkCentre M90", price: 899, brand: "MUS", image: "https://i.pinimg.com/1200x/d7/7e/c5/d77ec53bbd398778f4cf1852bb41fb97.jpg" },
    { id: 15, name: "MUS Legion T5", price: 1399, brand: "MUS", image: "https://i.pinimg.com/736x/b5/f8/21/b5f821c85447f7d85a2b84c003109d9c.jpg" },
    { id: 16, name: "MUS IdeaCentre 5", price: 799, brand: "MUS", image: "https://i.pinimg.com/1200x/ad/14/8e/ad148e01360d4273d3d874c4e75fcf7b.jpg" },
    
];

let filteredProducts = [...allProducts];

// Display products
function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<div class="col-12 text-center"><p class="lead">No products found.</p></div>';
        return;
    }
    
    products.forEach(product => {
        const brandClass = product.brand === 'MSI' ? 'primary' : 
                          product.brand === 'ASUS ROG' ? 'danger' : 'success';
        
        const productCard = `
            <div class="col-md-4 col-lg-3">
                <div class="card product-card">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <span class="badge bg-${brandClass} mb-2">${product.brand}</span>
                        <h5 class="card-title">${product.name}</h5>
                        <h4 class="text-primary">$${product.price}</h4>
                        <a href="../product-detail/index.html?id=${product.id}" class="btn btn-primary w-100">View Details</a>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
}

// Filter and search
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(filteredProducts);
    
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterProducts(searchTerm);
    });
    
    document.getElementById('brandFilter').addEventListener('change', function(e) {
        filterProducts();
    });
});

function filterProducts(searchTerm = '') {
    const brandFilter = document.getElementById('brandFilter').value;
    
    filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.brand.toLowerCase().includes(searchTerm);
        const matchesBrand = brandFilter === 'all' || product.brand === brandFilter;
        return matchesSearch && matchesBrand;
    });
    
    displayProducts(filteredProducts);
}

