function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

const postId = getQueryParam("id");

fetch("posts.json")
  .then(res => res.json())
  .then(data => {
    const post = data[postId];
    if (post) {
      document.getElementById("post-title").textContent = post.title;
      document.getElementById("post-content").innerHTML = post.content;
    } else {
      document.getElementById("post-title").textContent = "Tulisan tidak ditemukan";
    }
  });