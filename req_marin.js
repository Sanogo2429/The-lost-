"use strict";

const fs = require("fs");
const nunjucks = require("nunjucks");

const trait = function (req, res, query) {
    let page;
    let marqueurs;
    let message_marin = "message_marin";

    let lire_inventaire = JSON.parse(fs.readFileSync("inventaire10.json", "utf-8"));

    let marin_inventaire = { 
        "img" : "marin.png"       
    };

    lire_inventaire.push(marin_inventaire);
    fs.writeFileSync("inventaire10.json", JSON.stringify(lire_inventaire, null, 2));

    let afficher_hand = (fs.readFileSync("hand.json", "utf-8"));
    let afficher_couteau = (fs.readFileSync("couteau.json", "utf-8"));
    let afficher_horloge = (fs.readFileSync("horloge.json", "utf-8"));
    let afficher_machine = (fs.readFileSync("machine.json", "utf-8"));
    let afficher_cravate = (fs.readFileSync("cravate.json", "utf-8"));
    let afficher_globe = (fs.readFileSync("globe.json", "utf-8"));
    let afficher_telescope = (fs.readFileSync("telescope.json", "utf-8"));
    let afficher_bousole = (fs.readFileSync("bousole.json", "utf-8"));
    let afficher_clef = (fs.readFileSync("clef.json", "utf-8"));
    let afficher_alcool = (fs.readFileSync("alcool.json", "utf-8"));


    
    
    
    let marin = "no_marin";
	fs.writeFileSync("marin.json", JSON.stringify(marin));

        page = fs.readFileSync('demarer_cinquieme.html', 'utf-8');
        marqueurs = {};
        marqueurs.controls = "autoplay";
        marqueurs.message_marin = (message_marin === "message_marin");
        marqueurs.afficher_hand = (afficher_hand === "hand");
        marqueurs.afficher_couteau = (afficher_couteau === "couteau");
        marqueurs.afficher_cravate = (afficher_cravate === "cravate");
        marqueurs.afficher_machine = (afficher_machine === "machine");
        marqueurs.afficher_horloge = (afficher_horloge === "horloge");
        marqueurs.afficher_globe = (afficher_globe === "globe");
        marqueurs.afficher_telescope = (afficher_telescope === "telescope");
        marqueurs.afficher_bousole = (afficher_bousole === "bousole");
        marqueurs.afficher_clef = (afficher_clef === "clef");
        marqueurs.afficher_alcool = (afficher_alcool === "alcool");
        page = nunjucks.renderString(page, marqueurs);


    
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(page);
    res.end();
};

module.exports = trait;