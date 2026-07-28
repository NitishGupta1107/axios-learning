import axios from 'axios'

async function firstCall() {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1");

    console.log(response);
    console.log(response.status);
    console.log(response.data);

}

firstCall();