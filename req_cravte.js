"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {

    let page;
    let marqueurs;          

    let message_cravate = "message_cravate";
    let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_hand = (fs.readFileSync("hand.json", "utf-8"));
    let afficher_machine = (fs.readFileSync("machine.json", "utf-8"));
    let afficher_horloge = (fs.readFileSync("horloge.json", "utf-8"));
    let afficher_alcool = (fs.readFileSync("alcool.json", "utf-8"));
    let afficher_telescope = (fs.readFileSync("telescope.json", "utf-8"));
    let afficher_globe = (fs.readFileSync("globe.json", "utf-8"));
    let afficher_marin = (fs.readFileSync("marin.json", "utf-8"));
    let afficher_bousole = (fs.readFileSync("bousole.json", "utf-8"));
    
    let lire_inventaire = JSON.parse(fs.readFileSync("inventaire7.json", "utf-8"));

    let cravate_inventaire = { 
        "img" : "cravte.png"       
    };

    lire_inventaire.push(cravate_inventaire);
    fs.writeFileSync("inventaire7.json", JSON.stringify(lire_inventaire, null, 2));


    let cravate = "no_cravate";
    fs.writeFileSync("cravate.json", JSON.stringify(cravate));// on va enregistrer no couteau dans le json comme ca le couteau va disparaitre *

    
    page = fs.readFileSync('demarer_quatrieme.html', 'utf-8');
    marqueurs = {};
    marqueurs.controls = "autoplay";
    marqueurs.message_cravate = (message_cravate === "message_cravate");
    marqueurs.afficher_clef = (afficher_clef === "clef");
    marqueurs.afficher_hand = (afficher_hand === "hand");
    marqueurs.afficher_machine = (afficher_machine === "machine");
    marqueurs.afficher_horloge = (afficher_horloge === "horloge");
    marqueurs.afficher_alcool = (afficher_alcool === "alcool");
    marqueurs.afficher_telescope = (afficher_telescope === "telescope");
    marqueurs.afficher_globe = (afficher_globe === "globe");
    marqueurs.afficher_bousole = (afficher_bousole === "bousole");
    marqueurs.afficher_marin = (afficher_marin === "marin");
    page = nunjucks.renderString(page, marqueurs);


    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};
module.exports = trait;