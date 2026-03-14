(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector('main[data-page="report"]');
    if (!main) return;
    initReportPage();
  });

  function initReportPage() {
    if (!window.EcoAwareStorage || !window.EcoAwareApp) return;

    const form = document.querySelector("[data-report-form]");
    const feedback = document.querySelector("[data-form-feedback]");
    const description = document.querySelector("#report-description");
    const descriptionCount = document.querySelector("[data-description-count]");
    const photoInput = document.querySelector("#report-photo");
    const photoPreviewWrapper = document.querySelector("[data-photo-preview]");
    const photoPreviewImage = photoPreviewWrapper?.querySelector("img");
    const clearPhotoButton = document.querySelector("[data-clear-photo]");
    const tableBody = document.querySelector("[data-report-table]");
    const clearReportsButton = document.querySelector("[data-clear-reports]");
    const modal = document.querySelector("[data-report-modal]");
    const modalClose = document.querySelector("[data-report-modal-close]");

    if (!form || !feedback || !tableBody || !modal) {
      return;
    }

    const modalElements = {
      category: modal.querySelector("[data-report-modal-category]"),
      location: modal.querySelector("[data-report-modal-location]"),
      date: modal.querySelector("[data-report-modal-date]"),
      description: modal.querySelector("[data-report-modal-description]"),
      name: modal.querySelector("[data-report-modal-name]"),
      contact: modal.querySelector("[data-report-modal-contact]"),
      photo: modal.querySelector("[data-report-modal-photo]")
    };

    let photoData = null;
    let lastFocusedElement = null;
    let focusableModalElements = [];

    const focusableSelectors =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const state = {
      reports: window.EcoAwareStorage.getReports()
    };

    renderReportTable(state.reports, tableBody);

    description?.addEventListener("input", () => {
      const value = description.value.slice(0, 200);
      description.value = value;
      descriptionCount.textContent = String(value.length);
    });

    photoInput?.addEventListener("change", () => {
      const file = photoInput.files?.[0];
      if (!file) {
        clearPhotoPreview();
        return;
      }
      if (!file.type.startsWith("image/")) {
        window.EcoAwareApp.showToast("Please select an image file.", { role: "alert" });
        photoInput.value = "";
        clearPhotoPreview();
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        photoData = reader.result;
        if (photoPreviewWrapper && photoPreviewImage) {
          photoPreviewImage.src = reader.result;
          photoPreviewWrapper.hidden = false;
        }
      };
      reader.readAsDataURL(file);
    });

    clearPhotoButton?.addEventListener("click", () => {
      photoInput.value = "";
      clearPhotoPreview();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const report = {
        name: formData.get("name")?.toString().trim(),
        contact: formData.get("contact")?.toString().trim(),
        location: formData.get("location")?.toString().trim(),
        category: formData.get("category")?.toString(),
        description: formData.get("description")?.toString().trim(),
        photo: photoData
      };

      const validation = validateReport(report);
      if (!validation.valid) {
        feedback.textContent = validation.message;
        feedback.classList.add("is-error");
        window.EcoAwareApp.showToast(validation.message, { role: "alert" });
        return;
      }

      feedback.textContent = "";
      feedback.classList.remove("is-error");

      const savedReport = window.EcoAwareStorage.saveReport(report);
      state.reports = window.EcoAwareStorage.getReports();
      renderReportTable(state.reports, tableBody);

      form.reset();
      descriptionCount.textContent = "0";
      clearPhotoPreview();

      feedback.textContent = "Report saved locally for demo purposes.";
      feedback.classList.remove("is-error");

      const categoryLabel = categoryDisplayName(savedReport.category);
      window.EcoAwareApp.showToast(`Report for ${savedReport.location} saved under ${categoryLabel}.`);
    });

    tableBody.addEventListener("click", (event) => {
      const viewTrigger = event.target.closest("[data-report-view]");
      if (viewTrigger) {
        const id = viewTrigger.getAttribute("data-report-view");
        const report = state.reports.find((item) => item.id === id);
        if (report) {
          openModal(report);
        }
        return;
      }

      const deleteTrigger = event.target.closest("[data-report-delete]");
      if (deleteTrigger) {
        const id = deleteTrigger.getAttribute("data-report-delete");
        state.reports = window.EcoAwareStorage.deleteReport(id);
        renderReportTable(state.reports, tableBody);
        window.EcoAwareApp.showToast("Report deleted from local storage.");
      }
    });

    clearReportsButton?.addEventListener("click", () => {
      window.EcoAwareStorage.clearReports();
      state.reports = [];
      renderReportTable(state.reports, tableBody);
      window.EcoAwareApp.showToast("All demo reports cleared.");
    });

    modalClose?.addEventListener("click", () => closeModal());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key === "Tab" && modal.classList.contains("is-visible") && focusableModalElements.length) {
        const first = focusableModalElements[0];
        const last = focusableModalElements[focusableModalElements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          last.focus();
          event.preventDefault();
        } else if (!event.shiftKey && document.activeElement === last) {
          first.focus();
          event.preventDefault();
        }
      }
    };

    function openModal(report) {
      if (modalElements.category) {
        modalElements.category.textContent = categoryDisplayName(report.category);
      }
      if (modalElements.location) {
        modalElements.location.textContent = report.location || "—";
      }
      if (modalElements.date) {
        modalElements.date.textContent = formatDate(report.savedAt);
      }
      if (modalElements.description) {
        modalElements.description.textContent = report.description || "—";
      }
      if (modalElements.name) {
        modalElements.name.textContent = report.name || "Anonymous";
      }
      if (modalElements.contact) {
        modalElements.contact.textContent = report.contact || "Not provided";
      }
      if (modalElements.photo) {
        if (report.photo) {
          const image = modalElements.photo.querySelector("img");
          if (image) {
            image.src = report.photo;
            modalElements.photo.hidden = false;
          }
        } else {
          modalElements.photo.hidden = true;
        }
      }

      modal.classList.add("is-visible");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      lastFocusedElement = document.activeElement;
      focusableModalElements = Array.from(modal.querySelectorAll(focusableSelectors));
      if (focusableModalElements.length) {
        focusableModalElements[0].focus();
      }
      document.addEventListener("keydown", handleKeydown);
    }

    function closeModal() {
      modal.classList.remove("is-visible");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", handleKeydown);
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }

    function clearPhotoPreview() {
      photoData = null;
      if (photoPreviewWrapper && photoPreviewImage) {
        photoPreviewWrapper.hidden = true;
        photoPreviewImage.src = "";
      }
    }
  }

  function validateReport(report) {
    if (!report.location) {
      return { valid: false, message: "Please add the location of the issue." };
    }
    if (!report.category) {
      return { valid: false, message: "Please select a waste category." };
    }
    if (!report.description) {
      return { valid: false, message: "Please describe the issue briefly." };
    }
    return { valid: true };
  }

  function renderReportTable(reports, tableBody) {
    if (!reports.length) {
      tableBody.innerHTML =
        '<tr><td colspan="5">No reports yet. Submit one using the form above to populate the table.</td></tr>';
      return;
    }

    tableBody.innerHTML = "";
    reports.forEach((report) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${formatDate(report.savedAt)}</td>
        <td>${escapeHTML(report.location)}</td>
        <td>${escapeHTML(categoryDisplayName(report.category))}</td>
        <td>${escapeHTML(truncate(report.description, 80))}</td>
        <td class="table__actions">
          <button class="btn btn--ghost" type="button" data-report-view="${report.id}">View</button>
          <button class="btn btn--ghost" type="button" data-report-delete="${report.id}">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  function categoryDisplayName(category) {
    switch (category) {
      case "plastic":
        return "Plastic";
      case "food":
        return "Food";
      case "ewaste":
        return "E-Waste";
      case "industrial":
        return "Industrial";
      default:
        return "Other";
    }
  }

  function truncate(text = "", length = 80) {
    if (text.length <= length) return text;
    return `${text.slice(0, length - 1)}…`;
  }

  function formatDate(value) {
    const date = value ? new Date(value) : new Date();
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => {
      switch (char) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#039;";
        default:
          return char;
      }
    });
  }
})();

