const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/projects", require("./routes/project.routes"));
app.use("/api", require("./routes/module.routes")); // Mounted at root as it starts with /projects
app.use("/api/tasks", require("./routes/task.routes"));
app.use("/api/bugs", require("./routes/bug.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));
app.use("/api/forms", require("./routes/form.routes"));

module.exports = app;