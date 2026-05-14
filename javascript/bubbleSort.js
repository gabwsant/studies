const bubbleSort = (lista) => {
    let n = lista.length;
    let houveTroca;
    
    for (let i = 0; i < n; i++){
        houveTroca = true;
        for (let j = 0; j < n - 1; j++) {
            if (lista[j] > lista[j + 1]) {
                houveTroca = false;
                let aux = lista[j];
                lista[j] = lista[j + 1];
                lista[j + 1] = aux;
            }
        }
        if (houveTroca) { return lista }
        n--;
    }
    return lista;
}

console.log(bubbleSort([11, 3, 12, 2, 1, 6, 7, 4, 8]));