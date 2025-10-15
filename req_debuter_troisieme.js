// Traitement de "req_commencer"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");
let nombre = 0;
const trait = function (req, res, query) {
	let page;
	let marqueurs;
	
	
	
    let afficher_couteau = (fs.readFileSync("couteau.json", "utf-8"));// cest pour lire les fichier json clef couteau et hand 
	let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_hand = (fs.readFileSync("hand.json", "utf-8"));
	
	// AFFICHAGE DE LA PAGE AVEC LES OBJETS ET LE BOUTTON 
	page = fs.readFileSync('demarer_troisieme.html', 'utf-8');
	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.afficher_couteau = (afficher_couteau === "couteau");
	marqueurs.afficher_hand = (afficher_hand === "hand");
	marqueurs.afficher_clef = (afficher_clef === "clef");
	marqueurs.nombre = nombre;

	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
	nombre++;
	console.log(nombre);
};

module.exports = trait;

