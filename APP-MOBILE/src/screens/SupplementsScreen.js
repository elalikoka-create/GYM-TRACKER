import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import api from '../api/axios';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function SupplementsScreen() {
  const [supps, setSupps] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/supplements', { params: { goal: filter } })
      .then(r => setSupps(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.header}>
        <View><Text style={s.sub}>NUTRITION</Text><Text style={s.title}>Suppléments</Text></View>
        <View><Text style={s.count}>{supps.length}</Text><Text style={s.countL}>Produits</Text></View>
      </View>
      <View style={s.filters}>
        {['all','bulk','cut'].map(f=>(
          <TouchableOpacity key={f} style={[s.chip, filter===f&&s.chipActive]} onPress={()=>setFilter(f)}>
            <Text style={[s.chipText, filter===f&&s.chipTextActive]}>{f==='all'?'Tous':f==='bulk'?'💪 Masse':'🔥 Sèche'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{marginTop:40}} /> : (
        <View style={s.grid}>
          {supps.map(sp=>(
            <View key={sp.id} style={s.card}>
              <View style={s.icon}><Text style={{fontSize:22}}>💊</Text></View>
              <Text style={s.name}>{sp.name}</Text>
              <Text style={s.desc} numberOfLines={2}>{sp.description}</Text>
              <View style={s.matchBox}>
                <View style={s.matchHeader}><Text style={s.matchLabel}>COMPATIBILITÉ</Text><Text style={s.matchPct}>{sp.match_percentage}%</Text></View>
                <View style={s.matchBar}><View style={[s.matchFill,{width:`${sp.match_percentage}%`}]}/></View>
              </View>
              <View style={s.footer}>
                <View style={[s.goalBadge, {backgroundColor: sp.recommended_for==='bulk'?COLORS.emerald50:sp.recommended_for==='cut'?COLORS.orange50:COLORS.blue50}]}>
                  <Text style={[s.goalText, {color: sp.recommended_for==='bulk'?COLORS.emerald700:sp.recommended_for==='cut'?COLORS.orange700:COLORS.blue700}]}>
                    {sp.recommended_for==='both'?'Tous':sp.recommended_for==='bulk'?'Masse':'Sèche'}
                  </Text>
                </View>
                <Text style={s.price}>{sp.price} DH</Text>
              </View>
            </View>
          ))}
        </View>
      )}
      <View style={{height:30}}/>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.slate50,paddingHorizontal:16},
  header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',backgroundColor:COLORS.white,borderRadius:RADIUS.xl,borderWidth:1,borderColor:COLORS.slate100,paddingHorizontal:20,paddingVertical:14,marginTop:8,...SHADOWS.sm},
  sub:{fontSize:9,fontWeight:'900',letterSpacing:1.5,color:COLORS.slate400},
  title:{fontSize:20,fontWeight:'900',color:COLORS.slate900},
  count:{fontSize:14,fontWeight:'700',color:COLORS.primary,textAlign:'right'},
  countL:{fontSize:10,color:COLORS.slate400,textAlign:'right'},
  filters:{flexDirection:'row',gap:8,marginTop:12},
  chip:{paddingHorizontal:16,paddingVertical:10,borderRadius:RADIUS.lg,borderWidth:1,borderColor:COLORS.slate200,backgroundColor:COLORS.white},
  chipActive:{backgroundColor:COLORS.emerald50,borderColor:COLORS.emerald200},
  chipText:{fontSize:12,fontWeight:'700',color:COLORS.slate500},
  chipTextActive:{color:COLORS.emerald700},
  grid:{marginTop:12,gap:12},
  card:{backgroundColor:COLORS.white,borderRadius:RADIUS.xxl,padding:20,borderWidth:1,borderColor:COLORS.slate100,...SHADOWS.sm},
  icon:{width:48,height:48,backgroundColor:COLORS.emerald50,borderRadius:RADIUS.xl,alignItems:'center',justifyContent:'center',marginBottom:12},
  name:{fontSize:14,fontWeight:'700',color:COLORS.slate900,marginBottom:4},
  desc:{fontSize:12,color:COLORS.slate400,lineHeight:18,marginBottom:12},
  matchBox:{backgroundColor:COLORS.slate50,padding:12,borderRadius:RADIUS.xl,borderWidth:1,borderColor:COLORS.slate100,marginBottom:12},
  matchHeader:{flexDirection:'row',justifyContent:'space-between',marginBottom:4},
  matchLabel:{fontSize:9,fontWeight:'800',color:COLORS.slate500,letterSpacing:0.8},
  matchPct:{fontSize:10,fontWeight:'700',color:COLORS.slate500},
  matchBar:{height:5,backgroundColor:COLORS.slate200,borderRadius:999,overflow:'hidden'},
  matchFill:{height:'100%',backgroundColor:COLORS.primary,borderRadius:999},
  footer:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderTopWidth:1,borderTopColor:COLORS.slate50,paddingTop:12},
  goalBadge:{paddingHorizontal:10,paddingVertical:4,borderRadius:999},
  goalText:{fontSize:9,fontWeight:'900',letterSpacing:0.5},
  price:{fontSize:14,fontWeight:'900',color:COLORS.slate900},
});
