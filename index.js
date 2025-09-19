import {menuArray} from "./data.js";
// console.log(menuArray)
let isClicked
const menuSelection=document.getElementById("footer")
// --------------------------creating main function and Html with data-------------------------
function createAmenu(arr){
    const listHtml=document.getElementById('main')
    const menuList=arr.map(function(aList,id){        
        return `
                <div id="menu">
                    <div id='iconMeal' data-incre=${aList.id} >${aList.emoji} </div>
                    <div id='menuText' data-incre=${aList.id} >
                        <div id='name' data-incre=${aList.id} >${aList.name}</div>
                        <div id='indgr' data-incre=${aList.id} >${aList.ingredients}</div>
                        <div id='price' data-incre=${aList.id} >${aList.price}</div>                    
                        <div id='orderId' hidden >${aList.id}</div>                    
                    </div>
                    <div id='iconPlus' data-incre=${aList.id} >
                        <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#9e9e9eff" data-incre=${aList.id}><path d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/ data-incre=${aList.id}></svg>
                    </div>
                </div>  
        `           
    }).join('')
    listHtml.innerHTML=menuList
    // -------------directoring  the menu selection-----------------
    document.addEventListener("click",function(e){
        handleClickMenu(e.target.dataset.incre)        
        if(e.target.id=="btn"){
            // console.log(e.target.id)
            cardDetails()
        }
        if(e.target.id=="btn-submit"){
            // console.log(e.target.id)
            validateForm()
        }
        if(e.target.id=="btn-cancel"){
            // console.log(e.target.id)
            closeForm()
        }
        if(e.target.id==='11'||e.target.id==='12'||e.target.id==='13'||e.target.id==='14'||e.target.id==='15'){
            let num=parseInt(e.target.id)
            if(isClicked){
                for(let i=11; i<=num; i++){
                    let id=i.toString()
                    document.getElementById(id).classList.add("star")
                    document.getElementById(id).classList.remove("square")  
                    isClicked=!isClicked             
                }
            }
        }
    })
}
//-------------------gettin the menu & enable the order price ---------------------------
function handleClickMenu(aList){
       // console.log(aList)
    if(aList==0){
        const totalDiscount=(menuArray[2].price+menuArray[0].price)*15/100
        const total=(menuArray[2].price+menuArray[0].price)-totalDiscount
        isClicked ? menuSelection.innerHTML= `
         <div>
            <h3>Your Order</h3>
            <p>${menuArray[2].name}....... ${menuArray[2].price} </p> 
            <hr>
            <p>Total price:                ${menuArray[2].price} </p>          
         </div>
         <div type="button" id="btn"  >Complete Order</div>
          <div id="card-details"></div>
        `
        : menuSelection.innerHTML=    `
         <div>
            <h3>Your Order</h3>
            <p>${menuArray[0].name}.......${menuArray[0].price}</p> 
            <p>${menuArray[2].name}.......${menuArray[2].price} </p> 
            <hr>
            <p>%15 Total Discount:                ${totalDiscount} </p>          
            <p>Total price:                ${total} </p>          
         </div> 
         <div type="button" id="btn" >Complete Order</div>
         <div id="card-details"></div>
        ` 
    
        isClicked=!isClicked;    
    }else if(aList==1){ 
        const totalDiscount=(menuArray[2].price+menuArray[1].price)*15/100
        const total=(menuArray[2].price+menuArray[1].price)-totalDiscount
        
        isClicked ? menuSelection.innerHTML= `
         <div>
            <h3>Your Order</h3>
            <p>${menuArray[2].name}....... ${menuArray[2].price} </p> 
            <hr>
            <p>Total price:                ${menuArray[2].price} </p>          
         </div>
         <div type="button" id="btn" >Complete Order</div>
          <div id="card-details"></div>
        `
        : menuSelection.innerHTML=    `
         <div>
            <h3>Your Order</h3>
            <p>${menuArray[1].name}.......${menuArray[1].price}</p> 
            <p>${menuArray[2].name}.......${menuArray[2].price} </p> 
            <hr>        
            <p>%15 Total Discount:                ${totalDiscount} </p>          
            <p>Total price:                ${total} </p>          
         </div>
         <div type="button" class="open-buton" id="btn" >Complete Order</div>
         <div id="card-details"></div>
        ` 
        isClicked=!isClicked;
    }else if(aList==2){    
        let total=menuArray[2].price*2 
        isClicked ? menuSelection.innerHTML= `
            <div>
               <h3>Your Order</h3>
               <p>${menuArray[2].name}....... ${menuArray[2].price} </p> 
               <hr>
               <p>Total price:                ${menuArray[2].price} </p>          
            </div>
            <div type="button" id="btn" >Complete Order</div>
             <div id="card-details"></div>
        `
        : menuSelection.innerHTML=    `
         <div>
            <h3>Your Order</h3>
            <p> 2X ${menuArray[2].name}.......${menuArray[2].price} </p> 
            <hr>    
            <p>Total price:                ${total}   
         </div>
         <div type="button" class="open-buton" id="btn" >Complete Order</div>
         <div id="card-details"></div>
        ` 
        isClicked=!isClicked;
    }        
}
//------------------------------------taking the customer information----------------
function cardDetails(){
    document.getElementById("card-details").innerHTML=`
        <div class="form-popup" id="myForm">
          <form action="#" class="form-container" method="post">
            <h1>Enter card detail</h1>

            <label for="customername" name="customername"></label>
            <input type="text" id="customername" placeholder="Enter your name" name="name" required>

            <label for="cardnumber" name="cardnumber"></label>
            <input type="number" placeholder="Enter card number" id="cardnumber" required>

            <label for="cvvnumber" name="cvvnumber"></label>
            <input type="number" placeholder="Enter CVV" id="cvvnumber" required>

            <button type="submit" class="btn" id="btn-submit">Pay</button>
            <button type="button" class="btn cancel" id="btn-cancel">Close</button>
          </form>
        </div>  
    `
    document.getElementById("myForm").style.display = "block";
}
//--------------the final codes: validation, finishing the payment, closing the form--------------
function validateForm() {
  const username = document.getElementById('customername').value
  let userCardNumber = document.getElementById('cardnumber').value;
  let userCvv = document.getElementById('cvvnumber').value;
  if (username&&userCardNumber&&userCvv==""){
    alert("required areas must be filled out")
    }else{
    //   console.log( username)
      writeOn(username)
    }
  }

function writeOn(name){
    // console.log(name)
    menuSelection.innerHTML=`
    <p id='lastcomment'>Thanks, ${name}! Your order is on its way!</p>
    <div id="stars">
        <div class="square"  id='11' >⭐</div>
        <div class="square"  id='12' >⭐</div>
        <div class="square"  id='13' >⭐</div>
        <div class="square"  id='14' >⭐</div>
        <div class="square"  id='15' >⭐</div>
    </div>
    `
}
function closeForm() {
  document.getElementById("myForm").style.display = "none";  
  menuSelection.innerHTML=`
    <div id="stars">
        <div class="square"  id='11' >⭐</div>
        <div class="square"  id='12' >⭐</div>
        <div class="square"  id='13' >⭐</div>
        <div class="square"  id='14' >⭐</div>
        <div class="square"  id='15' >⭐</div>
    </div>
  `
}
createAmenu(menuArray)