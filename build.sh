#!/bin/sh
set -eu
mkdir -p public/assets/photos
rm -f public/reseau-wifi-sauvegarde.html
cp index.html mentions-legales.html confidentialite.html informations.html robots.txt sitemap.xml public/
cp apple-en-entreprise.html salles-de-reunion.html site.css public/
cp styles.css script.js favicon.svg Logo-Focale-sans-Instagram.png public/assets/
cp logo-apple.svg logo-logitech.svg logo-barco.svg logo-yealink.png logo-synology.svg public/assets/
cp reunion.jpg apple.jpg photo-studio-selected.webp public/assets/photos/
