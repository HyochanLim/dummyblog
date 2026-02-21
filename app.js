const path = require('path');

const express = require('express');

const blogRoutes = require('./routes/blog');

const app = express();

// Activate EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // 웹페이지를 구성하는 템플릿은 이 폴더에 위치하고 있다는 것을 알려준다

app.use(express.urlencoded({ extended: true })); // Parse incoming request bodies
app.use(express.static('public')); // Serve static files (e.g. CSS files) 실제 ejs파일에 있는 css파일의 주소는 이 ejs파일이 어떤 css디자인을 선택하는지 가리키는 경로일 뿐이고, 실제 css파일을 브라우저에 전송하는 역할을 하는 코드는 이 줄이다

app.use(blogRoutes);

app.use(function (error, req, res, next) {
  // Default error handling function
  // Will become active whenever any route / middleware crashes
  console.log(error);
  res.status(500).render('500');
});

app.listen(3000);
