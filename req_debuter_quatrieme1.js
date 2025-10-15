"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;

	// Écrire des objets JSON valides dans les fichiers
	fs.writeFileSync("alcool.json", "alcool", "utf-8");
	fs.writeFileSync("cravate.json","cravate", "utf-8");
	fs.writeFileSync("horloge.json","horloge", "utf-8");
	fs.writeFileSync("machine.json","machine" , "utf-8");

	// AFFICHAGE DE LA PAGE
	page = fs.readFileSync('debuter_quatrieme1.html', 'utf-8');

	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.second = "Cliquez sur les objets dans la pièce pour voir s'ils révèlent des indices ou des messages cachés. Cliquez sur le bouton d'inventaire en haut à droite pour voir les objets que vous avez trouvés et réfléchissez à comment les utiliser.";
	marqueurs.message = "";
	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;