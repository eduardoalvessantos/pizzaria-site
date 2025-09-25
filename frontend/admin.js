async function carregarPedidos() {
  try {
    const resposta = await fetch("http://localhost:3000/api/pedidos");
    const pedidos = await resposta.json();

    const tabela = document.querySelector("#tabela-pedidos tbody");
    tabela.innerHTML = "";

    pedidos.forEach((pedido) => {
      const tr = document.createElement("tr");
      const itens = pedido.itens.map(i => `${i.nome} (R$ ${i.preco.toFixed(2)})`).join(", ");

      tr.innerHTML = `
        <td>${pedido.id}</td>
        <td>${pedido.nomeCliente}</td>
        <td>${itens}</td>
        <td>R$ ${pedido.total.toFixed(2)}</td>
        <td>${pedido.status}</td>
        <td>
          <button onclick="atualizarStatus(${pedido.id}, 'Em preparo')">👨‍🍳 Preparar</button>
          <button onclick="atualizarStatus(${pedido.id}, 'Saiu para entrega')">🚚 Entregar</button>
          <button onclick="atualizarStatus(${pedido.id}, 'Finalizado')">✅ Finalizar</button>
        </td>
      `;

      tabela.appendChild(tr);
    });

  } catch (err) {
    console.error("Erro ao carregar pedidos:", err);
  }
}

async function atualizarStatus(id, status) {
  try {
    const resposta = await fetch(`http://localhost:3000/api/pedidos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    if (resposta.ok) {
      alert(`Status do pedido ${id} atualizado para "${status}"`);
      carregarPedidos();
    } else {
      alert("Erro ao atualizar status!");
    }
  } catch (err) {
    console.error("Erro:", err);
  }
}

// Carregar pedidos ao abrir
carregarPedidos();
// Atualizar lista a cada 10 segundos
setInterval(carregarPedidos, 10000);
