import axios from 'axios'

async function firstCall() {
    const response = await
    //  axios.get("https://jsonplaceholder.typicode.com/posts/1");
        // axios.get("https://jsonplaceholder.typicode.com/posts"); 
        // axios.post("https://jsonplaceholder.typicode.com/posts", {
        //     userId:"11",
        //     id:100,
        //     title:"Hello Programming",
        //     body:"Code is like humor. When you have to explain it, it's bad"

        // });
        
        
        // axios.put("https://jsonplaceholder.typicode.com/posts/1", {
        //     userid:1,
        //     id:8,
        //     title:"Editable part",
        //     body:"This is the body that is being updated"

        // });
    
        // axios.patch("https://jsonplaceholder.typicode.com/posts/1", {
        //     id:3
        // });

        axios.delete("https://jsonplaceholder.typicode.com/posts/1");

    console.log(response);
    console.log(response.status);
    console.log(response.data);
    console.log(response.body);
}

firstCall();