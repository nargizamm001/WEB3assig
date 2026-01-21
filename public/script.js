const form = document.getElementById("blogForm");
const list = document.getElementById("blogsList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const post = {
    title: document.getElementById("title").value,
    body: document.getElementById("body").value,
    author: document.getElementById("author").value || "Anonymous"
  };

  try {
    const res = await fetch("/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post)
    });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error);
    } else {
      form.reset();
      loadBlogs();
    }
  } catch (err) {
    alert("Server error");
  }
});

async function loadBlogs() {
  const res = await fetch("/blogs");
  const blogs = await res.json();
  list.innerHTML = blogs.map(b => `
    <li>
      <strong>${b.title}</strong> - ${b.author} <br/>
      ${b.body} <br/>
      <button onclick="deletePost('${b._id}')">Delete</button>
      <button onclick="editPost('${b._id}')">Edit</button>
    </li>
  `).join("");
}

async function deletePost(id) {
  await fetch(`/blogs/${id}`, { method: "DELETE" });
  loadBlogs();
}

async function editPost(id) {
  const newTitle = prompt("New title:");
  const newBody = prompt("New body (min 10 chars):");
  if (!newTitle || !newBody || newBody.length < 10) return alert("Invalid input");

  await fetch(`/blogs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle, body: newBody })
  });
  loadBlogs();
}

// initial load
loadBlogs();
