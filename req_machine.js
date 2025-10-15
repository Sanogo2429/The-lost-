"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {

    let page;
    let marqueurs;          

    let message_machine = "message_machine";
    let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_hand = (fs.readFileSync("hand.json", "utf-8"));
    let afficher_cravate = (fs.readFileSync("cravate.json", "utf-8"));
    let afficher_horloge = (fs.readFileSync("horloge.json", "utf-8"));
    let afficher_alcool = (fs.readFileSync("alcool.json", "utf-8"));
    let lire_inventaire = JSON.parse(fs.readFileSync("inventaire6.json", "utf-8"));
    

    let machine_inventaire = { 
        "img" : "machine.png"       
    };

    lire_inventaire.push(machine_inventaire);
    fs.writeFileSync("inventaire6.json", JSON.stringify(lire_inventaire, null, 2));


    let machine = "no_machine";
    fs.writeFileSync("machine.json", JSON.stringify(machine));// on va enregistrer no couteau dans le json comme ca le couteau va disparaitre *

    
    page = fs.readFileSync('demarer_quatrieme.html', 'utf-8');
    marqueurs = {};
    marqueurs.controls = "autoplay";
    marqueurs.message_machine = (message_machine=== "message_machine");
    marqueurs.afficher_clef = (afficher_clef === "clef");
    marqueurs.afficher_hand = (afficher_hand === "hand");
    marqueurs.afficher_cravate = (afficher_cravate === "cravate");
    marqueurs.afficher_horloge = (afficher_horloge === "horloge");
    marqueurs.afficher_alcool = (afficher_alcool === "alcool");
    page = nunjucks.renderString(page, marqueurs);


    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};
module.exports = trait;