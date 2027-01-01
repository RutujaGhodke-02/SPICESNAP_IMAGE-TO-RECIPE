const $ = id => document.getElementById(id);
let photo, sample;
const ready = (async () => {
  sample = window.claude ? await window.claude.use("sample") : null;
  if (!sample) $("out").textContent = "Recipes aren’t available in this view. Open the page in Claude while signed in.";
})();

function show(page) {
  $("login").hidden = page !== "login";
  $("app").hidden = page === "login";
  $("home").hidden = page !== "home";
  $("cook").hidden = page !== "cook";
  scrollTo(0, 0);
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => show(b.dataset.go));

$("form").onsubmit = e => {
  e.preventDefault();
  $("greet").textContent = "Hi " + $("email").value.split("@")[0] + ", what’s in your kitchen?";
  e.target.reset();
  show("home");
};

$("file").onchange = e => {
  photo = e.target.files[0];
  if (!photo) return;
  $("preview").src = URL.createObjectURL(photo);
  $("preview").hidden = false;
  $("hint").hidden = true;
  $("go").disabled = false;
};

$("go").onclick = async () => {
  $("go").disabled = true;
  await ready;
  if (!sample) return;
  $("out").textContent = "Looking at your photo…";
  try {
    await sample(
      "Look at this photo. If it shows food or ingredients, write one recipe in plain text without Markdown: dish name, time and servings, ingredients, numbered steps. Say it is a best guess and to check for allergens. If there is no food, say so.",
      { images: photo, onText: ({ text }) => $("out").textContent = text }
    );
  } catch (err) {
    $("out").textContent = err.code === "image_rejected"
      ? "That image couldn’t be read. Try a JPG or PNG."
      : "Couldn’t get a recipe. Check that you allowed Claude, then try again.";
  }
  $("go").disabled = false;
};
