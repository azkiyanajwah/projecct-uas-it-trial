const loginForm = document.getElementById('login-form');
const loginScreen = document.getElementById('login-screen');
const mainStore = document.getElementById('main-store');
const namaUser = document.getElementById('nama-user-profil');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('login-nama').value;
    localStorage.setItem('userMiloop', nama);
    namaUser.innerText = nama;
    loginScreen.style.display = 'none';
    mainStore.style.display = 'block';
});

let cart = [];
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotal = document.getElementById('cart-total');

document.querySelectorAll('.btn-tambah').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.parentElement;
        const nama = card.getAttribute('data-nama');
        const harga = parseInt(card.getAttribute('data-harga'));
        
        cart.push({ nama, harga });
        updateCart();
        alert(nama + ' berhasil ditambah!');
    });
});

function updateCart() {
    cartCount.innerText = cart.length;
    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.harga;
        cartItemsContainer.innerHTML += `<div class="cart-item">${item.nama} - Rp ${item.harga.toLocaleString()}</div>`;
    });
    cartTotal.innerText = 'Rp ' + total.toLocaleString();
}

const modalCart = document.getElementById('modal-cart');
document.getElementById('cart-btn').addEventListener('click', () => modalCart.style.display = 'flex');
document.getElementById('close-cart').addEventListener('click', () => modalCart.style.display = 'none');

const modalProfil = document.getElementById('modal-profil');
document.getElementById('profile-btn').addEventListener('click', () => modalProfil.style.display = 'flex');
document.getElementById('close-profil').addEventListener('click', () => modalProfil.style.display = 'none');

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('cart-view').style.display = 'none';
    document.getElementById('payment-view').style.display = 'block';
});

document.getElementById('btn-selesai-bayar').addEventListener('click', () => {
    alert('Terima kasih! Pesanan akan segera diproses.');
    location.reload();
});