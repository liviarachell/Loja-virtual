// Adicionar ao carrinho
function addCarrinho(produto) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Produto adicionado ao carrinho!");
}

// Mostrar carrinho
function mostrarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    lista.innerHTML = "";

    carrinho.forEach(produto => {
        let item = document.createElement("li");
        item.textContent = produto;
        lista.appendChild(item);
    });
}

// Limpar carrinho
function limparCarrinho() {
    localStorage.removeItem("carrinho");
    mostrarCarrinho();
}

// Login simples
function login() {
    alert("Login realizado com sucesso!");
    window.location.href = "index.html";
}