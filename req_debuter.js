// Traitement de "req_commencer"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;

	// AFFICHAGE DE LA PAGE
	page = fs.readFileSync('demarer.html', 'utf-8');

	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.message = "Bienvenue dans le salon."
	marqueurs.second = "Vous venez d'entrer dans la maison et vous vous trouvez maintenant dans le salon, la première pièce."
	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;
