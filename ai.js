
async function askAI(){

const prompt=document.getElementById("aiPrompt").value

const result=await deepseek(prompt)

document.getElementById("aiResult").innerText=result

}
