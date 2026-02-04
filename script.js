let root=document.querySelector("#root")

for(let i=1; i<729; i++) {

    let block = document.createElement("div")

    block.classList.add("block");

block.addEventListener("mouseover",()=>{
    block.style.background= "none";
});
block.addEventListener("mouseout",() =>{
    setTimeout(() =>{
        block.style.background="grey";
    } ,3000);
});
 
root.append(block);
}