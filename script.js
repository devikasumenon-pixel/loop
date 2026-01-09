async function scanWaste() {
  const image = document.getElementById("imageInput").files[0];
  const wasteType = document.getElementById("wasteType").value;
  const resultBox = document.getElementById("result");

  // If user selected dropdown only
  if (!image && wasteType !== "") {
    resultBox.innerText = "Selected waste type: " + wasteType;
    return;
  }

  // If no input
  if (!image) {
    resultBox.innerText = "Please upload an image or select waste type.";
    return;
  }

  const formData = new FormData();
  formData.append("file", image);

  resultBox.innerText = "Analyzing image...";

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    resultBox.innerText =
      "Detected: " + data.detected_item + 
      " | Category: " + data.category;

  } catch (error) {
    resultBox.innerText = "Error connecting to AI server.";
  }
}