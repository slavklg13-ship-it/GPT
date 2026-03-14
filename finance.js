
let payments=[]

function addPayment(){

const amount=document.getElementById("amount").value

payments.push({amount})

render()

}

function render(){

const ul=document.getElementById("payments")
ul.innerHTML=""

payments.forEach(p=>{

const li=document.createElement("li")
li.innerText=p.amount
ul.appendChild(li)

})

}
