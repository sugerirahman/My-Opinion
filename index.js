fetch("posts.json")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("posts-list");
    data.forEach((post, index) => {
      const link = document.createElement("a");
      link.href = `post.html?id=${index}`;
      link.className = "list-group-item list-group-item-action";
      link.textContent = post.title;
      list.appendChild(link);
    });
  });