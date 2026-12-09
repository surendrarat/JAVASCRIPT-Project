 const profile={
  name:"Surendar",
  role:"frontend Developer",
  bio:"learning to build useful web applications.",
  available:true
 };

 // Now we select the html element 

 const profileName=document.getElementById("profileName");
 const profileRole=document.getElementById("profileRole");
 const profileBio=document.getElementById("profileBio");
 const profileStatus=document.getElementById("profileStatus");

 const editBtn=document.getElementById("editBtn");
 const editPanel=document.getElementById("editPanel");

 const nameInput=document.getElementById("nameInput");
 const roleInput=document.getElementById("roleInput");
 const bioInput=document.getElementById("bioInput");

 const saveBtn=document.getElementById("saveBtn");
 const statusBtn=document.getElementById("statusBtn");
 const resetBtn=document.getElementById("resetBtn");


 function renderProfile(){
  profileName.textContent=profile.name;
  profileRole.textContent=profile.role;
  profileBio.textContent=profile.bio;
 }

 renderProfile()

 