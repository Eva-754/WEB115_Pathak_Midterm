function amortizationCalculator() {
    try {

        let initialLoan = parseInt(prompt("Please enter your initial loan amount: "));
        let downPayment = parseFloat(prompt("Please enter your down payment: "))
        let loanTermYears = parseInt(prompt("Please enter your loan term in years: "));
       

        if (loanTermYears != 15 || loanTermYears != 30) {
            alert("Please enter 15 or 30 as the loan term!!")
        };

        if (isNaN(initialLoan) || isNaN(loanTermYears)) {
            alert("Please enter a valid number");
        }; 

        let downpaymentPercent = downPayment / 100 
        let principalLoanAmt = initialLoan - downPayment;
        let annualInt = 0.0575
        let monthlyInt = annualInt / 12;
        let loanTermMonths = loanTermYears / 12;
        let monthlyPayment = ((monthlyInt * principalLoanAmt) / (1 - Math.pow(1 + monthlyInt, -loanTermMonths))).toFixed(2);
        let totalIntPaid = (monthlyPayment * loanTermMonths) - principalLoanAmt;
        let totalLoanCost = principalLoanAmt + totalIntPaid;

        let results = document.getElementById("results");
        results.textContent = "";

        document.getElementById("loanTermYears").textContent = "Loan Term In Years: $" + loanTermYears.toFixed(2);
        document.getElementById("annualInt").textContent = "Annual Interest Rate $" + annualInt.toFixed(2);
        document.getElementById("monthlyInt").textContent = "Monthly Interest Rate: $" + monthlyInt.toFixed(2);
        document.getElementById("princpalLoanAmt").textContent = "Principal Loan Amount: $" + principalLoanAmt.toFixed(2);
        document.getElementById("totalIntPaid").textContent = "Total Interest Paid: $" + totalIntPaid.toFixed(2);
        document.getElementById("monthlyPayment").textContent = "Principal Loan Amount: $" + monthlyPayment.toFixed(2);

        for (let i = 1; i <= 12; i++) {
            let p = document.createElement("p");
            let intPaid = (remainingBalance * monthlyInt)
            let principalPaid = monthlyPayment - intPaid
            let remainingBalance = prinicpalLoanAmt[i] - principalPaid
            if (remainingBalance == 0) {
                let p2 = document.createElement("p");
                p2.textContent = "This ends the Amortization Calclator...";
            };
            results.append(p)
        }; 
    } catch (error) {
        alert("An error has occured");
    };
};
