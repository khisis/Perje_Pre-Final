const express = require("express");
const app = express();
const port = 3005;
const db = require("./model");

const CourseRouter = require("./model/course");
const StudentRouter = require("./model/student");
const EnrollmentRouter = require("./model/enrollment"); // Fix here

app.use(express.json());

app.use("/api/Course", CourseRouter);
app.use("/api/Student", StudentRouter);
app.use("/api/Enrollment", EnrollmentRouter); // Fix typo here

app.get("/", (req, res) => {
  res.send("Hello World");
});

// Sync database and then start server
db.sequelize
  .sync()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync db:", err);
  });
