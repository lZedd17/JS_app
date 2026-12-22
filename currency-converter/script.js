const currencyForm = document.querySelector('#currencyForm');
const amount = document.querySelector('#amount');
const fromCurrency = document.querySelector('#fromCurrency');
const toCurrency = document.querySelector('#toCurrency');
const result = document.querySelector('#result');
const convertButton = document.querySelector('#convertButton');

currencyForm.addEventListener('submit',  async(e) => {
    e.preventDefault();
    const amountValue = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;
    if( isNaN(amountValue)|| amountValue <= 0){
        result.textContent = 'Введите правильную сумму';
        return;
    }
    if(from === to) {
         result.textContent = amountValue.toFixed(2) + ' ' + to;
         return 
    }
    try{
        result.textContent = "Загрузка...";
    const url = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;
    convertButton.disabled = true;
    
    const response = await fetch(url);
    if(!response.ok) {
        throw new Error ('ошибка к прочтению данных')
    }
    const data = await response.json();
    const convertedAmount = amountValue * data.rate;

    result.textContent = convertedAmount.toFixed(2) + ' ' + to;
    }
    catch(error) {
        console.error(error)
        result.textContent = 'Произошла ошибка';
    }
    finally {
        convertButton.disabled = false;
    }
})