FROM nginx:alpine
ENV PORT=8080
COPY default.conf.template /etc/nginx/templates/default.conf.template
COPY index.html styles.css javascript.js /usr/share/nginx/html/
EXPOSE 8080
