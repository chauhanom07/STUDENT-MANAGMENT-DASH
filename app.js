const express = require("express")
const app=express()
app.set("view engine","ejs")            // here we make ejs configure 
app.use(express.static("public"))


app.get("/",(req,res)=>{
    res.render("dashboard",{
        student:students
    })
})
const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];
app.get("/students",(req,res)=>{
    
    res.render("student",{
        student:students
    })
})
app.get("/students/:id", (req, res) => {
const studentId = Number(req.params.id); 
    const foundStudent = students.find(s => s.id === studentId);

    if (!foundStudent) {
        return res.status(404).send('Student not found');
    }
    res.render("student-details", { s: foundStudent });
});




const PORT = process.env.PORT || 3000
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`)
})
