
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = lightbox.querySelector(".close-btn");

    document.querySelectorAll(".image-frame img").forEach((img) => {
      const frame = img.closest(".image-frame");

      function markLoaded() {
        frame.classList.add("has-image");
      }

      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener("load", markLoaded);
        img.addEventListener("error", () => {
          frame.classList.remove("has-image");
        });
      }

      frame.addEventListener("click", () => openLightbox(img, frame.dataset.title));
      frame.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(img, frame.dataset.title);
        }
      });

      if (!frame.hasAttribute("tabindex")) {
        frame.setAttribute("tabindex", "0");
      }
      frame.setAttribute("role", "button");
      frame.setAttribute("aria-label", `Expand ${frame.dataset.title || "image"} example`);
    });

    function openLightbox(img, title) {
      if (!img || !img.src || img.naturalWidth === 0) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || title || "Example image";
      lightboxCaption.textContent = title || img.alt || "";
      lightbox.showModal();
    }

    closeBtn.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener("close", () => {
      lightboxImg.src = "";
    });