

// function hellobro(name,cb){
//     console.log(name);
//     setTimeout(function(){
//         cb({username : name ,age : 20,id : 1});
//     },2000);
// }
// function posts(id,cb){
//     setTimeout(function(){
//         cb({id : id,post :["post1","post2","post3"]});
//     },2000);
// }
// hellobro("harsh",function(data){

//     console.log(data);
//     posts(data.id, function(post){
//         console.log(post);
//     })
// })

// const pr = new Promise((res,rej)=>{
//     let success = false;
//     if(success){
//         res("success bro");
//     }else{
//         rej("ekkado thappu jarigindi");
//     }
// })
// pr.then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
// })

function checkingInventory(callback){
    setTimeout(()=>{
        console.log("checking inventory....");
        callback();
    },2000);
}
function createOrder(callback){
    setTimeout(()=>{
        console.log("creating order....");
        callback();
    },2000);
}
function chargePayment(callback){
    setTimeout(()=>{
        console.log("charging payment....");
        callback();
    },2000);    
}
function sendInvoice(callback){
    setTimeout(()=>{
        console.log("sending invoice....");
        callback();
    },2000);    
}
function main(){
    checkingInventory(()=>{
         createOrder(()=>{
            chargePayment(()=>{
                sendInvoice(()=>{
                        console.log("all tasks completed successfully");
                })

            })
         });
         
    });
    // createOrder();
    // chargePayment();
    // sendInvoice();
}
main();

fetch("https://randomuser.me/api/?results=5")
.then((response)=>{
    return response.json();
})
.then((data)=>{
    let users = data.results;
    users.forEach((user)=>{
        console.log(user.name.first + " " + user.name.last);
    })

})
.catch((err)=>{
    console.log(err);
})  