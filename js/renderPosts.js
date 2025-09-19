export default function renderPosts(posts) {
    const feed = document.querySelector("#feed");
    const template = document.querySelector("#post-template");

    feed.innerHTML = "";
    posts.forEach(post => {
        const clone = template.content.cloneNode(true);

        clone.querySelector(".username").innerHTML = post.userName;
        clone.querySelector(".handle").innerHTML = "@" + post.userName;
        clone.querySelector(".time").innerHTML = post.time;
        clone.querySelector(".post-content").innerHTML = post.postContent;
        clone.querySelector(".post-image img").src = post.postImages[0];

        const tagsContainer = clone.querySelector(".hashtags");
        post.hashtags.forEach(tag => {
            const span = document.createElement("span");
            span.className = "tag";
            span.innerHTML = tag;
            tagsContainer.appendChild(span);
        });

        clone.querySelector(".likes").innerHTML = `${post.likes} likes`;
        clone.querySelector(".comments-count").innerHTML = `${post.comments.length} comments`;

        const commentsContainer = clone.querySelector(".comments");
        post.comments.forEach(c => {
            const cDiv = document.createElement("div");
            cDiv.className = "comment";

            cDiv.innerHTML = `
                <div class="avatar"></div>
                <div class="cbody">
                    <div class="cuser">${c.username}</div>
                    <div class="ctext">${c.comment}</div>
                </div>
            `;

            commentsContainer.appendChild(cDiv);
        });

        feed.appendChild(clone);
    });
}
