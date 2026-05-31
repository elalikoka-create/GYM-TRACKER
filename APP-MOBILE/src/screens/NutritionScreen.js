import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import ProgressBar from '../components/ProgressBar';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

const DEFAULT_MEALS = [
  { id: 1, name: 'Whey Protein shake', category: 'breakfast', cal: 140, protein: 30, carbs: 3, fat: 2 },
  { id: 2, name: "Flocons d'avoine + Banane", category: 'breakfast', cal: 320, protein: 12, carbs: 55, fat: 5 },
  { id: 3, name: 'Blanc de poulet + Riz', category: 'lunch', cal: 540, protein: 48, carbs: 65, fat: 8 },
];

const CATS = [
  { key: 'breakfast', label: '🍳 Petit-déjeuner' },
  { key: 'lunch', label: '🥩 Déjeuner' },
  { key: 'dinner', label: '🥗 Dîner' },
  { key: 'snacks', label: '🍏 En-cas' },
];

export default function NutritionScreen() {
  const [form, setForm] = useState({ weight: 75, height: 175, age: 25, gender: 'male', activity: 1.55, goal: 'bulk' });
  const [meals, setMeals] = useState(DEFAULT_MEALS);
  const [modalOpen, setModalOpen] = useState(false);
  const [newMeal, setNewMeal] = useState({ name: '', category: 'breakfast', cal: '', protein: '', carbs: '', fat: '' });

  useEffect(() => { AsyncStorage.getItem('ironhub_meals_m').then(s => s && setMeals(JSON.parse(s))); }, []);
  useEffect(() => { AsyncStorage.setItem('ironhub_meals_m', JSON.stringify(meals)); }, [meals]);

  const f = form;
  const bmr = f.gender === 'male' ? 10*f.weight+6.25*f.height-5*f.age+5 : 10*f.weight+6.25*f.height-5*f.age-161;
  const tdee = Math.round(bmr * f.activity);
  const cal = f.goal === 'bulk' ? tdee + 300 : tdee - 400;
  const protein = Math.round(f.weight * 2.2);
  const fat = Math.round(cal * 0.25 / 9);
  const carbs = Math.round((cal - protein*4 - fat*9) / 4);

  const totalCal = meals.reduce((a, m) => a + Number(m.cal||0), 0);
  const totalProt = meals.reduce((a, m) => a + Number(m.protein||0), 0);
  const totalCarb = meals.reduce((a, m) => a + Number(m.carbs||0), 0);
  const totalFat = meals.reduce((a, m) => a + Number(m.fat||0), 0);

  function addMeal() {
    if (!newMeal.name) return;
    setMeals(p => [...p, { id: Date.now(), ...newMeal, cal: +newMeal.cal||0, protein: +newMeal.protein||0, carbs: +newMeal.carbs||0, fat: +newMeal.fat||0 }]);
    Toast.show({ type: 'success', text1: 'Repas ajouté!' });
    setModalOpen(false);
    setNewMeal({ name: '', category: 'breakfast', cal: '', protein: '', carbs: '', fat: '' });
  }

  function deleteMeal(id) {
    Alert.alert('Supprimer', 'Supprimer ce repas?', [
      { text: 'Annuler' },
      { text: 'OK', onPress: () => { setMeals(p => p.filter(m => m.id !== id)); Toast.show({ type: 'success', text1: 'Supprimé!' }); } },
    ]);
  }

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={s.header}>
        <View><Text style={s.headerSub}>NUTRITION</Text><Text style={s.headerTitle}>Suivi & Objectifs</Text></View>
        <TouchableOpacity style={s.addBtn} onPress={() => setModalOpen(true)}>
          <Text style={s.addBtnText}>➕ Ajouter</Text>
        </TouchableOpacity>
      </View>

      {/* Calculator */}
      <View style={s.card}>
        <Text style={s.cardTitle}>Calculateur BMR & TDEE</Text>
        <View style={s.row3}>
          {[['Poids (kg)','weight'],['Taille (cm)','height'],['Âge','age']].map(([l,k])=>(
            <View key={k} style={s.col3}>
              <Text style={s.label}>{l}</Text>
              <TextInput style={s.input} keyboardType="numeric" value={String(form[k])} onChangeText={v=>setForm(p=>({...p,[k]:+v||0}))} />
            </View>
          ))}
        </View>
        <Text style={s.label}>GENRE</Text>
        <View style={s.toggleRow}>
          {[['male','👨 Homme'],['female','👩 Femme']].map(([v,l])=>(
            <TouchableOpacity key={v} style={[s.toggle, form.gender===v&&s.toggleActive]} onPress={()=>setForm(p=>({...p,gender:v}))}>
              <Text style={[s.toggleText, form.gender===v&&s.toggleTextActive]}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.label}>OBJECTIF</Text>
        <View style={s.toggleRow}>
          {[['bulk','💪 Masse'],['cut','🔥 Sèche']].map(([v,l])=>(
            <TouchableOpacity key={v} style={[s.toggle, form.goal===v&&s.toggleActive]} onPress={()=>setForm(p=>({...p,goal:v}))}>
              <Text style={[s.toggleText, form.goal===v&&s.toggleTextActive]}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Results */}
      <View style={s.card}>
        <Text style={s.cardTitle}>Vos Cibles Journalières</Text>
        <View style={s.row3}>
          {[['BMI',(f.weight/((f.height/100)**2)).toFixed(1)],['BMR',`${Math.round(bmr)}`],['TDEE',`${tdee}`]].map(([l,v])=>(
            <View key={l} style={s.resultBox}><Text style={s.resultV}>{v}</Text><Text style={s.resultL}>{l}</Text></View>
          ))}
        </View>
        <View style={s.calTarget}><Text style={s.calLabel}>CALORIES CIBLES</Text><Text style={s.calValue}>{cal} kcal / jour</Text></View>
        <ProgressBar label="Protéines" current={totalProt} target={protein} unit="g" color={COLORS.primary} />
        <ProgressBar label="Glucides" current={totalCarb} target={carbs} unit="g" color={COLORS.blue500} />
        <ProgressBar label="Lipides" current={totalFat} target={fat} unit="g" color={COLORS.amber400} />
      </View>

      {/* Food Log */}
      <View style={s.card}>
        <View style={s.logHeader}>
          <View><Text style={s.cardTitle}>Journal Alimentaire</Text></View>
          <View><Text style={s.logCal}>{totalCal} / {cal} kcal</Text><Text style={s.logRemain}>Restant: {Math.max(cal-totalCal,0)}</Text></View>
        </View>
        <View style={s.logBar}><View style={[s.logBarFill, { width: `${Math.min((totalCal/cal)*100,100)}%` }]} /></View>
        {CATS.map(cat => {
          const cm = meals.filter(m => m.category === cat.key);
          return (
            <View key={cat.key} style={s.catSection}>
              <View style={s.catHeader}><Text style={s.catLabel}>{cat.label}</Text><Text style={s.catCal}>{cm.reduce((a,m)=>a+m.cal,0)} kcal</Text></View>
              {cm.length === 0 ? <Text style={s.emptyText}>Aucun aliment.</Text> : cm.map(m => (
                <TouchableOpacity key={m.id} style={s.mealRow} onLongPress={() => deleteMeal(m.id)}>
                  <View><Text style={s.mealName}>{m.name}</Text><Text style={s.mealMacros}>P:{m.protein}g C:{m.carbs}g L:{m.fat}g</Text></View>
                  <Text style={s.mealCal}>{m.cal} kcal</Text>
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
      </View>

      <View style={{ height: 30 }} />

      {/* Add Modal */}
      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Ajouter un repas</Text>
            <Text style={s.label}>NOM</Text>
            <TextInput style={s.input} placeholder="ex: Poulet grillé" placeholderTextColor={COLORS.slate400} value={newMeal.name} onChangeText={v=>setNewMeal(p=>({...p,name:v}))} />
            <Text style={s.label}>CATÉGORIE</Text>
            <View style={s.toggleRow}>
              {CATS.map(c=>(
                <TouchableOpacity key={c.key} style={[s.catChip, newMeal.category===c.key&&s.catChipActive]} onPress={()=>setNewMeal(p=>({...p,category:c.key}))}>
                  <Text style={[s.catChipText, newMeal.category===c.key&&{color:COLORS.white}]}>{c.key.slice(0,4)}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={s.row2}>
              {[['Calories','cal'],['Protéines','protein']].map(([l,k])=>(
                <View key={k} style={s.col2}><Text style={s.label}>{l}</Text><TextInput style={s.input} keyboardType="numeric" value={newMeal[k]} onChangeText={v=>setNewMeal(p=>({...p,[k]:v}))} /></View>
              ))}
            </View>
            <View style={s.row2}>
              {[['Glucides','carbs'],['Lipides','fat']].map(([l,k])=>(
                <View key={k} style={s.col2}><Text style={s.label}>{l}</Text><TextInput style={s.input} keyboardType="numeric" value={newMeal[k]} onChangeText={v=>setNewMeal(p=>({...p,[k]:v}))} /></View>
              ))}
            </View>
            <View style={s.modalBtns}>
              <TouchableOpacity style={s.cancelBtn} onPress={()=>setModalOpen(false)}><Text style={s.cancelText}>Annuler</Text></TouchableOpacity>
              <TouchableOpacity style={s.saveBtn} onPress={addMeal}><Text style={s.saveBtnText}>Enregistrer</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:COLORS.slate50, paddingHorizontal:16 },
  header: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:COLORS.white, borderRadius:RADIUS.xl, borderWidth:1, borderColor:COLORS.slate100, paddingHorizontal:20, paddingVertical:14, marginTop:8, ...SHADOWS.sm },
  headerSub: { fontSize:9, fontWeight:'900', letterSpacing:1.5, color:COLORS.slate400 },
  headerTitle: { fontSize:20, fontWeight:'900', color:COLORS.slate900 },
  addBtn: { backgroundColor:COLORS.primary, borderRadius:RADIUS.lg, paddingHorizontal:14, paddingVertical:10, ...SHADOWS.emerald },
  addBtnText: { color:COLORS.white, fontWeight:'700', fontSize:12 },
  card: { backgroundColor:COLORS.white, borderRadius:RADIUS.xxl, padding:20, marginTop:12, borderWidth:1, borderColor:COLORS.slate100, ...SHADOWS.sm },
  cardTitle: { fontSize:14, fontWeight:'900', color:COLORS.slate900, marginBottom:12 },
  label: { fontSize:9, fontWeight:'800', color:COLORS.slate400, letterSpacing:1, marginBottom:4, marginTop:8 },
  input: { backgroundColor:COLORS.slate50, borderWidth:1, borderColor:COLORS.slate200, borderRadius:RADIUS.lg, paddingHorizontal:12, paddingVertical:10, fontSize:13, fontWeight:'600', color:COLORS.slate900 },
  row3: { flexDirection:'row', gap:8 },
  col3: { flex:1 },
  row2: { flexDirection:'row', gap:8 },
  col2: { flex:1 },
  toggleRow: { flexDirection:'row', gap:8, marginBottom:4 },
  toggle: { flex:1, paddingVertical:10, borderRadius:RADIUS.lg, borderWidth:1, borderColor:COLORS.slate200, backgroundColor:COLORS.white, alignItems:'center' },
  toggleActive: { backgroundColor:COLORS.emerald50, borderColor:COLORS.emerald200 },
  toggleText: { fontSize:12, fontWeight:'600', color:COLORS.slate500 },
  toggleTextActive: { color:COLORS.emerald700 },
  resultBox: { flex:1, backgroundColor:COLORS.slate50, borderRadius:RADIUS.xl, padding:10, alignItems:'center', borderWidth:1, borderColor:COLORS.slate100 },
  resultV: { fontSize:14, fontWeight:'900', color:COLORS.slate900 },
  resultL: { fontSize:9, fontWeight:'700', color:COLORS.slate400, marginTop:2 },
  calTarget: { backgroundColor:COLORS.emerald50, borderWidth:1, borderColor:COLORS.emerald100, borderRadius:RADIUS.xl, padding:14, alignItems:'center', marginVertical:12 },
  calLabel: { fontSize:9, fontWeight:'900', color:COLORS.emerald700, letterSpacing:1.5 },
  calValue: { fontSize:20, fontWeight:'900', color:COLORS.slate950, marginTop:4 },
  logHeader: { flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 },
  logCal: { fontSize:16, fontWeight:'900', color:COLORS.primary },
  logRemain: { fontSize:10, color:COLORS.slate400, textAlign:'right' },
  logBar: { height:8, backgroundColor:COLORS.slate100, borderRadius:999, overflow:'hidden', marginBottom:16 },
  logBarFill: { height:'100%', backgroundColor:COLORS.primary, borderRadius:999 },
  catSection: { marginBottom:16 },
  catHeader: { flexDirection:'row', justifyContent:'space-between', borderBottomWidth:1, borderBottomColor:COLORS.slate50, paddingBottom:6, marginBottom:6 },
  catLabel: { fontSize:11, fontWeight:'900', color:COLORS.slate400, letterSpacing:0.5 },
  catCal: { fontSize:12, fontWeight:'700', color:COLORS.slate500 },
  emptyText: { fontSize:11, color:COLORS.slate400, fontStyle:'italic', paddingLeft:8 },
  mealRow: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', backgroundColor:COLORS.slate50, borderRadius:RADIUS.lg, padding:12, marginBottom:6, borderWidth:1, borderColor:COLORS.slate100 },
  mealName: { fontSize:12, fontWeight:'700', color:COLORS.slate800 },
  mealMacros: { fontSize:10, color:COLORS.slate400, fontWeight:'600', marginTop:2 },
  mealCal: { fontSize:12, fontWeight:'700', color:COLORS.slate800 },
  modalOverlay: { flex:1, backgroundColor:'rgba(0,0,0,0.4)', justifyContent:'center', padding:20 },
  modalCard: { backgroundColor:COLORS.white, borderRadius:RADIUS.xxl, padding:20 },
  modalTitle: { fontSize:16, fontWeight:'900', color:COLORS.slate900, marginBottom:8 },
  catChip: { paddingHorizontal:10, paddingVertical:6, borderRadius:999, borderWidth:1, borderColor:COLORS.slate200, backgroundColor:COLORS.white },
  catChipActive: { backgroundColor:COLORS.primary, borderColor:COLORS.primary },
  catChipText: { fontSize:10, fontWeight:'700', color:COLORS.slate500 },
  modalBtns: { flexDirection:'row', gap:8, marginTop:16 },
  cancelBtn: { flex:1, paddingVertical:12, borderRadius:RADIUS.lg, backgroundColor:COLORS.slate50, borderWidth:1, borderColor:COLORS.slate200, alignItems:'center' },
  cancelText: { fontSize:12, fontWeight:'700', color:COLORS.slate600 },
  saveBtn: { flex:1, paddingVertical:12, borderRadius:RADIUS.lg, backgroundColor:COLORS.primary, alignItems:'center', ...SHADOWS.emerald },
  saveBtnText: { fontSize:12, fontWeight:'700', color:COLORS.white },
});
