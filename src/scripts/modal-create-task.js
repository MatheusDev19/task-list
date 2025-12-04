const openModalButton = document.querySelector("#create-task-btn");
const modalCreateTask = document.querySelector("#modal-create-task");
const closeModalButton = document.querySelector(".modal-close-btn");
const cancelSubmitButton = document.querySelector("button[type=reset]");

function closeModal() {
  openModalButton.addEventListener("click", () => modalCreateTask.showModal());
  closeModalButton.addEventListener("click", () => modalCreateTask.close());
  cancelSubmitButton.addEventListener("click", () => modalCreateTask.close());

  window.addEventListener("click", () => {
    if (event.target === modalCreateTask) {
      modalCreateTask.close();
    }
  });
}

closeModal();