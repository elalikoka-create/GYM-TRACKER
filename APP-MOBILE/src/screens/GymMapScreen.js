import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function GymMapScreen() {
  function openMaps() {
    Linking.openURL('https://www.google.com/maps/dir/?api=1&destination=35.7667,-5.7999&travelmode=driving');
  }

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.header}>
        <View><Text style={s.sub}>LOCALISATION</Text><Text style={s.title}>Notre Club de Gym</Text></View>
        <View><Text style={s.city}>Tanger</Text><Text style={s.country}>Maroc</Text></View>
      </View>

      <View style={s.card}>
        {/* Simulated Map */}
        <View style={s.mapBox}>
          <View style={s.marker}>
            <View style={s.markerDot}><Text style={{fontSize:20}}>🏋️</Text></View>
            <View style={s.markerLabel}><Text style={s.markerText}>IronHub Tanger</Text></View>
          </View>
          <Text style={s.coords}>Lat: 35.7667 · Long: -5.7999</Text>
        </View>

        {/* Info Cards */}
        {[
          { icon: '📍', label: 'Adresse', value: '12 Rue Ibn Batouta, Tanger' },
          { icon: '🕐', label: 'Horaires', value: '06:00 – 22:00 (7j/7)' },
          { icon: '📞', label: 'Téléphone', value: '+212 539 000 111' },
        ].map(i => (
          <View key={i.label} style={s.infoRow}>
            <View style={s.infoIcon}><Text style={{fontSize:18}}>{i.icon}</Text></View>
            <View><Text style={s.infoLabel}>{i.label}</Text><Text style={s.infoValue}>{i.value}</Text></View>
          </View>
        ))}

        <TouchableOpacity style={s.dirBtn} onPress={openMaps} activeOpacity={0.8}>
          <Text style={s.dirBtnText}>🧭  Obtenir l'itinéraire</Text>
        </TouchableOpacity>
      </View>
      <View style={{height:30}}/>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.slate50,paddingHorizontal:16},
  header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',backgroundColor:COLORS.white,borderRadius:RADIUS.xl,borderWidth:1,borderColor:COLORS.slate100,paddingHorizontal:20,paddingVertical:14,marginTop:8,...SHADOWS.sm},
  sub:{fontSize:9,fontWeight:'900',letterSpacing:1.5,color:COLORS.slate400},
  title:{fontSize:20,fontWeight:'900',color:COLORS.slate900},
  city:{fontSize:14,fontWeight:'700',color:COLORS.primary,textAlign:'right'},
  country:{fontSize:10,color:COLORS.slate400,textAlign:'right'},
  card:{backgroundColor:COLORS.white,borderRadius:RADIUS.xxl,padding:20,marginTop:12,borderWidth:1,borderColor:COLORS.slate100,...SHADOWS.sm},
  mapBox:{backgroundColor:COLORS.slate50,borderWidth:1,borderColor:COLORS.slate200,borderRadius:RADIUS.xl,height:220,alignItems:'center',justifyContent:'center',marginBottom:16,overflow:'hidden'},
  marker:{alignItems:'center'},
  markerDot:{width:52,height:52,backgroundColor:COLORS.primary,borderRadius:26,alignItems:'center',justifyContent:'center',borderWidth:4,borderColor:COLORS.white,...SHADOWS.emerald},
  markerLabel:{backgroundColor:COLORS.slate900,paddingHorizontal:12,paddingVertical:4,borderRadius:999,marginTop:8},
  markerText:{color:COLORS.white,fontSize:10,fontWeight:'900',letterSpacing:0.5},
  coords:{position:'absolute',bottom:8,right:8,fontSize:9,fontWeight:'700',color:COLORS.slate500,backgroundColor:'rgba(255,255,255,0.8)',paddingHorizontal:8,paddingVertical:4,borderRadius:RADIUS.sm},
  infoRow:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:COLORS.slate50,borderWidth:1,borderColor:COLORS.slate100,borderRadius:RADIUS.xl,padding:14,marginBottom:8},
  infoIcon:{width:40,height:40,backgroundColor:COLORS.white,borderWidth:1,borderColor:COLORS.slate100,borderRadius:RADIUS.lg,alignItems:'center',justifyContent:'center'},
  infoLabel:{fontSize:9,fontWeight:'800',color:COLORS.slate400,letterSpacing:1},
  infoValue:{fontSize:13,fontWeight:'600',color:COLORS.slate900,marginTop:2},
  dirBtn:{backgroundColor:COLORS.primary,borderRadius:RADIUS.xl,paddingVertical:16,alignItems:'center',marginTop:8,...SHADOWS.emerald},
  dirBtnText:{color:COLORS.white,fontWeight:'700',fontSize:14},
});
