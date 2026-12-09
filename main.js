
import { loadUsers } from "./api.js";
import { filterUsers, sortUsers } from "./utils.js";

async function showUsers() {
    const city = document.getElementById("city").value.trim();
    const list = document.getElementById("users");
    const info = document.getElementById("info");

    list.innerHTML = "";

    try {
        let users = await loadUsers();

        if (city !== "") {
            users = filterUsers(users, city);
        }

        users = sortUsers(users);

        for (let user of users) {
            const li = document.createElement("li");
            li.textContent = user.name + " - " + user.address.city;
            list.appendChild(li);
        }

        info.textContent = "Знайдено користувачів: " + users.length;

    } catch (error) {
        info.textContent = "Помилка: " + error.message;
    }
}

document.getElementById("search").onclick = showUsers;

showUsers();
