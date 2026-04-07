const frutas = ['maçã', 'banana', 'laranja'];

const lista = document.getElementById('lista-frutas');

frutas.forEach ((frutas, indice) =>{
    console.log(`${indice}: ${frutas}`);

    const item = document.createElement('li');
    item. textContent = `${indice + 1}: - ${fruta}`;
    lista.appendChild(item);
}
);