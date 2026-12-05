
// profile data 

const profile  ={
  name: "Surendar",
  role: "fullstack Developer",
  bio :"Learning to build useful web application.",
  available: true
};

// Select HTML element
const nameElement=document.querySelector("#profile-name");
const roleElement=document.querySelector("#profile-role");
const bioElement=document.querySelector("#profile-bio");
const statusElement=document.querySelector("#profile-status");

const editPanel = document.querySelector("#edit-panel");

const nameInput = document.querySelector("#name-input");
const roleInput = document.querySelector("#role-input");
const bioInput = document.querySelector("#bio-input");

// Create render function 

function renderprofile(){
  profile.name ="Dev";
  profile.role="backend developer"
  profile.bio="Build user friendly website"

  if(Available ==true){
  console.log("Available for projects");
}
else {
  console.log("not available for project");
}
}

// Edit button
const editbutton= document.querySelector("#edit-btn");

editbutton.addEventListener("click" , () 
{
  const editPro= document.querySelector("#edit-panel");
  
})