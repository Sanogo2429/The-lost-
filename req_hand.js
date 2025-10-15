"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
    let page;
    let marqueurs;
    let message_hand = "message_hand";
    
    let lire_inventaire = JSON.parse(fs.readFileSync("inventaire3.json", "utf-8"));

    let hand_inventaire = { 
        "img" : "hand_blood.png"       
    };

    lire_inventaire.push(hand_inventaire);
    fs.writeFileSync("inventaire3.json", JSON.stringify(lire_inventaire, null, 2));

    let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_couteau =(fs.readFileSync("couteau.json", "utf-8"));
    let afficher_horloge =(fs.readFileSync("horloge.json", "utf-8"));
    let afficher_machine =(fs.readFileSync("machine.json", "utf-8"));
    let afficher_cravate =(fs.readFileSync("cravate.json", "utf-8"));
    let afficher_alcool = (fs.readFileSync("cravate.json", "utf-8"));

    let hand = "no_hand";
	fs.writeFileSync("hand.json", JSON.stringify(hand));

        page = fs.readFileSync('demarer_troisieme.html', 'utf-8');
        marqueurs = {};
        marqueurs.controls = "autoplay";
        marqueurs.message_hand= (message_hand === "message_hand");
        marqueurs.afficher_clef = (afficher_clef === "clef");
        marqueurs.afficher_couteau = (afficher_couteau === "couteau");
        marqueurs.afficher_horloge = (afficher_horloge === "horloge");
        marqueurs.afficher_cravate = (afficher_cravate === "cravate");
        marqueurs.afficher_machine = (afficher_machine === "machine");
        marqueurs.afficher_alcool = (afficher_alcool === "alcool");
        page = nunjucks.renderString(page, marqueurs);


    
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};

module.exports = trait;
