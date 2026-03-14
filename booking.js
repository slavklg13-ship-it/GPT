
let appointments=[]

function book(){

const patient=document.getElementById("patient").value
const date=document.getElementById("date").value

appointments.push({patient,date})

render()

}

function render(){

const ul=document.getElementById("appointments")
ul.innerHTML=""

appointments.forEach(a=>{

const li=document.createElement("li")
li.innerText=a.patient+" "+a.date
ul.appendChild(li)

})

}
