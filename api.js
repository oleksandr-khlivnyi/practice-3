
export async function loadUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("Помилка завантаження даних");
    }

    try {
        return await response.json();
    } catch {
        throw new Error("Некоректний JSON");
    }
}
