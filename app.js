const MODEL_URL = "model/";
let model, webcamStream;
let videoElement = document.getElementById("webcam");
const minConfidence = 0.57;

async function init() {
  try {
    // Load the Teachable Machine model
    model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    console.log("✅ Model loaded");

    // Access the user's webcam
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoElement.srcObject = webcamStream;

    videoElement.onloadedmetadata = () => {
      videoElement.play();
      console.log("✅ Webcam started");
    };

  } catch (error) {
    alert("🚫 Error accessing webcam or loading model.");
    console.error(error);
  }
}

document.getElementById("confirm-btn").addEventListener("click", async () => {
  if (!model || videoElement.readyState < 2) {
    alert("Webcam or model not ready");
    return;
  }

  const prediction = await model.predict(videoElement);
  prediction.sort((a, b) => b.probability - a.probability);

  const best = prediction[0];
  if (best.probability >= minConfidence) {
    document.getElementById("confirmed-output").innerText = best.className;
  } 
});

document.getElementById("clear-btn").addEventListener("click", () => {
  document.getElementById("confirmed-output").innerText = "...";
});

// Start the app
init();
