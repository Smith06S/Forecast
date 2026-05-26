import axios from 'axios';
import { OPENWEATHER_API_KEY, OPENWEATHER_BASE_URL } from '@env';

const weatherClient = axios.create({
  baseURL: OPENWEATHER_BASE_URL,
  params: {
    appid: OPENWEATHER_API_KEY,
    units: 'metric',
    lang:  'fr',
  },
});

export async function fetchMeteoParVille(ville) {
  try {
    // 1. Appel pour la météo actuelle (/weather)
    const requeteMeteo = weatherClient.get('/weather', {
      params: { q: ville },
    });

    // 2. Appel pour les prévisions sur 5/6 jours (/forecast)
    const requeteForecast = weatherClient.get('/forecast', {
      params: { q: ville },
    });

    // Déclenchement des deux requêtes en parallèle
    const [reponseMeteo, reponseForecast] = await Promise.all([
      requeteMeteo,
      requeteForecast,
    ]);

    // Filtrage pour ne garder qu'une seule prévision par jour (celle de 12h00)
    const listeJoursFiltres = reponseForecast.data.list.filter((item) =>
      item.dt_txt.includes('12:00:00')
    );

    // On retourne les deux blocs de données combinés dans l'objet principal
    return {
      data: {
        actuelle: reponseMeteo.data,
        previsions: listeJoursFiltres,
      },
      erreur: null,
    };

  } catch (e) {
    const status = e.response?.status;
    let erreur;
    if (status === 404)      erreur = `Ville "${ville}" introuvable`;
    else if (status === 401) erreur = 'Clé API invalide ou non activée';
    else                     erreur = e.message;
    return { data: null, erreur };
  }
}