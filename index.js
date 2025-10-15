// Site WEB demo PI
 
"use strict";
 
const http = require("http");
const url = require("url");
let mon_serveur;
let port;
 
// DECLARATION DES DIFFERENTS MODULES CORRESPONDANT A CHAQUE ACTION
const req_demarer = require("./req_demarer.js");
const req_afficher_formulaire = require("./req_afficher_formulaire.js");
const req_inscrire = require("./req_inscrire.js");
const req_identifier = require("./req_indentifier.js");
const req_commencer = require("./req_commencer.js");
const req_afficher_histoire_du_jeu1 = require("./req_afficher_histoire_du_jeu1.js");
const req_afficher_histoire_du_jeu2 = require("./req_afficher_histoire_du_jeu2.js");
const req_debuter = require("./req_debuter.js");
const req_debuter_second = require("./req_debuter_second.js");
const req_debuter_troisieme = require("./req_debuter_troisieme.js");
const req_afficher_inventaire = require("./req_afficher_inventaire.js");
const req_retour = require("./req_retour.js");
const req_hand = require("./req_hand.js");
const req_couteau = require("./req_couteau.js");
const req_clef = require("./req_clef.js");
const req_telescope = require("./req_telescope.js");
const req_bousole = require("./req_bousole.js");
const req_globe = require("./req_globe.js");
const req_marin = require("./req_marin.js");
const req_debuter_cinquieme = require("./req_debuter_cinquieme.js");
const req_debuter_quatrieme = require("./req_debuter_quatrieme.js");
const req_debuter_quatrieme1 = require("./req_debuter_quatrieme1.js");
const req_suspect1 = require("./req_suspect1.js");
const req_suspect2 = require("./req_suspect2.js");
const req_suspect3 = require("./req_suspect3.js");
const req_final = require("./req_final.js");





//const req_debuter_quatrieme1 = require("./req_debuter_quatrieme1.js");
//const req_debuter_quatrieme = require("./req_debuter_quatrieme.js");
const req_cravte = require("./req_cravte.js");
const req_alcool = require("./req_alcool.js");
const req_horloge = require("./req_horloge.js");
const req_machine = require("./req_machine.js");


<<<<<<< HEAD
=======

>>>>>>> 0ff58cd9d165fea2893b35e7c9e0d024f0131696
const req_statique = require("./req_statique.js");
const req_erreur = require("./req_erreur.js");
 
// FONCTION DE CALLBACK APPELLEE POUR CHAQUE REQUETE
const traite_requete = function (req, res) {
 

<<<<<<< HEAD

=======
>>>>>>> 0ff58cd9d165fea2893b35e7c9e0d024f0131696
 
    let requete;
    let pathname;
    let query;
 
    console.log("URL reçue : " + req.url);
    requete = url.parse(req.url, true);
    pathname = requete.pathname;
    query = requete.query;
 
<<<<<<< HEAD
=======
    // ROUTEUR
 
   
 
   
    console.log("URL reçue : " + req.url);
    requete = url.parse(req.url, true);
    pathname = requete.pathname;
    query = requete.query;
 
    // ROUTEUR
 
    try {
        switch (pathname) {
            case '/':
            case '/req_demarer':
                req_demarer(req, res, query);
                break;
            case '/req_afficher_formulaire':
                req_afficher_formulaire(req, res, query);
           
            case '/req_inscrire':
                req_inscrire(req, res, query);
                break;
            case '/req_identifier':
                req_identifier(req, res, query);
                break;
            case '/req_commencer':
                req_commencer(req, res, query);
                break;
            case '/req_afficher_histoire_du_jeu1':
                req_afficher_histoire_du_jeu1(req, res, query);
                break;
            case '/req_afficher_histoire_du_jeu2':
                req_afficher_histoire_du_jeu2(req, res, query);
                break;
            case '/req_debuter':
                req_debuter(req, res, query);
                break;
            case '/req_debuter_second':
                req_debuter_second(req, res, query);
                break;
            case '/req_debuter_troisieme':
                req_debuter_troisieme(req, res, query);
                break;
            case '/req_hand':
                req_hand(req, res, query);
                break;
            case '/req_couteau':
                req_couteau(req, res, query);
                break;
            case '/req_clef':
                req_clef(req, res, query);
                break;
            case '/req_afficher_inventaire':
                req_afficher_inventaire(req, res, query);
                break;
            case '/req_retour':
                req_retour(req, res, query);
                break;
            case '/req_debuter_quatrieme1':
                req_debuter_quatrieme1(req, res, query);
                break
            case '/req_debuter_quatrieme':
                req_debuter_quatrieme(req, res, query);
                break
            case '/req_cravte':
                req_cravte(req, res, query);
                break
            case '/req_alcool':
                req_alcool(req, res, query);
                break
            case '/req_horloge':
                req_horloge(req, res, query);
                break
            case '/req_machine':
                req_machine(req, res, query);
                break
			case '/req_suspect1':
				req_suspect1(req, res, query);
				break 
			case '/req_suspect2':
				req_suspect2(req, res, query);
				break
			case '/req_suspect3':
				req_suspect3(req, res, query);
				break 
			case '/req_final':
				req_final(req, res, query);
				break 	
            default:
                req_statique(req, res, query);
                break;

        }
    } catch (e) {
        console.log('Erreur : ' + e.stack);
        console.log('Erreur : ' + e.message);
        // console.trace();
        req_erreur(req, res, query);
    }


	console.log("URL reçue : " + req.url);
	requete = url.parse(req.url, true);
	pathname = requete.pathname;
	query = requete.query;

>>>>>>> 0ff58cd9d165fea2893b35e7c9e0d024f0131696
	// ROUTEUR

	try {
		switch (pathname) {
			case '/':
			case '/req_demarer':
				req_demarer(req, res, query);
				break;
			case '/req_afficher_formulaire':
				req_afficher_formulaire(req, res, query);
				break;
			case '/req_inscrire':
				req_inscrire(req, res, query);
				break;
			case '/req_identifier':
				req_identifier(req, res, query);
				break;
			case '/req_commencer':
				req_commencer(req, res, query);
				break;
			case '/req_afficher_histoire_du_jeu1':
				req_afficher_histoire_du_jeu1(req, res, query);
				break;
			case '/req_afficher_histoire_du_jeu2':
				req_afficher_histoire_du_jeu2(req, res, query);
				break;
			case '/req_debuter':
				req_debuter(req, res, query);
				break;
			case '/req_debuter_second':
				req_debuter_second(req, res, query);
				break;
			case '/req_debuter_troisieme':
				req_debuter_troisieme(req, res, query);
				break;
			case '/req_hand':
				req_hand(req, res, query);
				break;
			case '/req_couteau':
				req_couteau(req, res, query);
				break;
			case '/req_clef':
				req_clef(req, res, query);
				break;
			case '/req_afficher_inventaire':
				req_afficher_inventaire(req, res, query);
				break;
			case '/req_retour':
				req_retour(req, res, query);
		    case '/req_debuter_cinquieme':
				req_debuter_cinquieme(req, res, query);
				break;	
			case '/req_telescope':
				req_telescope(req, res, query);
				break;
			case '/req_bousole':
				req_bousole(req, res, query);
				break;
			case '/req_globe':
				req_globe(req, res, query);
				break;
			case '/req_marin':
				req_marin(req, res, query);
				break;		
			case '/req_debuter_quatrieme1':
				req_debuter_quatrieme1(req, res, query);
				break
			case '/req_debuter_quatrieme':
				req_debuter_quatrieme(req, res, query);
				break
			case '/req_cravte':
				req_cravte(req, res, query);
				break
			case '/req_alcool':
				req_alcool(req, res, query);
				break
			case '/req_horloge':
				req_horloge(req, res, query);
				break
			case '/req_machine':
			req_machine(req, res, query);
				break
			


			default:
				req_statique(req, res, query);
				break;
		}
	} catch (e) {
		console.log('Erreur : ' + e.stack);
		console.log('Erreur : ' + e.message);
		// console.trace();
		req_erreur(req, res, query);
	}

};
 
// CREATION ET LANCEMENT DU SERVEUR
 
mon_serveur = http.createServer(traite_requete);
port = 5000;
// Pour récupérer le numéro du port depuis la ligne de commande. Exemple : node index.js 5000
// port = process.argv[2];
console.log("Serveur en ecoute sur port " + port);
mon_serveur.listen(port);
 
