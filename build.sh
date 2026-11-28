#!/bin/sh
set -eu
mkdir -p public/assets/photos
cp index.html mentions-legales.html confidentialite.html robots.txt sitemap.xml public/
cp styles.css script.js favicon.svg Logo-Focale-sans-Instagram.png public/assets/
cp logo-apple.svg logo-logitech.svg logo-barco.svg logo-yealink.png logo-synology.svg public/assets/
cp reunion.jpg apple.jpg photo-studio-selected.webp public/assets/photos/
