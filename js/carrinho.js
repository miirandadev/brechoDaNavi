// Modal

const lockLink = document.querySelector('.a-lock');
const modal = document.getElementById('modal-lgpd');
const closeModal = document.querySelector('.close-modal');

lockLink.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

//CArrinho
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}


function renderCart() {
  const cart = getCart();
  const empty = document.getElementById('cart-empty');
  const content = document.getElementById('cart-content');
  const itemsContainer = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (cart.length === 0) {
    empty.style.display = 'block';
    content.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  content.style.display = 'block';
  itemsContainer.innerHTML = '';

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <img src="${item.image}">
      <div>
        <h4>${item.name}</h4>
        <p>Qtd: ${item.qty}</p>
        <p>R$ ${(item.price * item.qty).toFixed(2)}</p>
      </div>
    `;
    itemsContainer.appendChild(div);
  });

  totalEl.innerText = `R$ ${total.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", renderCart);
