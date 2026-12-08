let posts = [];

let postList = document.querySelector("#postList");
let postTitleInput = document.querySelector("#title");
let postBodyInput = document.querySelector("#body");
let mode = "save";
let postId;
const POST_URL = "http://localhost:3000/posts";

showPosts();

function onFormSubmit(event) {
  event.preventDefault(); //refresh hone se rokh doge
  if (mode == "update") {
    updatePost();
  } else {
    insertPost();
  }
  event.target.reset();
  showPosts();
}

async function insertPost() {
  try {
    posts.push({
      id: posts.length + 1,
      title: event.target.title.value,
      body: event.target.body.value,
    });
    const savedResponse = await fetch(POST_URL, {
      method: "POST",
      body: JSON.stringify({
        id: posts.length + 1,
        title: event.target.title.value,
        body: event.target.body.value,
      }),
    });

  } catch (error) {}
}
async function updatePost() {
  let updatePost = posts.find((post) => post.id === postId);
  // updatePost.title = event.target.title.value;
  // updatePost.body = event.target.body.value;
  const updatedPost = await fetch(POST_URL+"/"+id,{
    method:'PUT',
    body:JSON.stringify(updatePost)
  })
  mode = "save";
}

async function showPosts() {
  try {
    postList.innerHTML = ""; //empty
    const postResponse = await fetch(POST_URL,{
      method:'GET'
    });
    const jsonResponse = await postResponse.json();
    jsonResponse.forEach((element) => {
      let li = document.createElement("li");
      li.textContent = element.title + " " + element.body;
      li.setAttribute("class", 'list-group-item"');
      li.appendChild(addUpdateButton(element));
      li.appendChild(addDeleteButton(element));
      postList.appendChild(li);
    });
  } catch (error) {}
}

function addUpdateButton(element) {
  let updateButton = document.createElement("button");
  updateButton.textContent = "Update";
  updateButton.setAttribute("class", "btn btn-primary");
  // adding dynamic eventlistner from javcript side
  updateButton.addEventListener("click", () => {
    findPostById(element.id);
  });
  return updateButton;
}

function addDeleteButton(element) {
  //delete button
  let deletebutton = document.createElement("button");
  deletebutton.textContent = "Delete";
  deletebutton.setAttribute("class", "btn btn-primary");
  // adding dynamic eventlistner from javcript side
  deletebutton.addEventListener("click", () => {
    // li.remove();
    deletePost(element.id);
  });
  return deletebutton;
}
async function deletePost(id) {
  try {
    const deletedPost = await fetch(POST_URL+"/"+id,{
    method:'DELETE'
  })
  showPosts();

  } catch (error) {
    
  }
  
  // posts = posts.filter((post) => post.id !== id);
}

async function findPostById(id) {
  // let result = posts.find((post) => post.id == id);
  const postResponse=await fetch(POST_URL+"/"+id);
  const jsonResponse= await postResponse.json();
  postTitleInput.value = jsonResponse.title;
  postBodyInput.value = jsonResponse.body;
  postId = jsonResponse.id;
  mode = "update";
}
