
let patients=[]

function addPatient(){

const name=document.getElementById("name").value
const phone=document.getElementById("phone").value

patients.push({name,phone})

render()

}

function render(){

const ul=document.getElementById("patients")
ul.innerHTML=""

patients.forEach(p=>{

const li=document.createElement("li")
li.innerText=p.name+" "+p.phone
ul.appendChild(li)

})

}
