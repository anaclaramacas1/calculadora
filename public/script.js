let ultimoResultado = null;


function calcular() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (!peso || !altura) {
    alert('Preencha os campos!');
    return;
  }

  const imc = peso / (altura * altura);

  let classificacao = '';

  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
  } else if (imc < 24.9) {
    classificacao = 'Peso normal';
  } else if (imc < 29.9) {
    classificacao = 'Sobrepeso';
  } else {
    classificacao = 'Obesidade';
  }

  document.getElementById('resultado').textContent =
    `IMC: ${imc.toFixed(2)} - ${classificacao}`;

  ultimoResultado = {
    peso,
    altura,
    imc: imc.toFixed(2),
    classificacao
  };
}


async function salvar() {
  if (!ultimoResultado) {
    alert('Calcule primeiro!');
    return;
  }

  try {
    const resposta = await fetch('/imc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ultimoResultado)
    });

    const dados = await resposta.json();

    alert(dados.mensagem);

    carregar();
  } catch (erro) {
    console.error(erro);
    alert('Erro ao salvar!');
  }
}


async function carregar() {
  try {
    const resposta = await fetch('/imc');
    const dados = await resposta.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    dados.forEach(item => {
      const li = document.createElement('li');
      li.textContent =
        ` IMC: ${item.imc}|Peso: ${item.peso} | Altura: ${item.altura} `;

      lista.appendChild(li);
    });

  } catch (erro) {
    console.error(erro);
  }
}

document.addEventListener('DOMContentLoaded', carregar);