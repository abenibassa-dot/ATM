
let balance = 10000;

function withdraw(){
  let p = pin.value;
  let a =Number(amount.value);
  if(p != "12341234"){
    msg.innerText = "Invalid PIN code";
    msg.style.color = "red";
  }
  else if(a > 10000){
    msg.innerText = "you can't order above your limitation!";
    msg.style.color = "yellow";
  }
  else if(a <= 0){
    msg.innerText = "Enter valid amount";
    msg.style.color = "red";
  }
  else{
    balance -= a;
    msg.innerText = "Withdrawal successful! Balance: " + balance;
    msg.style.color = "green";
  }
}
function retry(){
  pin.value = "";
  amount.value = "";
  msg.innerText = "";
}
function check(){
  msg.innerText="your balance is" + balance;
}

