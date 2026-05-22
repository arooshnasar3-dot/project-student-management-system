document.addEventListener("DOMContentLoaded", function () {
    const deleteForms = document.querySelectorAll(".delete-form");

    deleteForms.forEach(form => {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // stop default delete

            // Create custom popup
            const confirmBox = document.createElement("div");
            confirmBox.classList.add("confirm-popup");
            confirmBox.innerHTML = `
        <div class="confirm-box">
          <h3><i class="fa-solid fa-triangle-exclamation"></i> Confirm Delete</h3>
          <p>Are you sure you want to delete this note?</p>
          <div class="buttons">
            <button class="yes-btn"><i class="fa-solid fa-check"></i> Yes, Delete</button>
            <button class="no-btn"><i class="fa-solid fa-xmark"></i> No, Cancel</button>
          </div>
        </div>
      `;

            document.body.appendChild(confirmBox);

            // Handle Yes / No
            confirmBox.querySelector(".yes-btn").addEventListener("click", () => {
                form.submit(); // submit form
                confirmBox.remove();
            });

            confirmBox.querySelector(".no-btn").addEventListener("click", () => {
                confirmBox.remove(); // close popup
            });
        });
    });
});
