// Traitement de "req_INVENTAIRE"

"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
	let page;
	let marqueurs;

	// lit dans le fichier ivent.json

    let inventaire1 = JSON.parse(fs.readFileSync("inventaire1.json", "utf-8"));
    let inventaire2 = JSON.parse(fs.readFileSync("inventaire2.json", "utf-8"));
    let inventaire3 = JSON.parse(fs.readFileSync("inventaire3.json", "utf-8"));
	let inventaire4 = JSON.parse(fs.readFileSync("inventaire4.json", "utf-8"));
    let inventaire5 = JSON.parse(fs.readFileSync("inventaire5.json", "utf-8"));
	let inventaire6 = JSON.parse(fs.readFileSync("inventaire6.json", "utf-8"));
	let inventaire7 = JSON.parse(fs.readFileSync("inventaire7.json", "utf-8"));
	let inventaire8 = JSON.parse(fs.readFileSync("inventaire8.json", "utf-8"));
	let inventaire9 = JSON.parse(fs.readFileSync("inventaire9.json", "utf-8"));
	let inventaire10 = JSON.parse(fs.readFileSync("inventaire10.json", "utf-8"));
	let inventaire11 = JSON.parse(fs.readFileSync("inventaire11.json", "utf-8"));

	// AFFICHAGE DE LA PAGE
	page = fs.readFileSync('inventaire.html', 'utf-8');

	marqueurs = {};
	marqueurs.controls = "autoplay";
	marqueurs.inventaire1 = inventaire1;
	marqueurs.inventaire2 = inventaire2;
	marqueurs.inventaire3 = inventaire3;
	marqueurs.inventaire4 = inventaire4;
	marqueurs.inventaire5 = inventaire5;
	marqueurs.inventaire6 = inventaire6;
	marqueurs.inventaire7 = inventaire7;
	marqueurs.inventaire8 = inventaire8;
	marqueurs.inventaire9 = inventaire9;
	marqueurs.inventaire10 = inventaire10;
	marqueurs.inventaire11 = inventaire11;

	page = nunjucks.renderString(page, marqueurs);

	res.writeHead(200, { 'Content-Type': 'text/html' });
	res.write(page);
	res.end();
};

module.exports = trait;