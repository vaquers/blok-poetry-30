FROM nginx:alpine
COPY indicator.js indicator.css index.html app.js style.css poems.js /usr/share/nginx/html/
COPY covers /usr/share/nginx/html/covers
COPY photos /usr/share/nginx/html/photos
EXPOSE 80
COPY hero /usr/share/nginx/html/hero
COPY symbols/chevron.right.svg /usr/share/nginx/html/symbols/chevron.right.svg
COPY nginx.conf /etc/nginx/conf.d/default.conf
