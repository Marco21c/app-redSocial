const URL_BASE = 'https://jsonplaceholder.typicode.com/posts'
let post=[]

function getData(){
    fetch(URL_BASE)
    .then(res => res.json())
    .then(data => {
        post = data
        renderPostList()
    })
    .catch(error => console.error('Se produjo un error al llamar a la API',error))
}

function renderPostList(){
    const listPost = document.getElementById('postlist');
    listPost.innerHTML = '';

    post.forEach(p => {
        const listItem = document.createElement('li');
        listItem.classList.add('postsItem');
        listItem.innerHTML = `
          <strong> ${p.title}</strong>
          <p> ${p.body} </p>
          <button onclick="editPost(${p.id})" > Editar </button>
          <button onclick="deletePost(${p.id})" > Eliminar </button>
          
        <div id="editForm-${p.id}" class="editForm" style="display:none">    
        <label for="editTitle">Titulo:</label>
        <input type="text" id="editTitle-${p.id}" value="${p.title}" required>
        <label for="editPosteo">Comentario:</label>
        <textarea type="text"  id="editPosteo-${p.id}" value="${p.body}" required></textarea>
        <button onclick="updatePost(${p.id})">Actualizar</button>
        </div>
          `
        listPost.appendChild(listItem)  
    })
}

function postData(){
    const titulo = document.getElementById('title').value
    const comentario =  document.getElementById('posteo').value
    fetch(URL_BASE, {
        method: 'POST',
        body: JSON.stringify({
            title: titulo,
            body: comentario,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'},        
    })
    .then(res => res.json())
    .then(data => {
          post.push(data)
          renderPostList();
        })
    .catch(error => console.error("Error al querer postear",error))
}