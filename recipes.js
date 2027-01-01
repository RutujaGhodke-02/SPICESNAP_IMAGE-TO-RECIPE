const region = document.body.dataset.region;

document.getElementById("list").innerHTML = menu[region]
  .map(([name, items, method]) => `
    <details>
      <summary>${name}</summary>
      <p><b>Ingredients:</b> ${items}</p>
      <p><b>Method:</b> ${method}</p>
    </details>`)
  .join("");