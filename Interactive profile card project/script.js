 const profile={
  name:"Surendar",
  role:"frontend Developer",
  bio:"learning to build useful web applications.",
  available:true
 };

 const originalProfile={
  name:"Suredar",
  role:"frontend Developer",
  bio: "learning to build useful web application",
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

if (profile.available === true) {
    profileStatus.textContent = "Available";
} else {
    profileStatus.textContent = "Not Available";
}
 }

 renderProfile()

 editBtn.addEventListener("click" ,function () {
  editPanel.hidden=false;
  nameInput.value=profile.name;
  roleInput.value=profile.role;
  bioInput.value=profile.bio;
 })

 saveBtn.addEventListener("click", function() {

    // Validate name
    if (nameInput.value.trim() === "") {
        alert("Please enter your name");
        return;
    }

    // Update profile object
    profile.name = nameInput.value.trim();
     if (roleInput.value.trim() === "") {
        alert("Please enter your job role please");
        return;
    }
    profile.role = roleInput.value.trim();
    profile.bio = bioInput.value.trim();

    // Refresh UI
    renderProfile();

    // Close edit panel
    editPanel.hidden = true;

});

 statusBtn.addEventListener("click" , function() {
  profile.available=!profile.available;
  renderProfile();
 })


 resetBtn.addEventListener("click" ,function() {
  profile.name=originalProfile.name;
  profile.role=originalProfile.role;
  profile.bio=originalProfile.bio;
  profile.available=originalProfile.available;

  renderProfile();
  editPanel.hidden=true;
 })

