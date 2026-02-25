const titleInput = document.getElementById("title");
const imageInput = document.getElementById("image");
const contentInput = document.getElementById("content");
const addBtn = document.getElementById("addPost");
const postList = document.getElementById("postList");

document.addEventListener("DOMContentLoaded", loadPosts);

addBtn.addEventListener("click", addPost);

// LOAD POSTS
function loadPosts() {
    const posts = getPostsFromLocalStorage();
    posts.forEach(post => addPostToDOM(post));
}

// ADD POST
function addPost() {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const image = imageInput.value.trim();

    if (title === "" || content === "") {
        alert("Title and Content required!");
        return;
    }

    const post = {
        id: Date.now(),
        title: title,
        content: content,
        image: image
    };

    addPostToDOM(post);
    savePostToLocalStorage(post);
    clearForm();
}

// ADD TO DOM
function addPostToDOM(post) {
    const div = document.createElement("div");
    div.className = "post";
    div.dataset.id = post.id;

    div.innerHTML = `
        <h3 class="post-title">${post.title}</h3>
        <p class="post-content">${post.content}</p>
        ${post.image ? `<img src="${post.image}">` : ""}
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    `;

    postList.appendChild(div);
    attachEventListeners(div, post);
}

// ATTACH EVENTS
function attachEventListeners(div, post) {
    const editBtn = div.querySelector(".edit-btn");
    const deleteBtn = div.querySelector(".delete-btn");

    editBtn.addEventListener("click", function() {
        handleEdit(post.id, div);
    });

    deleteBtn.addEventListener("click", function() {
        handleDelete(post.id, div);
    });
}

// HANDLE DELETE
function handleDelete(id, div) {
    let posts = getPostsFromLocalStorage();
    posts = posts.filter(post => post.id != id);
    localStorage.setItem("posts", JSON.stringify(posts));
    div.remove();
}

// HANDLE EDIT
function handleEdit(id, div) {
    const titleEl = div.querySelector(".post-title");
    const contentEl = div.querySelector(".post-content");

    const newTitle = prompt("Edit title", titleEl.textContent);
    const newContent = prompt("Edit content", contentEl.textContent);

    if (newTitle !== null && newTitle.trim() !== "") {
        updatePost(id, newTitle, newContent);
        titleEl.textContent = newTitle;
        contentEl.textContent = newContent;
    }
}

// SAVE
function savePostToLocalStorage(post) {
    const posts = getPostsFromLocalStorage();
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
}

// GET
function getPostsFromLocalStorage() {
    return JSON.parse(localStorage.getItem("posts")) || [];
}

// UPDATE
function updatePost(id, newTitle, newContent) {
    const posts = getPostsFromLocalStorage();
    const post = posts.find(post => post.id == id);
    if (post) {
        post.title = newTitle;
        post.content = newContent;
    }
    localStorage.setItem("posts", JSON.stringify(posts));
}

// CLEAR FORM
function clearForm() {
    titleInput.value = "";
    imageInput.value = "";
    contentInput.value = "";
}