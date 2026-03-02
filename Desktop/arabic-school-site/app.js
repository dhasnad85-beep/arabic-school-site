function show(id){

document.querySelectorAll("section").forEach(s=>{

s.classList.add("hidden")

})

document.getElementById(id).classList.remove("hidden")

}

let points=0

function addPoints(p){

points+=p

saveScore(points)

}

function saveScore(score){

db.collection("scores").add({

name:"طالبة",
score:score

})

loadBoard()

}

function loadBoard(){

db.collection("scores")

.orderBy("score","desc")

.limit(10)

.get()

.then(snapshot=>{

let html=""

snapshot.forEach(doc=>{

let d=doc.data()

html+=<div class="card">${d.name} - ${d.score}</div>

})

document.getElementById("board").innerHTML=html

})

}