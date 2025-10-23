let precoProduto = 79.99;


let desconto = 0.15;


let valorDesconto = precoProduto * desconto;


let precoFinal = precoProduto - valorDesconto;


console.log(`O preço do produto é R$: ${precoProduto}\n Com desconto de 15%, o preço final é R$ ${precoFinal.toFixed (2)}.`);