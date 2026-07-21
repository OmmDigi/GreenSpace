# FIRST RUN THE CERTBOT COINTANER AFTER THE NGINX

1.  docker compose up certbot
2.  docker exec -it certbot sh
3.  docker compose run --rm certbot certonly --webroot -w /var/www/certbot -d greenspaceinterior.in -d www.greenspaceinterior.in -d crm.greenspaceinterior.in --email ommdigitalsolution@gmail.com --agree-tos --no-eff-email

# NOW TO ADD AUTO RENEWAL CERTBOT CERTIFICATES DO THIS

1.  crontab -e (IF IT ASK FOR CHOOSING ANY EDITOR JUST HIT ENTER OR 1 (IT WILL OPEN nano editor))
2.  0 _/12 _ \* \* docker compose run --rm certbot renew --webroot -w /var/www/certbot --quiet && docker exec nginx nginx -s reload (NOW ADD THIS LINE AT BOTTOM CHECK YOUR nginx container name and certbot container name)

# For Omm Ad
docker compose run --rm certbot certonly --webroot -w /var/www/certbot -d ommadvertising.com -d www.ommadvertising.com --email ommdigitalsolution@gmail.com --agree-tos --no-eff-email
