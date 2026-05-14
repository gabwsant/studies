const linearSearch = (lista, item) => {
    for(let i = 0; i < lista.length; i++) {
        if (item == lista[i] ) {
            return "Item encontrado na posição: " + i;
        }
    }
    return "Item não encontrado.";
}

console.log(linearSearch([10, 20, 30, 40], 30));