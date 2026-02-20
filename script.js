let posts = JSON.parse(localStorage.getItem("posts")) || [];
let currentPage = 1;
const perPage = 3;

function showPage(page){
    document.querySelectorAll("main section").forEach(sec=>sec.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");
}

function savePost(){
    const title = document.getElementById("title").value;
    const body = document.getElementById("body").innerHTML;
    const slug = document.getElementById("slug").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;
    const seoTitle = document.getElementById("seoTitle").value;
    const seoDesc = document.getElementById("seoDesc").value;
    const publishDate = document.getElementById("publishDate").value;

    if(!title || !body || !slug || !author){
        alert("Please fill mandatory fields");
        return;
    }

    const post = {
        id:Date.now(),
        title, body, slug, author, category,
        seoTitle, seoDesc, publishDate,
        comments:[]
    };

    posts.unshift(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    alert("Post Published!");
    renderPosts();
    showPage("home");
}

function renderPosts(){
    const container = document.getElementById("posts");
    const search = document.getElementById("search").value.toLowerCase();
    container.innerHTML="";

    const filtered = posts.filter(p=>p.title.toLowerCase().includes(search));

    const start = (currentPage-1)*perPage;
    const paginated = filtered.slice(start, start+perPage);

    paginated.forEach(post=>{
        container.innerHTML += `
        <div class="post">
            <h3>${post.title}</h3>
            <small>By ${post.author} | ${post.publishDate}</small>
            <div>${post.body}</div>

            <button onclick="share('${post.slug}')">Share</button>

            <h4>Comments</h4>
            <div id="comments-${post.id}">
                ${post.comments.map(c=>`<p>${c}</p>`).join("")}
            </div>
            <input placeholder="Write comment" 
                onkeydown="if(event.key==='Enter') addComment(${post.id},this.value)">
        </div>`;
    });

    renderPagination(filtered.length);
}

function renderPagination(total){
    const pages = Math.ceil(total/perPage);
    let html="";
    for(let i=1;i<=pages;i++){
        html+=`<button onclick="goPage(${i})">${i}</button>`;
    }
    document.getElementById("pagination").innerHTML=html;
}

function goPage(page){
    currentPage=page;
    renderPosts();
}

function addComment(id,text){
    if(!text) return;
    const post = posts.find(p=>p.id===id);
    post.comments.push(text);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
}

function share(slug){
    const url = location.href + "#" + slug;
    navigator.clipboard.writeText(url);
    alert("Link copied!");
}

function subscribe(){
    const email = document.getElementById("email").value;
    if(email.includes("@")){
        alert("Subscribed!");
    }else alert("Invalid Email");
}

function sendContact(){
    const captcha = document.getElementById("captcha").value;
    if(captcha != "7"){
        alert("Captcha incorrect");
        return;
    }
    alert("Message Sent!");
}

renderPosts();
