const button=document.querySelector("button")
button.addEventListener('click',()=>
{
  const height=document.getElementById('height1')
  const num1=Number(height.value)
  const weight=document.getElementById('weight1')
  const num2=Number(weight.value)
    const res=(num2)/(num1*num1)
  
    const result1=document.getElementById('result')
    
    result1.textContent="Result :"+res.toFixed(1)
})