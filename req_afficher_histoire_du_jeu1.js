// Traitement de "req_commencer"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;

	
	page = fs.readFileSync('histoire_du_jeu1.html', 'utf-8');

	marqueurs = {};
	marqueurs.controls = "autoplay";
	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;