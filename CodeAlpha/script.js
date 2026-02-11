function calculateAge() {
    const dobValue = document.getElementById('dob-input').value;
    
    // Input validation: ensure a date is selected [cite: 35]
    if (!dobValue) {
        alert("Please select a date!");
        return;
    }

    const dob = new Date(dobValue);
    const now = new Date();

    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Output results [cite: 27]
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `You are ${years} years, ${months} months, and ${days} days old.`;
}