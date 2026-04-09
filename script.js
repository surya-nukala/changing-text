var text=document.querySelector('#text')
var btn=document.querySelector('#btn')
var firstMessage=text.textContent
var secondMessage='Eat, sleep and repeat again'

btn.addEventListener('click' ,()=>{
    if(text.textContent===firstMessage){
        text.textContent=secondMessage
    }
    else{
        text.textContent=firstMessage
    }
})