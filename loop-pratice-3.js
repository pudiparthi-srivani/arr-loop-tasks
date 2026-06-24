const ids = [1, 2, 3, 4, 5];

async function getUsers() {
    for (const id of ids) {
        let response = await fetch("https://jsonplaceholder.typicode.com/users/" + id);
        let data = await response.json();

        console.log(data);
    }
}

getUsers();