const params = new URLSearchParams(window.location.search);
const id = params.get('id');

fetch(`/api/posts/${id}`)
  .then(res => res.json())
  .then(post => {
    document.getElementById("title").innerText = post.title;
    document.getElementById("content").innerText = post.content;
    document.getElementById("image").src = post.image;
  });