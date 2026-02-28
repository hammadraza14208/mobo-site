 async function getData(params) {
        let response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        let data = await response.json();
        console.log(data);
for (let key in data) {    console.log(key );
};
}
getData();
