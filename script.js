//conectar com API do Dólar simulando um NO-SQL

fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)

    document.getElementById('ValorDólar').innerHTML = "R$"+ economia.USDBRL.bid
})