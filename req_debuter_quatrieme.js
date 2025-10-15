// Traitement de "req_commencer"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;
	
    let afficher_cravate = (fs.readFileSync("cravate.json", "utf-8"));// cest pour lire les fichier json clef couteau et hand 
	let afficher_alcool = (fs.readFileSync("alcool.json", "utf-8"));
    let afficher_machine = (fs.readFileSync("machine.json", "utf-8"));
    let afficher_horloge = (fs.readFileSync("horloge.json", "utf-8"));

	console.log(afficher_cravate);
	console.log(afficher_horloge);
	console.log(afficher_alcool);
	console.log(afficher_machine);

	
	page = fs.readFileSync('demarer_quatrieme.html', 'utf-8');
	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.afficher_cravate = (afficher_cravate === "cravate");
	marqueurs.afficher_alcool = (afficher_alcool === "alcool");
	marqueurs.afficher_machine = (afficher_machine === "machine");
	marqueurs.afficher_horloge = (afficher_horloge === "horloge");


	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;