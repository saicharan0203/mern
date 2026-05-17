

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