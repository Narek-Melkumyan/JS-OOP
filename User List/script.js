"use strict"

function MyApp(args=[]){
    if(!Array.isArray(args)){
        throw new Error("tasks must be an array");
    }
   this.name = "MyApp"
    this.tasks =args


}

MyApp.prototype.addTask=  function (value){
    let data={
        id:Date.now(),
        value:value
    }
    this.tasks.push(data)
    return data

}
MyApp.prototype.search =  function (q){
return this.tasks.filter(task => task.id === q)

}

MyApp.prototype.save=  function (){
    localStorage.setItem("myApp",JSON.stringify(this.tasks))

}
MyApp.load=  function (){

    if(localStorage.getItem("myApp")){
       return JSON.parse(localStorage.getItem("myApp"))
    }
    return []
}
MyApp.prototype.sort=  function (value){


}

//asc,desc
MyApp.prototype.updateTask=  function (id,value){
   const task= this.tasks.find(res=>res.id===id)
    if(!task){
        throw new Error("not found")
    }
    task.value=value
    return task
}
MyApp.prototype.find=  function (id){
   const task= this.tasks.find(res=>res.id===id)
    if(!task){
        throw new Error("not found")
    }
   return task
}
MyApp.prototype.getTasks=  function (id,value){
  return this.tasks
}
MyApp.prototype.destroy=  function (id){
this.tasks=this.tasks.filter(task => task.id !== id)
}



const app=new MyApp(MyApp.load());



//dom

const $=s=>document.querySelector(s)



$('#saveBtn').onclick = function(){
    let state=this.getAttribute('data-update')
    if(state){
        update(state)
    }else{
        create()
    }



}
function create(){
    const listVal=$('#valueInput')
    let data=app.addTask(listVal.value)
    listVal.value=''
    app.save()
    addList(data)
}
document.body.onload=()=>{
    $('#lists').innerHTML=``
    app.getTasks().forEach(data=>{
        addList(data)
    })
}


function addList(data){

    $('#lists').innerHTML+=`
            <li>
                <span class="title" data-id="${data.id}">${data.value}</span>
                <div>
                <button data-role="delete" data-id="${data.id}">X</button>
                <button data-role="edit" data-id="${data.id}">edit</button>
                </div>
            </li>
`
}

$('#lists').onclick=function(e){
    if(e.target.getAttribute('data-role')==='delete'){
        desctroy(e.target)
    }
    if(e.target.getAttribute('data-role')==='edit'){
        edit(e.target)
    }
}





function edit(el){
    let id= +el.dataset.id;
    let find=app.find(id)
    const listVal=$('#valueInput')
    listVal .value=find.value
    $('#saveBtn').setAttribute('data-update',find.id)
}
function update(id){
    const listVal=$('#valueInput')

    let state=app.updateTask(+id,listVal.value)
    if(!state){
        return
    }
    $(`.title[data-id="${id}"]`).innerHTML=listVal.value
    app.save()
    listVal.value=''
    $('#saveBtn').removeAttribute('data-update')
}







function desctroy(el){

    let id= +el.dataset.id;
    app.destroy(id)
    app.save()
    el.closest('li').remove()
}