document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let rating = document.getElementById("rating").value;
  let comments = document.getElementById("comments").value.trim();
  let file = document.getElementById("file").files[0];
  let message = document.getElementById("message");

  // Validation
  if (name === "" || rating === "" || comments === "" || !file) {
    message.style.color = "red";
    message.innerText = "All fields are required!";
    return;
  }

  // Show success message
  message.style.color = "green";
  message.innerText = "Feedback Submitted Successfully!";

  // Log data in console
  console.log("Name:", name);
  console.log("Rating:", rating);
  console.log("Comments:", comments);
  console.log("File Name:", file.name);
});
