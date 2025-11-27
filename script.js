
function changeToRed()
{
    document.getElementById('box-1').style.backgroundColor='red';
}
function changeToBlue()
{
  document.getElementById('box-2').style.backgroundColor='blue'; 
}
function changeToGreen()
{
   document.getElementById('box-3').style.backgroundColor='green';
}
function changeToYellow()
{
   document.getElementById('box-4').style.backgroundColor='yellow';
}
function changeHeader()
{
    const l=document.getElementById('nam');
    const text=l.value;
    if(text.length>0)
    document.getElementById('ans').innerHTML = "Hello, "+text;
}
