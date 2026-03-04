// let buttonCount = document.getElementById("button-count");\

 let url ="https://openapi.programming-hero.com/api/levels/all";
fetch(url)
.then(Response => Response.json())
.then(data => button(data.data))

  let removeActiveClass = () => {
     let buttons = document.querySelectorAll(".lession-btn");
    
        buttons.forEach(button => {
          button.classList.remove("btn-active");
        })
    
  }




 let button = (detels) => {
//   console.log(data);
   let buttonCount = document.getElementById("button-count");
   buttonCount.innerHTML = " ";
   detels.forEach(detel => {
    let div = document.createElement("div");
    div.innerHTML = `
     <button id="lesson-${detel.level_no}" onclick="clickButton(${detel.level_no})" class="btn btn-outline btn-secondary lession-btn "><i class="fa-solid fa-book"></i>lession_no ${detel.level_no}</button>

    `
    buttonCount.appendChild(div);
   });
 }


 let clickButton = (id) => {
    // alert("you click the button")
    let url = `https://openapi.programming-hero.com/api/level/${id}`;
   
    fetch(url)
    .then(Response => Response.json())
    .then(data => english(data.data))
    removeActiveClass();
    let onclickButton = document.getElementById(`lesson-${id}`);
    onclickButton.classList.add("btn-active");
    

   let english = (vucavulari) => {
           let choloooenglis = document.getElementById("cholooo-englis");
            choloooenglis.innerHTML = " ";
                    if(vucavulari.length === 0){
                        choloooenglis.innerHTML = `
                          
                        <div class="w-[1200px] h-[100px] m-auto bg-slate-200 my-[50PX]">
                          <img src = "assest/english-Janala-code/assets/alert-error.png" class="w-[80px] h-[80px] m-auto">
                         <p class="text-center font-bold">A LESSON A KUNO VUCAVULARI ADD KORA HOI NI</p>
                         <H1 class="text-center font-bold text-3xl">NEXT LESSION JAN</H1>
              </div>
                        `;
           }

           vucavulari.forEach(vuca => {
            let div = document.createElement("div");
            div.innerHTML = `
 
                 
                     <div class="w-[200px] h-[150px] bg-gray-200 justify-center items-center text-center border-2 rounded-md my-[10px] m-auto">
                    <h1 class="text-2xl font-bold">${vuca.id}</h1>
                    
                    <h1 class=" font-bold">${vuca.word ? vuca.word : ' word not available'}</h1>
                    <h1 class="font-bold">${vuca.pronunciation ? vuca.pronunciation : ' pronunciation not available'}</h1>
                    <h1 class="font-bold">${vuca.meaning ? vuca.meaning : ' meaning not available'}</h1>
                  
                     <div class="flex justify-between my-[10px]  mx-[3px]">
                        <button onclick="showDetails(${vuca.id})" class="btn btn-sm"><i class="fa-solid fa-circle-question"></i></button>
                        <button onclick="pronounceWord('${vuca.word}')" class="btn btn-sm"><i class="fa-solid fa-volume-high"></i></button>
                    </div>
              
            </div>


           
             
            
            `;
           choloooenglis.appendChild(div);
           })
         
   }
    

 }
let showDetails = async(id) => {
  let url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    const Response = await fetch(url);
    const data = await Response.json();
   showDetails2(data.data);
};
let showDetails2 = (posts) => {
   
  let detelscontener = document.getElementById("detels_contener");
   detelscontener.innerHTML = `
           <div>Mening</div>
      <div>${posts.word}</div>
      
      <div>${posts.pronunciation}</div>
      <div>${posts.meaning}</div>
     
      <br>
      <span class="btn">sympotam1</span>
      <span class="btn">sympotam2</span>
      <span class="btn">sympotam3</span>
        <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
        <button class="btn mx-[400px]">Close</button>
      </form>
   
   `;
   document.getElementById("my_modal").showModal();
   
  
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


