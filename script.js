const username = "chimsoma";
const repoGrid = document.getElementById("repoGrid");
const repoStatus = document.getElementById("repoStatus");
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open", !expanded);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

async function loadRepositories() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    if (!response.ok) throw new Error(response.status === 403 ? "GitHub API rate limit reached. Please visit the profile directly." : "Could not load repositories right now.");
    const repos = await response.json();
    const visible = repos.filter(repo => !repo.fork && !repo.archived).slice(0, 6);
    if (!visible.length) {
      repoStatus.textContent = "No public repositories to display yet.";
      return;
    }
    repoStatus.textContent = `SHOWING ${visible.length} RECENT PUBLIC REPOSITORIES`;
    repoGrid.innerHTML = visible.map(repo => `
      <article class="repo-card">
        <div class="repo-card-top"><span>PUBLIC REPOSITORY</span><span>↗</span></div>
        <h3>${escapeHTML(repo.name)}</h3>
        <p>${escapeHTML(repo.description || "A public repository from my GitHub profile. Explore the source code and repository details.")}</p>
        <div class="repo-card-bottom">
          ${repo.language ? `<span><i class="language-dot"></i>${escapeHTML(repo.language)}</span>` : ""}
          <span>★ ${repo.stargazers_count}</span>
          <a href="${repo.html_url}" target="_blank" rel="noreferrer">Open repo ↗</a>
        </div>
      </article>`).join("");
  } catch (error) {
    repoStatus.textContent = error.message;
    repoGrid.innerHTML = `<article class="repo-card"><div class="repo-card-top"><span>GITHUB PROFILE</span><span>↗</span></div><h3>Explore my repositories</h3><p>Browse my public repositories and follow my learning progress directly on GitHub.</p><div class="repo-card-bottom"><a href="https://github.com/${username}" target="_blank" rel="noreferrer">Visit GitHub ↗</a></div></article>`;
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
loadRepositories();
