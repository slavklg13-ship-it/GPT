
async function deepseek(prompt){

const response = await fetch("https://api.deepseek.com/v1/chat/completions",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + CONFIG.DEEPSEEK_API_KEY
},
body:JSON.stringify({
model:"deepseek-chat",
messages:[{role:"user",content:prompt}]
})
})

const data = await response.json()
return data.choices[0].message.content

}
