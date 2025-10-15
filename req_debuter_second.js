// Traitement de "req_commencer"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;

	fs.writeFileSync("clef.json", "clef", "utf-8");// avant dafficher la page elle affiche dans lles fichier json clef couteau et hand 
	fs.writeFileSync("hand.json", "hand", "utf-8");
	fs.writeFileSync("couteau.json", "couteau", "utf-8");

	// AFFICHAGE DE LA PAGE
	page = fs.readFileSync('demarer_second.html', 'utf-8');

	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.second = " Cliquez sur les objets dans la pièce pour voir s'ils révèlent des indices ou des messages cachés. Cliquez sur le bouton d'inventaire en haut à droite pour voir les objets que vous avez trouvés et réfléchissez à comment les utiliser."
	marqueurs.message = ""
	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;
