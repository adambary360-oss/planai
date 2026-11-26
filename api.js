
import { affichageDachBoerd, setstocageprojet, projets } from "/affichage.js";

   


export async function loedddachboard(url) {
   const response = await fetch(url);
   const data = await response.json();
   
   if (!data) {
      console.log("il ya reain projet")
      return
   };
   
   let exists = false
   for (let projet of projets) {
      if (projet.projectName === data[0].projectName) {
         exists = true
         break;
      }
   }
   
   if (exists) { alert("cet projet deja exist"); }
   else {
      
      projets.push(data[0])
      
      console.log(projets[0]);
      
      affichageDachBoerd(projets)
      
      setstocageprojet(projets)
   }
   
}

const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

export async function post_and_getAI(prompt) {
const apikey = String(localStorage.getItem("apikey") || "").trim();
 
   if (!apikey) {
      alert("you need api key first")
      return
   }

  
   let response;
try{    
    response= await fetch(url ,{ 
        method:"POST", 
        headers:{
            "Content-Type":"application/json",
            "X-goog-api-key":apikey,
        },
        body:JSON.stringify({ 
            contents:[{parts: [{ text:prompt }] }] ,
            generationConfig:{responseMimeType:"application/json"}
        })

    });
   }

   catch (fetchError) {
      console.error("Fetch network/extension error:", fetchError);
      throw new Error(
         `Fetch t-bloquat (connexion / CORS / extension): ${fetchError.message}`
      );
   }




   if (!response.ok) throw new Error(`ai api error${response.status}`);
   const result = await response.json()
   const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
   if (!rawText) {
      throw new Error("n'a pas renvoyé de texte.");
   }

   const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

   return JSON.parse(cleaned);

   

}



export function keyapi() {
   const inputapikey = document.getElementById("inputapikey")
   const keysubmit = document.getElementById("keysubmit")

   if (!inputapikey || !keysubmit) return;

   console.log(inputapikey, keysubmit);

   keysubmit.addEventListener("click", () => {
      const apikey = inputapikey.value.trim()
      if(!apikey){alert("type your api key")}

      console.log(apikey);

      localStorage.setItem("apikey",apikey)
   })

}