import { aiparametermodal } from "/ui.js";
import { loedddachboard, keyapi, post_and_getAI } from "/api.js";
import { Submitvalidation } from "/form.js";


aiparametermodal()
Submitvalidation()
keyapi()




export function setselectedprojet(projet) { localStorage.setItem("setselectedprojet", JSON.stringify(projet)) }
export function setstocageprojet(projet) { localStorage.setItem("projets", JSON.stringify(projet)); }
export let projets = JSON.parse(localStorage.getItem("projets")) || [];
const selectedprojet = JSON.parse(localStorage.getItem("setselectedprojet")) || null



// affichageDachBoerd mn localStorage
affichageDachBoerd(projets)

export function affichageDachBoerd(data) {
   const projectslist = document.getElementById("projectslist")
   if (!projectslist) { return }
   data.forEach(projet => {

      const cart = document.createElement("div")
      cart.className = "project p-4 border rounded"
      cart.innerHTML = `
      <h2 class="text-xl font-bold">${projet.projectName}</h2>
      <p>Nombre de tâches : ${projet.tasks.length}</p>
      <p>Heures estimées : ${projet.totalEstimatedHours}h</p>
      <button type="button"class="btn-review mt-3 px-4 py-2 rounded bg-[#5545E6] text-white font-bold">Voir le projet</button>
      `
      projectslist.appendChild(cart)

      // ila drt 3la voir 
      const btnvoir = cart.querySelector(".btn-review")
      btnvoir.addEventListener("click", (e) => {
         const cartelement = e.target.closest(".project")
         console.log(cartelement)
         setselectedprojet(projet)
         window.location.href = "projetveiw.html"
      
      }
      )
   })
}
kanbanafficher()

function kanbanafficher(){

   const doneblock = document.getElementById("doneblock")
   const todoblock = document.getElementById("todoblock")
   const inprogressblock = document.getElementById("inprogressblock")

if (doneblock) {
   const projetname = document.getElementById("projetname")
   const DURÉE = document.getElementById("DURÉE")
doneblock.innerHTML = ""
todoblock.innerHTML = ""
inprogressblock.innerHTML = ""
   
   projetname.textContent = selectedprojet.projectName
   DURÉE.textContent = (24 / selectedprojet.totalEstimatedHours).toFixed(2)
   const tasks = selectedprojet.tasks
   tasks.forEach(task => {
      if (task.status === "To Do") {
         const todolist = todoblock.childNodes 
         const carttask = document.createElement("div")
         carttask.className = "projecttask bg-white p-4 mb-4 border rounded-xl shadow-sm "
         carttask.setAttribute("draggable", "true")
         carttask.dataset.id = task.id
         carttask.addEventListener(("drag"), (e) => {
            e.dataTransfer.setData("text/plain", task.id)
         })
         carttask.innerHTML = `
         <div class="flex justify-between items-center  mb-2">
         <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-gray-100 text-gray-800">${task.id}</span>
         <span class="text-xs font-bold px-2 py-1 rounded bg-yellow-100 text-yellow-800">${task.priority}</span>
         </div>
         <h3 class="text-lg font-bold text-gray-900 mb-1">${task.title}</h3>
         <p class="text-sm text-gray-600 mb-3">${task.description}</p>
         
         <div class="flex justify-between items-center text-xs text-gray-500 border-t pt-2">
         <span>${task.estimatedTime}h</span>
         <span> ${task.deadline}</span>
         <span>Size: ${task.size}</span>
         </div>
         `
         todoblock.appendChild(carttask)
      }
      else if (task.status === "In Progress") {
         const carttask = document.createElement("div")
         carttask.className = "projecttask bg-white p-4 mb-4 border rounded-xl shadow-sm "
         carttask.setAttribute("draggable", "true")
         carttask.dataset.id = task.id
         carttask.innerHTML = `
         <div class="flex justify-between items-center  mb-2">
         <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-gray-100 text-gray-800">${task.id}</span>
         <span class="text-xs font-bold px-2 py-1 rounded bg-yellow-100 text-yellow-800">${task.priority}</span>
         </div>
         <h3 class="text-lg font-bold text-gray-900 mb-1">${task.title}</h3>
         <p class="text-sm text-gray-600 mb-3">${task.description}</p>
         
         <div class="flex justify-between items-center text-xs text-gray-500 border-t pt-2">
         <span>${task.estimatedTime}h</span>
         <span> ${task.deadline}</span>
         <span>Size: ${task.size}</span>
         </div>
         `
         inprogressblock.appendChild(carttask)

      }
      else {
         const carttask = document.createElement("div")
         carttask.className = "projecttask bg-white p-4 mb-4 border rounded-xl shadow-sm "
         carttask.setAttribute("draggable", "true")
         carttask.dataset.id = task.id
         carttask.innerHTML = `
         <div class="flex justify-between items-center  mb-2">
         <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-gray-100 text-gray-800">${task.id}</span>
         <span class="text-xs font-bold px-2 py-1 rounded bg-yellow-100 text-yellow-800">${task.priority}</span>
         </div>
         <h3 class="text-lg font-bold text-gray-900 mb-1">${task.title}</h3>
         <p class="text-sm text-gray-600 mb-3">${task.description}</p>
         
         <div class="flex justify-between items-center text-xs text-gray-500 border-t pt-2">
         <span>${task.estimatedTime}h</span>
         <span> ${task.deadline}</span>
         <span>Size: ${task.size}</span>
         </div>
         `
         doneblock.appendChild(carttask)

      }
   });
   edittask()
}}


// demo
const btndemo = document.getElementById("btndemo")
btndemo.addEventListener("click", () => {
   loedddachboard("/data/sample-plan.json")
   console.log("demo");
})





function edittask(){
const touttacks = document.querySelectorAll(".projecttask")
touttacks.forEach((task) => {
   task.addEventListener("click", (e) => {
      const cart = e.target.closest(".projecttask")
      let taskselecter = selectedprojet.tasks.find((taskbyid) => taskbyid.id === cart.dataset.id)
      console.log(selectedprojet);
      console.log(taskselecter);

      showTaskModalById(taskselecter)
      closeandsavetheedits(taskselecter,selectedprojet,projets)

   })

})
}

function showTaskModalById(task) {
   console.log(task)
   console.log(selectedprojet);
   const dialog = document.getElementById("editTaskDialog")

   if (!dialog) return;
   const titleInput = document.getElementById("editTaskTitle");
   const descInput = document.getElementById("editTaskDescription");
   const priorityInput = document.getElementById("editTaskPriority");
   const importanceInput = document.getElementById("editTaskImportance");
   const sizeInput = document.getElementById("editTaskSize");
   const timeInput = document.getElementById("editTaskEstimatedTime");
   const deadlineInput = document.getElementById("editTaskDeadline");
   const statusInput = document.getElementById("editTaskStatus");

   titleInput.value = task.title;
   descInput.value = task.description;
   priorityInput.value = task.priority;
   importanceInput.value = task.importance;
   sizeInput.value = task.size;
   timeInput.value = task.estimatedTime;
   deadlineInput.value = task.deadline;
   statusInput.value = task.status;

   dialog.showModal();

}
function closeandsavetheedits(taskselecter,selectedprojet,projets) {
   const dialog = document.getElementById("editTaskDialog")

   const closeEditDialogBtn = document.querySelectorAll(".closeEditDialogBtn")
 closeEditDialogBtn.forEach(btn => {
    btn.addEventListener("click", () => {
       dialog.close()
    })
   
 });
   const savebtn = document.getElementById("savebtn")
   savebtn.addEventListener("click", (e)=>{
      e.preventDefault()
         const titleInput = document.getElementById("editTaskTitle");
   const descInput = document.getElementById("editTaskDescription");
   const priorityInput = document.getElementById("editTaskPriority");
   const importanceInput = document.getElementById("editTaskImportance");
   const sizeInput = document.getElementById("editTaskSize");
   const timeInput = document.getElementById("editTaskEstimatedTime");
   const deadlineInput = document.getElementById("editTaskDeadline");
   const statusInput = document.getElementById("editTaskStatus");


   taskselecter.title=titleInput.value
   taskselecter.description=descInput.value
   taskselecter.priority=priorityInput.value
   taskselecter.importance=importanceInput.value
   taskselecter.size=sizeInput.value
   taskselecter.estimatedTime=timeInput.value
   taskselecter.deadline=deadlineInput.value
   taskselecter.status=statusInput.value
   console.log(selectedprojet);
   setselectedprojet(selectedprojet)
   
   projets = projets.map((p) => p.projectName === selectedprojet.projectName ? selectedprojet : p)
      setstocageprojet(projets)
      kanbanafficher()
})
}