function cardHTML(t){
    return`
    <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100">
            <img src="${t.image}" alt="${t.title}" class="card-img-top">
            <div class="card-body d-flex flex-column">
                <h3 class="card-title">${t.title}</h3>
                <p>${t.category}</p>
                <p>${t.description}</p>
                <p>Location: ${t.location}</p>
                <p>Instructor: ${t.instructor}</p>
                <a href="detail.html" class="btn-solid theme-primary">
                    Details
                </a>
                <button type="button" class="btn-solid theme-primary mt-auto save-btn"data-id="${t.id}" aria-pressed="false">Save</button>
            </div>
        </div>
    </div>`;
}

const tourList = document.querySelector("#tourList");
if (tourList){
    tourList.innerHTML = items.map(cardHTML).join("");

    const savedIds = [];
    const savedCount = document.querySelector("#savedCount");
    tourList.addEventListener("click", event =>{
        const btn = event.target.closest(".save-btn");
        if (!btn) return;
        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved){
            savedIds.push(id);
        }else{
            savedIds.splice(savedIds.indexOf(id), 1);
        }
        savedCount.textContent = savedIds.length;
    })
}
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});

const comments = document.querySelector("#comments");
const charCount = document.querySelector("#charCount");
if (comments){
    comments.addEventListener("input", () =>{
        charCount.textContent = comments.value.length;
    });
}

const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");
if (readMoreBtn){
    readMoreBtn.addEventListener("click", () =>{
        const isHidden = moreText.classList.toggle("d-none");
        readMoreBtn.textContent = isHidden ? "Read More" : "Hide";
        readMoreBtn.setAttribute("aria-expanded", !isHidden);
    });
}