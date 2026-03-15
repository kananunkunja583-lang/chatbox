const socket = io()
const username = prompt("Enter your username:")
socket.emit("new user", username)
const form = document.getElementById("form")
const input = document.getElementById("input")
const messages = document.getElementById("messages")

form.addEventListener("submit", function(e) {
  e.preventDefault()

  if (input.value) {
    socket.emit("chat message", {
  user: username,
  text: input.value
})
    input.value = ""
  }
})

socket.on("chat message", function(msg) {
  const item = document.createElement("li")
  item.textContent = msg.user + ": " + msg.text
  messages.appendChild(item)
})
const usersList = document.getElementById("users")

socket.on("user list", function(users) {

  usersList.innerHTML = ""

  users.forEach(function(user){
    const li = document.createElement("li")
    li.textContent = user
    usersList.appendChild(li)
  })

})