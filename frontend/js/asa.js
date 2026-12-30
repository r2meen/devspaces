(() => {
  const $ = (i) => document.getElementById(i),
    K = {
      clone:
        "Copies a repository from GitHub to your computer.\nCommand: git clone https://github.com/username/repository.git",
      commit:
        'Saves a snapshot of your staged changes.\nCommand: git commit -m "Add login page"',
      push: "Uploads your commits to GitHub.\nCommand: git push",
      pull: "Downloads new commits and merges them into your branch.\nCommand: git pull",
      branch:
        "Creates a separate line of work.\nCommand: git switch -c my-feature",
      reset:
        "Warning: this discards uncommitted changes to tracked files.\nCommand: git reset --hard",
    };
  $("ans").textContent = "What does git clone do?\n" + K.clone;
  $("ab").onclick = () => {
    $("ap").hidden = !$("ap").hidden;
    $("ab").setAttribute("aria-expanded", !$("ap").hidden);
  };
  $("aq").onkeydown = (e) => {
    if (e.key != "Enter") return;
    const v = e.target.value.toLowerCase(),
      k = Object.keys(K).find((k) => v.includes(k));
    $("ans").textContent = k
      ? K[k]
      : "I only know clone, commit, push, pull, branch and reset so far.";
  };
})();