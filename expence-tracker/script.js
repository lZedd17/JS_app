const expenseForm = document.querySelector('#expenseForm');
const expenseName = document.querySelector('#expenseName');
const expenseAmount = document.querySelector('#expenseAmount');
const expenseCategory = document.querySelector('#expenseCategory');
const expenseList = document.querySelector('#expenseList');
const totalAmount = document.querySelector('#totalAmount')
const clearButton = document.querySelector('#clearButton')
const emptyMessage = document.querySelector('#emptyMessage')

let expenses = JSON.parse(localStorage.getItem('expenses'))|| [];

expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    if(name === '' || amount <= 0) return;
    let expense = {
        id: Date.now(),
        name,
        amount,
        category
    }

    expenses.push(expense);
    saveExpenses();
    renderExpenses();
    expenseForm.reset();
})

function renderExpenses(){
    expenseList.innerHTML = '';
    expenses.forEach((expense, index) => {
        const expenseItem = document.createElement('li');
        expenseItem.classList.add('expense-item');
        expenseList.append(expenseItem)

        const expenseInfo = document.createElement('div');
        expenseInfo.classList.add('expense-info');

        const nameElement = document.createElement('span');
        nameElement.classList.add('expense-name');
        nameElement.textContent= expense.name

        const categoryElement = document.createElement('span');
        categoryElement.classList.add('expense-category');
         categoryElement.textContent= expense.category;

        const amountElement = document.createElement('span');
        amountElement.classList.add('expense-price');
        amountElement.textContent= expense.amount.toFixed(2) +  '₴';


        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent= "Удалить";

        deleteButton.addEventListener('click', ()=> {expenses.splice(index,1)
        saveExpenses();
        renderExpenses();
        
    })
        
        expenseItem.append(expenseInfo,amountElement, deleteButton);

        expenseInfo.append(nameElement, categoryElement) ;

   
    })
    const totalElement = document.querySelector('#totalAmount')
        const total = expenses.reduce((acc, expense) => acc + expense.amount,0);
        totalElement.textContent = total.toFixed(2);
        if(expenses.length === 0) {
            emptyMessage.hidden = false
        } else {
            emptyMessage.hidden = true
        }
}

clearButton.addEventListener('click', () => {
    if(!confirm('Очистить все расходы')) return 
     expenses = [];
     saveExpenses();
     renderExpenses();
})

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

renderExpenses();


