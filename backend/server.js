const app = require('./app');

const port = process.env.PORT;

app.listen(port, (e) => {
  console.log(`Server is alive on port number: ${port}`);
});

