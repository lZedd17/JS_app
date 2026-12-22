const currencyForm = document.querySelector('#currencyForm');
const amount = document.querySelector('#amount');
const fromCurrency = document.querySelector('#fromCurrency');
const toCurrency = document.querySelector('#toCurrency');
const result = document.querySelector('#result');

currencyForm.addEventListener('submit',  async(e) => {
    e.preventDefault();
    const amountValue = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;
    if( isNaN(amountValue)|| amountValue <= 0){
        result.textContent = 'Введите правильную сумму';
        return;
    }
    try{
    const url = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;
    
    const response = await fetch(url);
    if(!response.ok) {
        throw new Error ('ошибка к прочтению данных')
    }
    const data = await response.json();
    const convertedAmount = amountValue * data.rate;

    result.textContent = convertedAmount.toFixed(2) + ' ' + to;
    }
    catch {
        result.textContent = console.error();
        
    }
})