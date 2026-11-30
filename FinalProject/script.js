
const catQuiz = document.getElementById("catQuiz");
const quizResult = document.getElementById("quizResult");

if (catQuiz && quizResult) {

    catQuiz.addEventListener("submit", function(event) {

        event.preventDefault();

        const answers = new FormData(catQuiz);

        const scores = {
            cozy: 0,
            playful: 0,
            independent: 0
        };

        for (const answer of answers.values()) {
            scores[answer]++;
        }

        const winner = Object.keys(scores).reduce(function(a, b) {
            return scores[a] >= scores[b] ? a : b;
        });

        const results = {

            cozy: {
                title: "The Cozy Companion",
                description: "You might enjoy an affectionate cat who loves relaxing, spending time with you, and curling up for a nap."
            },

            playful: {
                title: "The Playful Companion",
                description: "You might enjoy a curious and energetic cat who loves toys, exploring, and interactive playtime."
            },

            independent: {
                title: "The Independent Companion",
                description: "You might enjoy a laid-back cat who appreciates companionship but also enjoys having their own space."
            }

        };

        quizResult.innerHTML =
            "<h3>" + results[winner].title + "</h3>" +
            "<p>" + results[winner].description + "</p>";

        quizResult.hidden = false;

    });

    catQuiz.addEventListener("reset", function() {
        quizResult.hidden = true;
        quizResult.innerHTML = "";
    });

}

// Adoption Preparation Checklist

const adoptionChecklist = document.getElementById("adoptionChecklist");
const adoptionProgress = document.getElementById("adoptionProgress");
const adoptionCount = document.getElementById("adoptionCount");
const resetAdoption = document.getElementById("resetAdoption");

if (adoptionChecklist && adoptionProgress && adoptionCount && resetAdoption) {

    const adoptionBoxes = adoptionChecklist.querySelectorAll(
        'input[type="checkbox"]'
    );

    function updateAdoptionChecklist() {

        let completed = 0;

        adoptionBoxes.forEach(function(checkbox) {

            if (checkbox.checked) {
                completed++;
            }

            checkbox.parentElement.classList.toggle(
                "completed",
                checkbox.checked
            );

        });

        adoptionProgress.max = adoptionBoxes.length;
        adoptionProgress.value = completed;

        adoptionCount.textContent =
            completed + " of " + adoptionBoxes.length + " items completed";

        if (completed === adoptionBoxes.length) {
            adoptionCount.textContent =
                "All items checked! Continue researching before adopting.";
        }

    }

    adoptionBoxes.forEach(function(checkbox) {

        checkbox.addEventListener(
            "change",
            updateAdoptionChecklist
        );

    });

    resetAdoption.addEventListener("click", function() {

        adoptionBoxes.forEach(function(checkbox) {
            checkbox.checked = false;
        });

        updateAdoptionChecklist();

    });

    updateAdoptionChecklist();

}
