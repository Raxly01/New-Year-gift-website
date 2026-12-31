
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("photo-modal");
    const modalImage = document.getElementById("photo-modal-image");
    const closeButton = document.querySelector(".photo-modal-close");

    if (!modal || !modalImage || !closeButton) {
        console.error("Не удалось найти элементы модального окна.");
        return;
    }

    // Открытие фотографии
    document.querySelectorAll(".memory-photos img").forEach(image => {
        image.addEventListener("click", () => {
            modalImage.src = image.src;
            modalImage.alt = image.alt;

            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";
        });
    });

    // Закрытие окна
    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        modalImage.src = "";
        document.body.style.overflow = "";
    }

    // Кнопка закрытия
    closeButton.addEventListener("click", closeModal);

    // Клик по затемнённой области
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Закрытие клавишей Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
});
