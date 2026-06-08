import { users } from "./data.js";
console.log(users);
let updatetEl = document.querySelector(".delete-btn");
let deleteEl = document.querySelector(".update-btn");
let tableBody = document.querySelector(".table-body");
const UserFormEl = document.querySelector(".user-form");

window.deleteEl = (id) => {
  tableBody.innerHTML = "";
  console.log(id);
  let index = users.findIndex((user) => user.id == id);
  users.splice(index, 1);
  updateUI(users);
};

// read section
function updateUI(arr) {
  arr.forEach((user) => {
    let { id, name, lastName, email } = user;
    arr.length == 0 ? 1 : arr.at(-1).id + 1;
    tableBody.innerHTML += `
              <td>${id}</td>
              <td>${name}</td>
              <td>${lastName}</td>
              <td>${email}</td>
              <td>
                <button class="update-btn">up date</button>
                <button onClick="deleteEl(${id})" class="delete-btn">Delete</button>
              </td>
            </tr>
    `;
  });
}
updateUI(users);

UserFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  tableBody.innerHTML = "";
  let formData = new FormData(UserFormEl);
  let newUser = {
    id: users.length == 0 ? 1 : users.at(-1).id + 1,
    name: formData.get("name"),
    lastName: formData.get("lastname"),
    email: formData.get("email"),
  };
  users.push(newUser);
  console.log(newUser);
  updateUI(users);
  UserFormEl.reset();
});
