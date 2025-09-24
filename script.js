let carrinho = [];

function adicionarAoCarrinho(item, preco) {
  carrinho.push({ item, preco });
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total");
  lista.innerHTML = "";

  let total = 0;
  carrinho.forEach((pedido) => {
    total += pedido.preco;
    const li = document.createElement("li");
    li.innerText = `${pedido.item} - R$ ${pedido.preco.toFixed(2)}`;
    lista.appendChild(li);
  });

  totalEl.innerText = total.toFixed(2);
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const numero = "5581999999999"; // Substitua pelo número da pizzaria
  let mensagem = "Olá! Gostaria de fazer o seguinte pedido:%0A";
  carrinho.forEach((p) => {
    mensagem += `- ${p.item} - R$ ${p.preco.toFixed(2)}%0A`;
  });

  const total = carrinho.reduce((acc, val) => acc + val.preco, 0);
  mensagem += `%0ATotal: R$ ${total.toFixed(2)}`;

  const url = `https://wa.me/${numero}?text=${mensagem}`;
  window.open(url, "_blank");
}
