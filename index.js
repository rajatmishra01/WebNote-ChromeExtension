let mylead = []
const saveel = document.getElementById("input-btn")
const inputel = document.getElementById("input-el")
const leadel=document.getElementById("leads")
const deletel=document.getElementById("delete-btn")
// const tabel = document.getElementById("tab-btn")


//this function can be used only when the html tag has a an option named onclick="save-btn"
// <button id="input-btn" onclick="savebtn()">SAVE</button> SYNTAX

// function savebtn(){
//     console.log("button  clicked")
// }


// this function might get fixed and used in future

// tabel.addEventListener("click",function(){

//     chrome.tabs.query({active:true , currentWindow:true}, function(tabs){
//         console.log(tabs[0].url)
//         mylead.push(tabs[0].url)
//         localStorage.setItem("leads", JSON.stringify(mylead))
//         render(mylead)

//     })

// })


function render(lead){
    let list = ""
    for(let i=0;i<lead.length;i++){
        // list += "<li><a target= '_blank' href ='" + lead[i] + "'>" + lead[i] + "</a></li> "

        //another method
        list += `
            <li>
                <a target='_blank' href='${mylead[i]}'>
                    ${mylead[i]}
                </a>
            </li>
        `
    }
    leadel.innerHTML = list

}


const leadls = JSON.parse(localStorage.getItem("leads"))
console.log(leadls)

if (leadls){
    mylead = leadls
    render(mylead)
}

deletel.addEventListener("dblclick", function(){
    localStorage.clear()
    mylead=[]
    render(mylead)

})




saveel.addEventListener("click", function(){
    mylead.push(inputel.value)
    render(mylead)
    inputel.value = ""
    localStorage.setItem("leads", JSON.stringify(mylead))
    console.log(localStorage.getItem("leads"))
    

})


