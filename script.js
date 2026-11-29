const samples = {
  voice: "“Bhaiya, paanch carton biscuit aur do peti tel bhej dena.”",
  photo: "Handwritten list in a photo:\nbiscuit - 5 ctn\ntel - 2 peti",
  text: "5 carton biscuit, 2 peti oil",
};
const input = document.querySelector("#input p");
const gloss = document.getElementById("gloss");
const meanings = {
  voice: "In English: “Please send five cartons of biscuits and two crates of oil.”",
  photo: "“tel” is Hindi for oil. A “peti” is a crate.",
  text: "A “peti” is a crate.",
};
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((tab) =>
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
    input.textContent = samples[tab.dataset.k];
    gloss.textContent = meanings[tab.dataset.k];
    const rows = document.querySelector(".demo tbody");
    rows.classList.remove("fresh");
    void rows.offsetWidth;
    rows.classList.add("fresh");
  })
);
const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("sandeepks9199@gmail.com");
    copy.textContent = "Email address copied";
  } catch {
    copy.textContent = "Copy it from the line below";
  }
});

const theme = document.getElementById("theme");
const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
// The button names the theme you will switch to.
const label = () => {
  theme.innerHTML = `<span aria-hidden="true">${isDark() ? "☀" : "☾"}</span><span class="tl">${isDark() ? "Light" : "Dark"}</span>`;
  theme.setAttribute("aria-label", `Switch to ${isDark() ? "light" : "dark"} theme`);
};
theme.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
  label();
});
system.addEventListener("change", label);
label();

// Highlight the menu link for the section being read.
const links = [...document.querySelectorAll(".menu a")];
const spy = () => {
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
  let current = null;
  links.forEach((link) => {
    const top = document.querySelector(link.hash).getBoundingClientRect().top;
    if (top <= innerHeight * 0.4) current = link;
  });
  if (atEnd) current = links[links.length - 1];
  links.forEach((link) =>
    link === current ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current")
  );
};
addEventListener("scroll", spy, { passive: true });
addEventListener("resize", spy);
spy();
