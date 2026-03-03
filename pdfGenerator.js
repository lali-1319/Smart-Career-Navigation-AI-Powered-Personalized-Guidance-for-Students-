window.onload = function() {
    document.getElementById("generatePDF").addEventListener("click", function () {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const studentName = document.getElementById("studentName").value;
        const email = document.getElementById("email").value;
        const phoneNumber = document.getElementById("phoneNumber").value;
        const currentCGPA = document.getElementById("currentCGPA").value;
        

        doc.text("Career Guidance Report", 10, 10);
        doc.text(`Student Name: ${studentName}`, 10, 20);
        doc.text(`Email: ${email}`, 10, 30);
        doc.text(`Phone Number: ${phoneNumber}`, 10, 40);
        doc.text(`Current CGPA: ${currentCGPA}`, 10, 50);

        doc.save("Career_Guidance_Report.pdf");
    });
};
