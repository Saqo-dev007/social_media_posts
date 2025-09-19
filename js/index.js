import renderPosts from "./renderPosts.js";
import getUserName from "./getUserName.js";

let posts;

fetch('../json/posts.json')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    })
    .then(data => {
        posts = data;
        getUserName().then(users => users.forEach((user, i) => posts[i].userName = user.userName));
        
        console.log('JSON data successfully loaded:', posts);
        setTimeout(() => renderPosts(posts), 1);

    })
    .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
    });


