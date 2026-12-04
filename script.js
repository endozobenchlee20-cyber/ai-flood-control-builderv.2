const $ = id => document.getElementById(id);
let prompts = [];

function buildPrompts() {
  const project = $("project").value;
  const environment = $("environment").value;
  const style = $("style").value;
  const ratio = $("ratio").value;
  const camera = $("camera").value;
  const details = $("details").value;

  const continuity = `Maintain the same river location, weather, lighting direction, landscape, project scale, and camera orientation throughout both scenes. ${style}. ${ratio} video. ${camera}. Realistic motion, coherent construction progress, natural colors, detailed water and materials. No captions, no logos, no scene transition card.`;

  prompts = [
    {
      title: "SCENE 1 — 0 to 10 seconds: Site preparation",
      text: `Create a 10-second construction time-lapse showing the beginning of a ${project.toLowerCase()} in a ${environment.toLowerCase()}. Show the existing riverbank first, then a coordinated construction site appearing with workers and heavy equipment preparing the area. Include earthworks and visible progress using ${details.toLowerCase()}. The work should look organized and visually believable, with the river remaining visible beside the construction zone. End with the site prepared and the early foundation work underway. ${continuity}`
    },
    {
      title: "SCENE 2 — 10 to 20 seconds: Structure completion and reveal",
      text: `Continue directly from the exact final state of Scene 1 in the same ${environment.toLowerCase()}. In a 10-second accelerated construction time-lapse, show the ${project.toLowerCase()} taking shape, concrete sections becoming complete, drainage features appearing, and the surrounding work area being tidied. Finish with a clear cinematic wide reveal of the completed flood-control project beside the river. Keep the structure consistent and do not show an unrealistic instant transformation. ${continuity}`
    }
  ];

  $("output").innerHTML = prompts.map((p, i) =>
    `<article class="scene"><h3>${p.title}</h3><p>${escapeHtml(p.text)}</p><div class="actions"><button class="secondary copy-one" data-index="${i}">Copy Scene ${i+1}</button></div></article>`
  ).join("");

  $("copyAll").disabled = false;
  $("download").disabled = false;
  document.querySelectorAll(".copy-one").forEach(btn => {
    btn.addEventListener("click", () => copyText(`${prompts[Number(btn.dataset.index)].title}\n\n${prompts[Number(btn.dataset.index)].text}`, btn));
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}
async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const old = button.textContent;
    button.textContent = "Copied!";
    setTimeout(() => button.textContent = old, 1400);
  } catch {
    alert("Copy is unavailable in this browser. Please select and copy the prompt text.");
  }
}
$("generate").addEventListener("click", buildPrompts);
$("copyAll").addEventListener("click", () => copyText(prompts.map(p => `${p.title}\n\n${p.text}`).join("\n\n--------------------\n\n"), $("copyAll")));
$("download").addEventListener("click", () => {
  const content = `AI FLOOD CONTROL BUILDER — 20-SECOND VIDEO\n\n` + prompts.map(p => `${p.title}\n\n${p.text}`).join("\n\n--------------------\n\n");
  const blob = new Blob([content], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "20-second-flood-control-prompts.txt"; a.click();
  URL.revokeObjectURL(url);
});