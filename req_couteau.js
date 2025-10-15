"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {

    let page;
    let marqueurs;          

    let message_couteau = "message_couteau";
    let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_hand = (fs.readFileSync("hand.json", "utf-8"));
    let afficher_machine = (fs.readFileSync("machine.json", "utf-8"));
    let afficher_horloge = (fs.readFileSync("horloge.json", "utf-8"));
    let afficher_cravate = (fs.readFileSync("cravate.json", "utf-8"));
    let afficher_globe = (fs.readFileSync("globe.json", "utf-8"));
    let afficher_telescope = (fs.readFileSync("telescope.json", "utf-8"));
    let afficher_bousole = (fs.readFileSync("bousole.json", "utf-8"));
    let afficher_marin = (fs.readFileSync("marin.json", "utf-8"));
    let afficher_alcool = (fs.readFileSync("alcool.json", "utf-8"));

    let lire_inventaire = JSON.parse(fs.readFileSync("inventaire1.json", "utf-8"));

    let couteau_inventaire = { 
        "img" : "couteau.png"       
    };

    lire_inventaire.push(couteau_inventaire);
    fs.writeFileSync("inventaire1.json", JSON.stringify(lire_inventaire, null, 2));


    let couteau = "no_couteau";
    fs.writeFileSync("couteau.json", JSON.stringify(couteau));// on va enregistrer no couteau dans le json comme ca le couteau va disparaitre *

    
    page = fs.readFileSync('demarer_troisieme.html', 'utf-8');
    marqueurs = {};
    marqueurs.controls = "autoplay";
    marqueurs.message_couteau = (message_couteau === "message_couteau");
    marqueurs.afficher_clef = (afficher_clef === "clef");
    marqueurs.afficher_hand = (afficher_hand === "hand");
    marqueurs.afficher_horloge = (afficher_horloge === "horloge");
    marqueurs.afficher_machine = (afficher_machine === "machine");
    marqueurs.afficher_cravate = (afficher_cravate === "cravate");
    marqueurs.afficher_globe = (afficher_globe === "globe");
    marqueurs.afficher_telescope = (afficher_telescope === "telescope");
    marqueurs.afficher_bousole = (afficher_bousole === "bousole");
    marqueurs.afficher_alcool = (afficher_alcool === "alcool");
    marqueurs.afficher_marin = (afficher_marin === "marin")
    page = nunjucks.renderString(page, marqueurs);


    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};
module.exports = trait;