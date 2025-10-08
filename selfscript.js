document.addEventListener("DOMContentLoaded", function () {
    const submitButton = document.getElementById('submit');
    const recommendationElement = document.getElementById('recommendation');

    submitButton.addEventListener('click', function () {
        let phqTotal = 0;
        let gadTotal = 0;

        // Function to get selected value of radio buttons
        function getSelectedValue(name) {
            const selectedOption = document.querySelector(`input[name="${name}"]:checked`);
            return selectedOption ? parseInt(selectedOption.value) : 0;
        }

        // PHQ-9 Total Score
        for (let i = 1; i <= 9; i++) {
            phqTotal += getSelectedValue(`phq${i}`);
        }

        // GAD-7 Total Score
        for (let i = 1; i <= 7; i++) {
            gadTotal += getSelectedValue(`gad${i}`);
        }

        // Displaying the results
        let recommendationText = '';

        // Depression Analysis
        if (phqTotal >= 20) {
            recommendationText += "<p><strong>Severe Depression:</strong> Please seek professional help immediately.</p>";
        } else if (phqTotal >= 15) {
            recommendationText += "<p><strong>Moderate Depression:</strong> Therapy or counseling is recommended.</p>";
        } else if (phqTotal >= 10) {
            recommendationText += "<p><strong>Mild Depression:</strong> Consider mindfulness or stress-management techniques.</p>";
        } else {
            recommendationText += "<p><strong>Low Depression:</strong> Continue with your self-care and mental wellness activities.</p>";
        }

        // Anxiety Analysis
        if (gadTotal >= 15) {
            recommendationText += "<p><strong>Severe Anxiety:</strong> Please seek professional help immediately.</p>";
        } else if (gadTotal >= 10) {
            recommendationText += "<p><strong>Moderate Anxiety:</strong> Practice relaxation techniques and consider talking to a therapist.</p>";
        } else if (gadTotal >= 5) {
            recommendationText += "<p><strong>Mild Anxiety:</strong> Relaxation and mindfulness exercises may help reduce symptoms.</p>";
        } else {
            recommendationText += "<p><strong>Low Anxiety:</strong> Continue practicing self-care and managing stress effectively.</p>";
        }

        recommendationElement.innerHTML = recommendationText;
    });
});
