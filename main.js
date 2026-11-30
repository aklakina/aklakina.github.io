// Contribution filter (All / Merged / In review) and footer year.
document.getElementById("year").textContent = new Date().getFullYear();

const buttons = document.querySelectorAll(".filter button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach((b) => b.classList.toggle("active", b === button));
    document.querySelectorAll(".upstream").forEach((group) => {
      let visible = 0;
      group.querySelectorAll(".prs li").forEach((pr) => {
        const show = filter === "all" || pr.dataset.state === filter;
        pr.classList.toggle("hidden", !show);
        if (show) visible++;
      });
      group.classList.toggle("hidden", visible === 0);
    });
  });
});
