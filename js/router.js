document.querySelectorAll("nav>ul>li>a").forEach((anchor)=>{
    anchor.addEventListener("click",route)
})
function route(e) {
    e.preventDefault()
  window.history.pushState({},"",e.target.href)
  console.log(e)
  handlePage()
}
const routes ={
404:"/pages/404.html",
"/":"/pages/index.html",
"/books":"/pages/books.html",
"/on_tour":"/pages/on_tour.html",
"/contact":"/pages/contact.html"
}

async function handlePage() {
    const path = window.location.pathname;
    const route = routes[path] || routes[404];
    const html = await fetch(route).then((data) => data.text());
    document.querySelector("main").innerHTML = html;
};
window.addEventListener("popstate",handlePage)
window.route = route;

handlePage();