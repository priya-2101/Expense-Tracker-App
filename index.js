const state = {
    earnings: 0,
    expense: 0,
    net: 0,
     transctions: [
    // {
    //     id: 4,
    //     text: "Example",
    //     amount: 10,
    //     type:  "credit" ,
    // },
    ],
}; 

let isUpdate = false;


const transctionFormEl = document.getElementById("transctionForm");

const renderTransctions = () =>{
    const transctionContainerEl = document.querySelector(".transctions");
    const netAmountEl = document.getElementById("netAmount");
    const earningEl = document.getElementById("earning");
    const expenseEl = document.getElementById("expense");

    const transctions = state.transctions;

    let earning = 0;
    let expense = 0;
    let net = 0;
    transctionContainerEl.innerHTML = " ";
    transctions.forEach((transction) => {
        const {id, amount, text, type} = transction;
        const isCredit = type === "credit" ? true : false;
        const sign = isCredit ? "+" : "-";

        const transctionEl = `<div class="transction" id="${id}">
                            <div class="content" onclick="showEdit(${id})">
                               <div class="left">
                                <p>${text}</p>
                                <p>${sign}&#8377 ${amount}</p>
                            </div>
                            <div class="status ${isCredit ? "credit": "debit"}">${isCredit ? "C" : "D"}</div>
                            </div>
                              
                            <div class="lower">
                                <div class="icon" onclick="handleUpdate(${id})" >

                                    <span><svg width="50px" height="25px" viewBox="-1.10 -1.10  24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> <path d="M15.4998 5.49994L18.3282 8.32837M3 20.9997L3.04745 20.6675C3.21536 19.4922 3.29932 18.9045 3.49029 18.3558C3.65975 17.8689 3.89124 17.4059 4.17906 16.9783C4.50341 16.4963 4.92319 16.0765 5.76274 15.237L17.4107 3.58896C18.1918 2.80791 19.4581 2.80791 20.2392 3.58896C21.0202 4.37001 21.0202 5.63634 20.2392 6.41739L8.37744 18.2791C7.61579 19.0408 7.23497 19.4216 6.8012 19.7244C6.41618 19.9932 6.00093 20.2159 5.56398 20.3879C5.07171 20.5817 4.54375 20.6882 3.48793 20.9012L3 20.9997Z" stroke="#000000" stroke-width="0.576" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg></span> 
                                </div>

                                <div class="icon" onclick="handleDelete(${id})">

                                <span><svg width="50px" height="30px" viewBox="-1.44  0 26.88 26.88" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.288"></g><g id="SVGRepo_iconCarrier"> <path d="M10 12V17" stroke="#000000" stroke-width="0.8160000000000001" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M14 12V17" stroke="#000000" stroke-width="0.8160000000000001" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M4 7H20" stroke="#000000" stroke-width="0.8160000000000001" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M6 10V18C6 19.6569 7.34315 21 9 21H15C16.6569 21 18 19.6569 18 18V10" stroke="#000000" stroke-width="0.8160000000000001" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#000000" stroke-width="0.8160000000000001" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg></span>

                                </div>
                            </div>
                             
                        </div>`;
        
        earning += isCredit ? amount : 0;
        expense += !isCredit ? amount : 0;
        net = earning - expense ;
        transctionContainerEl.insertAdjacentHTML("afterbegin",transctionEl);
        
    });
    console.log({ net , earning , expense });

     netAmountEl.innerHTML = `&#8377 ${net}`;
     earningEl.innerHTML = `&#8377 ${earning}`;
     expenseEl.innerHTML = `&#8377 ${expense}`;
};

const addTransction = (e) => {
    e.preventDefault();
    const isEarn = e.submitter.id === 'earnBtn' ? true : false;

    console.log(e.submitter.id);

    const formData = new FormData(transctionFormEl);
    const tData = {};

    formData.forEach((value, key) => {
        tData[key] = value;
    });
    const { text, amount } = tData;
    const transction = {
        id: isUpdate ? tid : Math.floor(Math.random()*1000),
        text: text,
        amount: +amount,
        type: isEarn ? "credit" : "debit",
    };

    if(isUpdate){
        const tIndex  = state.transctions.findIndex((t) => t.id === tid);

        state.transctions[tIndex] = transction;
        isUpdate = false;
        tid = null;
    }else{
        state.transctions.push(transction);
    }

    
    renderTransctions();

    transctionFormEl.reset();
    console.log({ state });
};

const showEdit = (id) => {
    console.log("id" , id);
    const selectedTransction = document.getElementById(id);
    const lowerEl = selectedTransction.querySelector(".lower");

    lowerEl.classList.toggle("showTansction");
};

const handleUpdate = (id) => {
    const transction = state.transctions.find((t) => t.id === id);

    const { text , amount} = transction;
    const textInput = document.getElementById("text");
    const amountInput = document.getElementById("amount");
    textInput.value = text;
    amountInput.value = amount;
    tid = id;
    isUpdate = true;
};
const handleDelete = (id) => {
    const filteredTransction = state.transctions.filter((t) => t.id !== id);

    state.transctions = filteredTransction;
    renderTransctions();
};

renderTransctions();

transctionFormEl.addEventListener('submit', addTransction);