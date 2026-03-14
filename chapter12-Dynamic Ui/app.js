// const path = require('path');
// const express = require('express'); // external module

// const userRouter = require('./routes/userRouter'); // importing userRouter
// const { hostRouter } = require('./routes/hostRouter'); // importing hostRouter
// const rootDir = require("./utils/pathUtils");

// const app = express();
// app.set('view engine','ejs');
// app.set("views",)

// // middleware
// app.use(express.urlencoded({ extended: true }));

// // Routers
// app.use(userRouter);
// app.use("/host", hostRouter);

// // Static files (CSS, JS, Images)
// app.use(express.static(path.join(rootDir, 'public')));

// // 404 Page
// app.use((req, res, next) => {
//   res.status(404).sendFile(path.join(rootDir, 'views', '404.html'));
// });

// // Tailwind command (for reference):
// // npx tailwindcss -i ./src/input.css -o ./src/output.css --watch

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server starting to listen at port http://localhost:${PORT}`);
// });



// Core Module
const path = require('path');

// External Module
const express = require('express');

//Local Module
const userRouter = require("./routes/userRouter")
const {hostRouter} = require("./routes/hostRouter")
const rootDir = require("./utils/pathUtils");

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, 'public')))

app.use((req, res, next) => {
  res.status(404).render('404', {pageTitle: 'Page Not Found'});
})

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});