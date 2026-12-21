FROM nginx:alpine
COPY indicator.js indicator.css index.html app.js style.css poems.js /usr/share/nginx/html/
COPY covers /usr/share/nginx/html/covers
COPY photos /usr/share/nginx/html/photos
EXPOSE 80
COPY hero /usr/share/nginx/html/hero
