
// ==========================================
// 1. AI MODEL CONFIGURATION
// ==========================================

const MODEL_URL = "./my_model/";

let model;
let selectedImage = null;
let detectedWasteCategory = "";


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const imageUpload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const prediction = document.getElementById("prediction");
const confidence = document.getElementById("confidence");
const loading = document.getElementById("loading");


// ==========================================
// 3. SMART DISPOSAL GUIDE
// ==========================================

function showDisposalGuide(wasteType) {

    const guide = document.getElementById("disposalGuide");

    const disposalInstructions = {

        organic: {
            bin: "Green Bin",
            method: "Separate food scraps and compost suitable organic waste.",
            tip: "Use kitchen waste to make compost."
        },

        plastic: {
            bin: "Dry Waste / Plastic Recycling Bin",
            method: "Empty and clean recyclable plastic containers. Follow local recycling rules.",
            tip: "Reuse plastic bottles whenever possible."
        },

        paper: {
            bin: "Blue / Dry Waste Bin",
            method: "Keep paper and cardboard dry and separate from food waste.",
            tip: "Reuse paper before recycling it."
        },

        metal: {
            bin: "Dry Waste / Metal Recycling Bin",
            method: "Separate metal cans and recyclable metal items.",
            tip: "Recycle aluminium cans to save resources."
        },

        glass: {
            bin: "Glass Recycling Collection",
            method: "Keep glass separate and follow local glass collection instructions. Handle broken glass carefully.",
            tip: "Reuse glass jars when suitable."
        },

        "e-waste": {
            bin: "Authorized E-Waste Collection",
            method: "Take electronic items and batteries to an authorized e-waste collection centre.",
            tip: "Never put batteries or electronics in regular household bins."
        },

        hazardous: {
            bin: "Authorized Hazardous Waste Collection",
            method: "Keep hazardous materials separate and follow local hazardous waste disposal instructions.",
            tip: "Never mix chemicals or pour hazardous substances into drains."
        }
    };

    const type = wasteType.toLowerCase().trim();
    const info = disposalInstructions[type];

    if (info) {

        guide.innerHTML = `
            <h3>♻️ Smart Disposal Guide</h3>
            <p><strong>Suitable Bin:</strong> ${info.bin}</p>
            <p><strong>Disposal Method:</strong> ${info.method}</p>
            <p><strong>Eco Tip:</strong> ${info.tip}</p>
        `;

    } else {

        guide.textContent =
            "No disposal instructions available for this category.";
    }
}


// ==========================================
// 4. LOAD AI MODEL
// ==========================================

async function loadModel() {

    try {

        loading.textContent = "Loading AI model...";

        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        loading.textContent = "AI model loaded successfully!";

        analyzeBtn.disabled = false;

        console.log("AI Model Loaded Successfully");

    } catch (error) {

        loading.textContent = "Unable to load AI model.";

        console.error("Model Error:", error);
    }
}


// ==========================================
// 5. SELECT WASTE IMAGE
// ==========================================

imageUpload.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        alert("Please select a valid image.");

        return;
    }

    const imageURL = window.URL.createObjectURL(file);

    preview.src = imageURL;

    preview.style.display = "block";

    selectedImage = preview;

    // Reset previous AI result
    detectedWasteCategory = "";

    prediction.textContent = "Ready to analyze.";

    confidence.textContent = "";

});


// ==========================================
// 6. ANALYZE WASTE IMAGE
// ==========================================

analyzeBtn.addEventListener("click", async function() {

    if (!model || !selectedImage) {

        alert("Please load the model and select an image.");

        return;
    }

    try {

        loading.textContent = "Analyzing image...";

        const results = await model.predict(selectedImage);

        // Find highest prediction
        const bestResult = results.reduce((best, current) =>
            current.probability > best.probability ? current : best
        );

        // SAVE DETECTED CATEGORY GLOBALLY
        detectedWasteCategory =
            bestResult.className.toLowerCase().trim();

        const percentage =
            (bestResult.probability * 100).toFixed(2);

        prediction.textContent =
            "Waste Category: " + bestResult.className;

        confidence.textContent =
            "AI Confidence: " + percentage + "%";

        // Show disposal guide
        showDisposalGuide(bestResult.className);

        // Show dustbin animation
        showDustbinAnimation(bestResult.className);

        loading.textContent = "Analysis completed!";

    } catch (error) {

        loading.textContent = "Image analysis failed.";

        console.error("Analysis Error:", error);

    }

});


// ==========================================
// 7. DUSTBIN ANIMATION
// ==========================================

function showDustbinAnimation(wasteType) {

    const animationBox =
        document.getElementById("wasteAnimation");

    const wasteImage =
        document.getElementById("animationWasteImage");

    const uploadedImage =
        document.getElementById("preview");

    const binCategory =
        document.getElementById("binCategory");

    const dustbinIcon =
        document.getElementById("dustbinIcon");


    // Display uploaded image
    wasteImage.src = uploadedImage.src;


    // Dustbin information
    const binDetails = {

        organic: {
            name: "Organic Waste Collection",
            icon: "🌱"
        },

        plastic: {
            name: "Plastic Recycling Collection",
            icon: "♻️"
        },

        paper: {
            name: "Paper Recycling Collection",
            icon: "📄"
        },

        metal: {
            name: "Metal Recycling Collection",
            icon: "🥫"
        },

        glass: {
            name: "Glass Collection Point",
            icon: "🍾"
        },

        "e-waste": {
            name: "Authorized E-Waste Collection",
            icon: "🔋"
        },

        hazardous: {
            name: "Authorized Hazardous Waste Facility",
            icon: "⚠️"
        }

    };


    const selectedBin =
        binDetails[wasteType.toLowerCase().trim()];


    if (selectedBin) {

        binCategory.textContent = selectedBin.name;

        dustbinIcon.textContent = selectedBin.icon;

    } else {

        binCategory.textContent =
            "Check local disposal guidelines";

        dustbinIcon.textContent = "♻️";

    }


    // Show animation section
    animationBox.hidden = false;

    // Restart animation
    animationBox.classList.remove("play-animation");

    // Scroll to animation
    animationBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    void animationBox.offsetWidth;

    animationBox.classList.add("play-animation");

}


// ==========================================
// 8. SMART RECYCLABILITY CHECKER
// ==========================================

const checkRecycleBtn =
    document.getElementById("checkRecycleBtn");

const recycleStatus =
    document.getElementById("recycleStatus");

const recycleAdvice =
    document.getElementById("recycleAdvice");


// CATEGORY-WISE RECYCLING SUGGESTIONS

const recyclingSuggestions = {

    plastic:
        "🧴 Empty and rinse the plastic item. Let it dry, check its recycling symbol, and confirm that your local recycling service accepts it.",

    paper:
        "📄 Keep paper and cardboard clean and dry. Remove plastic covers and flatten cardboard before recycling.",

    glass:
        "🍾 Empty and rinse glass bottles or jars. Separate them according to local collection rules. Handle broken glass carefully.",

    metal:
        "🥫 Empty and rinse metal cans. Let them dry and place accepted metal items in the appropriate recycling collection.",

    organic:
        "🌱 Separate fruit peels, vegetable scraps and suitable food waste. Put them in a compost bin to make natural compost.",

    "e-waste":
        "💻 Keep electronic waste separate. Remove personal data from devices and give them to an authorized e-waste recycler.",

    hazardous:
        "⚠️ Do not put hazardous waste in normal recycling bins. Keep it separate and contact an authorized hazardous waste collection service."

};


// CHECK RECYCLABILITY BUTTON

if (checkRecycleBtn) {

    checkRecycleBtn.addEventListener("click", function() {

        // Check AI detection first
        if (!detectedWasteCategory) {

            recycleStatus.textContent =
                "⚠️ Please analyze a waste image first.";

            recycleAdvice.textContent =
                "Upload an image and click Analyze Waste before checking recyclability.";

            return;
        }


        // Get selected condition
        const selectedCondition = document.querySelector(
            'input[name="wasteCondition"]:checked'
        );


        // Check condition selection
        if (!selectedCondition) {

            recycleStatus.textContent =
                "⚠️ Please select a waste condition.";

            recycleAdvice.textContent =
                "Choose Clean, Wet, Dirty, or Damaged to continue.";

            return;
        }


        const condition = selectedCondition.value;

        const category = detectedWasteCategory;


        // CLEAN WASTE
        if (condition === "clean") {

            recycleStatus.textContent =
                "✅ Ready for Recycling";

            recycleAdvice.textContent =
                recyclingSuggestions[category] ||
                "Check the material type and local recycling rules before disposal.";

        }


        // WET WASTE
        else if (condition === "wet") {

            recycleStatus.textContent =
                "💧 Dry Before Recycling";

            if (category === "organic") {

                recycleAdvice.textContent =
                    "🌱 Suitable organic waste can be composted. Separate excess liquid and avoid mixing it with plastic or other non-organic materials.";

            } else if (category === "e-waste" || category === "hazardous") {

                recycleAdvice.textContent =
                    "⚠️ Keep electronic or hazardous waste away from water. Do not wash it. Follow authorized disposal instructions.";

            } else {

                recycleAdvice.textContent =
                    "Remove excess moisture and dry the item when safe. Then follow the recycling instructions for " + category + ".";

            }

        }


        // DIRTY WASTE
        else if (condition === "dirty") {

            recycleStatus.textContent =
                "🍽️ Clean Before Recycling";

            if (category === "e-waste" || category === "hazardous") {

                recycleAdvice.textContent =
                    "⚠️ Do not wash or handle electronic or hazardous waste with water. Keep it separate and contact an authorized recycler.";

            } else if (category === "organic") {

                recycleAdvice.textContent =
                    "🌱 Food scraps and suitable organic waste can be composted. Remove plastic packaging and other non-organic materials.";

            } else {

                recycleAdvice.textContent =
                    recyclingSuggestions[category] +
                    " Remove food residue when appropriate and allow the item to dry.";

            }

        }


        // DAMAGED WASTE
        else if (condition === "damaged") {

            recycleStatus.textContent =
                "⚠️ Check Material Recyclability";

            if (category === "e-waste" || category === "hazardous") {

                recycleAdvice.textContent =
                    "⚠️ Do not dismantle or repair damaged electronic or hazardous items yourself. Keep them separate and contact an authorized collection centre.";

            } else if (category === "glass") {

                recycleAdvice.textContent =
                    "🍾 Broken glass can cause injuries. Do not put loose broken glass into a regular recycling bin. Follow your local safe glass disposal instructions.";

            } else {

                recycleAdvice.textContent =
                    "Some damaged " + category +
                    " items may still be recyclable. Check local recycling rules and separate reusable or recyclable parts where safe.";

            }

        }

    });

}


// ==========================================
// 9. START AI MODEL
// ==========================================

loadModel();
