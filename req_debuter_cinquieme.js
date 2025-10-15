"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
    let page;
    let marqueurs;

    // Lire et analyser les fichiers JSON
    let afficher_telescope = JSON.parse(fs.readFileSync("telescope.json", "utf-8"));
    let afficher_marin = JSON.parse(fs.readFileSync("marin.json", "utf-8"));
    let afficher_globe = JSON.parse(fs.readFileSync("globe.json", "utf-8"));
    let afficher_bousole = JSON.parse(fs.readFileSync("bousole.json", "utf-8"));

    console.log(afficher_telescope);
    console.log(afficher_marin);
    console.log(afficher_globe);
    console.log(afficher_bousole);

    // Lire le fichier HTML
    page = fs.readFileSync('demarer_cinquieme.html', 'utf-8');
    marqueurs = {};
    marqueurs.controls = "autoplay";
    marqueurs.afficher_globe = afficher_globe;
    marqueurs.afficher_telescope = afficher_telescope;
    marqueurs.afficher_bousole = afficher_bousole;
    marqueurs.afficher_marin = afficher_marin;

    // Rendre la page avec Nunjucks
    page = nunjucks.renderString(page, marqueurs);

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};

module.exports = trait;
