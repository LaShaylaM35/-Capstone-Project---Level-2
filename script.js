let url = "https://nbwqtuymbktwrhmopjti.supabase.co/rest/v1/codexleads";
let apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5id3F0dXltYmt0d3JobW9wanRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTA3MDcsImV4cCI6MjA4MDM4NjcwN30.V6AO7DgIWRYIn8sHdWDjGVLQ0PSHAsl_6vyGKk0z2Qs";
//create table in supabase named Leads with columns name , email , comments
let urlservices = "https://nbwqtuymbktwrhmopjti.supabase.co/rest/v1/services";


async function getServices(){

    // promise= is an operation JS loading in the background 
    let response = await fetch(urlservices , {
        method: "GET",
        headers: {
            "apikey" : apikey,
            "Content-Type" : "application/json"
        }
    });

    let data = await response.json();

    let cardsContainer = document.getElementById("cardsContainer");

    for(let i = 0; i < data.length; i++){

        cardsContainer.innerHTML += `
        
        <div class="col-md-6 col-lg-3 mb-3">
          <div class="card" style="width: 18rem">
            <img
              src="${data[i].image_url}"
              class="card-img-top"
              alt="${data[i].name}"
            />
            <div class="card-body">
              <h5 class="card-title">${data[i].name}</h5>
              <p class="card-text">
                ${data[i].description}
              </p>
                
            </div>
          </div>
        </div>

        `

    }
}






async function createLead(){

    event.preventDefault();

    let name = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let phone = document.getElementById("contactPhone").value;
    let comment = document.getElementById("contactComment").value;

    let lead = {
        "name" : name , 
        "email" : email,
        "phone" : phone ,
        "comment" : comment
    }

 
    let response = await fetch(url , {
        method: "POST",
        headers: {
            "apikey" : apikey,
            "Content-Type" : "application/json"
        }, 
        body : JSON.stringify(lead)
    })

     let result = document.getElementById("result");
    result.textContent = "Thanks for your application! An agent will contact you in 24 hours";

    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactPhone").value = "";
    document.getElementById("contactComment").value = "";

    console.log("createLead");
    console.log(lead);

}


