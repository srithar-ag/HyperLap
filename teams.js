function openTeam(teamName) {
    // Future: redirect to dynamic team pages
    window.location.href = `team-details/${teamName}.html`;
}
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".team-card");

    cards.forEach((card, i) => {
        card.style.animationDelay = `${i * 0.1}s`;
        card.classList.add("fade-in");
    });
});
document.querySelectorAll('.team-card').forEach(card => {

    const img = card.querySelector('.team-image');

    card.addEventListener("mousemove", e => {
        let x = (window.innerWidth / 2 - e.clientX) / 30;
        img.style.transform = `scale(1.15) rotateY(${x}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1) rotateY(0deg)";
    });

});
const cards = document.querySelectorAll('.team-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
        }
    });
}, { threshold: 0.35 });

cards.forEach(card => observer.observe(card));
