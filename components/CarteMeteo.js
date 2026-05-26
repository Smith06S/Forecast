import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function CarteMeteo({ data }) {
  const actuelle = data.actuelle;
  const previsions = data.previsions;

  // Découpe la date de l'API en 3 morceaux distincts pour le bloc vertical
  const extraireMorceauxDate = (dateTxt) => {
    const date = new Date(dateTxt);
    return {
      jourNom: date.toLocaleDateString('fr-FR', { weekday: 'short' }), // "lun.", "mar."
      jourNum: date.toLocaleDateString('fr-FR', { day: 'numeric' }),   // "24"
      moisNom: date.toLocaleDateString('fr-FR', { month: 'short' }),  // "mai"
    };
  };

  return (
    <ScrollView style={styles.scrollMeteo} showsVerticalScrollIndicator={false}>
      
      {/* 1. BLOC PRINCIPAL DE LA VILLE */}
      <View style={styles.carteMeteo}>
        <Text style={styles.ville}>
          {actuelle.name}
        </Text>
        <Text style={styles.temp}>
          {Math.round(actuelle.main.temp)}°
        </Text>
        <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">
          {actuelle.weather[0].description}
        </Text>
        <View style={styles.ligneRessentiIcone}>
          <Image
            style={styles.iconeGrande}
            source={{ uri: `https://openweathermap.org/img/wn/${actuelle.weather[0].icon}@2x.png` }}
          />
          <Text style={styles.ressenti}>
            ↓ {Math.round(actuelle.main.temp_min)}°  ↑ {Math.round(actuelle.main.temp_max)}°
          </Text>
        </View>
      </View>

      {/* 2. BLOC GRILLE DETAILS COMPLET */}
      <View style={styles.carteDetails}>
        <Text style={styles.sousTitre}>DÉTAILS DE LA JOURNÉE</Text>
        
        <View style={styles.grilleDetails}>
          {/* Ligne 1 */}
          <View style={styles.ligneGrille}>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{actuelle.main.humidity}%</Text>
              <Text style={styles.labelDetail}>Humidité</Text>
            </View>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{Math.round(actuelle.wind.speed * 3.6)} km/h</Text>
              <Text style={styles.labelDetail}>Vent</Text>
            </View>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{Math.round(actuelle.main.feels_like)}°</Text>
              <Text style={styles.labelDetail}>Ressenti</Text>
            </View>
          </View>

          {/* Ligne 2 */}
          <View style={styles.ligneGrille}>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{actuelle.main.pressure} hPa</Text>
              <Text style={styles.labelDetail}>Pression</Text>
            </View>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{(actuelle.visibility / 1000).toFixed(1)} km</Text>
              <Text style={styles.labelDetail}>Visibilité</Text>
            </View>
            <View style={styles.blocDetail}>
              <Text style={styles.valeurDetail}>{actuelle.clouds.all}%</Text>
              <Text style={styles.labelDetail}>Nuages</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 3. BLOC LISTE PRÉVISIONS (TEMPÉRATURE UNIQUE) */}
      <View style={styles.carteForecast}>
        <Text style={styles.sousTitre}>PRÉVISIONS À VENIR</Text>
        {previsions.map((jour, index) => {
          const dateMorceaux = extraireMorceauxDate(jour.dt_txt);
          
          return (
            <View key={index} style={styles.ligneForecast}>
              
              {/* Date en bloc vertical */}
              <View style={styles.blocDateVertical}>
                <Text style={styles.dateJourNom}>{dateMorceaux.jourNom}</Text>
                <Text style={styles.dateJourNum}>{dateMorceaux.jourNum}</Text>
                <Text style={styles.dateMoisNom}>{dateMorceaux.moisNom}</Text>
              </View>
              
              {/* Icône météo */}
              <Image
                style={styles.iconePetite}
                source={{ uri: `https://openweathermap.org/img/wn/${jour.weather[0].icon}@2x.png` }}
              />
              
              {/* Description */}
              <Text style={styles.forecastDesc} numberOfLines={1} ellipsizeMode="tail">
                {jour.weather[0].description}
              </Text>
              
              {/* Affichage simple et propre de la température globale à 12h */}
              <View style={styles.blocTempForecast}>
                <Text style={styles.forecastTemp}>{Math.round(jour.main.temp)}°</Text>
              </View>

            </View>
          );
        })}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollMeteo: { flex: 1, marginTop: 8 },
  
  // Carte principale
  carteMeteo: { 
    backgroundColor: '#FFF', borderRadius: 20,
    padding: 24, marginTop: 16, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 6,
    borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 16
  },
  ville: { fontSize: 22, fontWeight: 'bold', color: '#1E3A5F' },
  temp: { fontSize: 72, fontWeight: '200', color: '#1E3A5F', marginVertical: 4 },
  ligneRessentiIcone: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  iconeGrande: { width: 40, height: 40 },
  description: { fontSize: 18, color: '#64748B', textTransform: 'capitalize', fontWeight: '500', paddingHorizontal: 10 },
  ressenti: { fontSize: 15, color: '#64748B', fontWeight: '600', marginLeft: 8 },

  sousTitre: { fontSize: 12, fontWeight: '700', color: '#94A3B8', marginBottom: 16, letterSpacing: 1, textAlign: 'center' },

  // Détails de la journée
  carteDetails: { 
    backgroundColor: '#FFF', borderRadius: 20, padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 3,
    borderWidth: 1, borderColor: '#E2E8F0' 
  },
  grilleDetails: { flexDirection: 'column' },
  ligneGrille: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  blocDetail: { alignItems: 'center', flex: 1, minWidth: '30%' },
  labelDetail: { fontSize: 12, color: '#94A3B8', fontWeight: '500', marginTop: 4 },
  valeurDetail: { fontSize: 17, fontWeight: 'bold', color: '#1E3A5F' },

  // Liste des prévisions
  carteForecast: { 
    backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 35,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 3,
    borderWidth: 1, borderColor: '#E2E8F0' 
  },
  ligneForecast: { 
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10, 
    borderBottomWidth: 1, borderBottomColor: '#F1F5F9' 
  },

  // Bloc Date Vertical 
  blocDateVertical: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  dateJourNom: { fontSize: 11, fontWeight: '600', color: '#64748B', textTransform: 'uppercase' },
  dateJourNum: { fontSize: 18, fontWeight: 'bold', color: '#1E3A5F', marginVertical: -2 },
  dateMoisNom: { fontSize: 11, fontWeight: '500', color: '#94A3B8', textTransform: 'lowercase' },

  iconePetite: { width: 35, height: 35, marginLeft: 8 },
  forecastDesc: { fontSize: 14, color: '#64748B', flex: 1, paddingHorizontal: 8, textTransform: 'capitalize' },

  // Bloc température unique
  blocTempForecast: {
    width: 45,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  forecastTemp: { 
    fontSize: 17, 
    fontWeight: 'bold', 
    color: '#23B2A4',
  }
});