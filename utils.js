
export function filterUsers(users, city) {
    return users.filter(user =>
        user.address.city.toLowerCase() === city.toLowerCase()
    );
}

export function sortUsers(users) {
    return users.sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}
