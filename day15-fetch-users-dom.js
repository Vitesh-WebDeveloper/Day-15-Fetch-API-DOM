const fetchBtn = document.getElementById("fetchBtn");
const message = document.getElementById("message");
const usersContainer = document.getElementById("usersContainer");
const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers() {
     try { 
     usersContainer.innerHTML = "";
     message.textContent = "Loading users...";
     const response = await fetch(API_URL);
     if (!response.ok) { throw new Error("Failed to fetch users");
 } 
 const users = await response.json();

 if (users.length === 0) { 
    message.textContent = "No users found.";
     return;
 } 
 message.textContent = "";

 users.forEach((user) => { 
    const userCard = document.createElement("div");
     userCard.innerHTML = ` 
     <h2>${user.name}</h2> 
     <p><strong>Email:</strong> ${user.email}</p> 
     <p><strong>City:</strong> ${user.address.city}</p> 
     <p><strong>Company:</strong> ${user.company.name}</p> 
     `; 
     usersContainer.appendChild(userCard); 
    }); 
} 
catch (error) { 
    message.textContent = "Something went wrong. Please try again."; 
    console.log(error.message); 
}}
fetchBtn.addEventListener("click", fetchUsers);