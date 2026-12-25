const buttons = document.querySelectorAll(".info-btn");
const topics = document.querySelectorAll(".Info");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        buttons.forEach(function(btn) {
            btn.classList.toggle("active", btn === button);
            btn.setAttribute("aria-pressed", btn === button);
        });

        topics.forEach(function(topic) {
            topic.classList.toggle("active", topic.id === button.dataset.info);
        });

    });
});
