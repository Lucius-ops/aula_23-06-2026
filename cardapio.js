const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Escolha (1-Pizza, 2-Hambúrguer, 3-Salada, 4-Refrigerante): ", opcao => {
    readline.question("Quantidade: ", qtd => {

        switch (Number(opcao)) {
            case 1:
                console.log("Pizza");
                console.log("Pedido tradicional");
                break;
            case 2:
                console.log("Hambúrguer");
                console.log("Pedido tradicional");
                break;
            case 3:
                console.log("Salada");
                console.log("Pedido saudável");
                break;
            case 4:
                console.log("Refrigerante");
                break;
            default:
                console.log("Opção inválida");
                readline.close();
                return;
        }

        console.log(Number(opcao) === 4 ? "Bebida escolhida" : "Alimento escolhido");
        console.log("Quantidade:", qtd);

        readline.close();
    });
});