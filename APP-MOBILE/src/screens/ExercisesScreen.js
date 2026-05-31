import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, Animated, Dimensions } from 'react-native';
import Svg, { Ellipse, Path, Rect, G, Defs, LinearGradient, Stop, RadialGradient } from 'react-native-svg';
import { EXERCISES, MUSCLES } from '../data/exercises';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

const { width: SW } = Dimensions.get('window');

function BodyFront({ selected, onSelect }) {
  const f = (m) => selected === m ? '#22c55e' : undefined;
  const o = (m) => selected === 'all' || selected === m ? 1 : 0.35;
  return (
    <Svg viewBox="0 0 200 400" width={SW * 0.42} height={SW * 0.84}>
      <Defs>
        <LinearGradient id="skinG" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#dba270" /><Stop offset="1" stopColor="#c4885a" />
        </LinearGradient>
        <RadialGradient id="chestG" cx="0.5" cy="0.3" r="0.7">
          <Stop offset="0" stopColor="#d4956a" /><Stop offset="1" stopColor="#b87848" />
        </RadialGradient>
      </Defs>
      {/* Head */}
      <Ellipse cx="100" cy="30" rx="22" ry="26" fill="url(#skinG)" stroke="#a06838" strokeWidth="0.8"/>
      <Ellipse cx="100" cy="12" rx="22" ry="15" fill="#3d2815"/>
      <Ellipse cx="93" cy="30" rx="2.5" ry="3" fill="#2a1a0a" opacity="0.6"/>
      <Ellipse cx="107" cy="30" rx="2.5" ry="3" fill="#2a1a0a" opacity="0.6"/>
      <Path d="M94,40 Q100,44 106,40" fill="none" stroke="#a06040" strokeWidth="1"/>
      {/* Neck */}
      <Rect x="90" y="54" width="20" height="14" rx="4" fill="#c8885a" />
      {/* Shoulders */}
      <Ellipse onPress={()=>onSelect('Shoulders')} opacity={o('Shoulders')} fill={f('Shoulders')||'#c88050'} cx="68" cy="76" rx="20" ry="16" stroke="#a05828" strokeWidth="0.8"/>
      <Ellipse onPress={()=>onSelect('Shoulders')} opacity={o('Shoulders')} fill={f('Shoulders')||'#c88050'} cx="132" cy="76" rx="20" ry="16" stroke="#a05828" strokeWidth="0.8"/>
      {/* Chest */}
      <Path onPress={()=>onSelect('Chest')} opacity={o('Chest')} fill={f('Chest')||'url(#chestG)'} d="M88,70 Q78,76 76,92 Q80,104 94,106 L100,104 L100,70Z" stroke="#a05830" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Chest')} opacity={o('Chest')} fill={f('Chest')||'url(#chestG)'} d="M112,70 Q122,76 124,92 Q120,104 106,106 L100,104 L100,70Z" stroke="#a05830" strokeWidth="0.8"/>
      {/* Abs */}
      {[106,118,130].map((y,i)=>(
        <G key={i}>
          <Rect onPress={()=>onSelect('Abs')} opacity={o('Abs')} fill={f('Abs')||['#c87848','#bf7040','#b86838'][i]} x="88" y={y} width="10" height="9" rx="3" stroke="#906030" strokeWidth="0.6"/>
          <Rect onPress={()=>onSelect('Abs')} opacity={o('Abs')} fill={f('Abs')||['#c87848','#bf7040','#b86838'][i]} x="102" y={y} width="10" height="9" rx="3" stroke="#906030" strokeWidth="0.6"/>
        </G>
      ))}
      {/* Arms */}
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#bf7040'} d="M52,88 Q44,98 42,114 L52,118 Q56,106 60,94Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#bf7040'} d="M148,88 Q156,98 158,114 L148,118 Q144,106 140,94Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#b06830'} d="M42,118 Q36,130 36,148 L46,148 Q48,132 52,120Z" stroke="#905028" strokeWidth="0.6"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#b06830'} d="M158,118 Q164,130 164,148 L154,148 Q152,132 148,120Z" stroke="#905028" strokeWidth="0.6"/>
      <Ellipse cx="41" cy="156" rx="7" ry="10" fill="#c88050"/>
      <Ellipse cx="159" cy="156" rx="7" ry="10" fill="#c88050"/>
      {/* Back/Lats */}
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#b86838'} d="M76,82 Q66,92 66,118 L76,122 Q80,108 82,92Z" stroke="#905020" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#b86838'} d="M124,82 Q134,92 134,118 L124,122 Q120,108 118,92Z" stroke="#905020" strokeWidth="0.8"/>
      {/* Hip */}
      <Path d="M82,155 Q78,163 78,174 L122,174 Q122,163 118,155Z" fill="#b86030"/>
      {/* Glutes */}
      <Path onPress={()=>onSelect('Glutes')} opacity={o('Glutes')} fill={f('Glutes')||'#b86838'} d="M82,155 Q72,162 70,174 Q74,182 88,182 Q100,170 112,182 Q126,182 130,174 Q128,162 118,155Z" stroke="#905020" strokeWidth="0.8"/>
      {/* Legs */}
      <Path onPress={()=>onSelect('Legs')} opacity={o('Legs')} fill={f('Legs')||'#bf7040'} d="M78,174 Q66,188 64,214 Q64,232 74,244 L86,242 Q82,222 82,202 Q82,186 84,176Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Legs')} opacity={o('Legs')} fill={f('Legs')||'#bf7040'} d="M122,174 Q134,188 136,214 Q136,232 126,244 L114,242 Q118,222 118,202 Q118,186 116,176Z" stroke="#905028" strokeWidth="0.8"/>
      {/* Knees */}
      <Ellipse cx="80" cy="248" rx="10" ry="8" fill="#c09060"/>
      <Ellipse cx="120" cy="248" rx="10" ry="8" fill="#c09060"/>
      {/* Calves */}
      <Path onPress={()=>onSelect('Calves')} opacity={o('Calves')} fill={f('Calves')||'#bf7040'} d="M68,256 Q60,272 62,292 Q64,306 74,314 L84,312 Q78,298 78,282 Q78,266 76,256Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Calves')} opacity={o('Calves')} fill={f('Calves')||'#bf7040'} d="M132,256 Q140,272 138,292 Q136,306 126,314 L116,312 Q122,298 122,282 Q122,266 124,256Z" stroke="#905028" strokeWidth="0.8"/>
      {/* Feet */}
      <Path d="M62,314 Q56,326 60,334 L84,334 Q86,326 84,314Z" fill="#c08050"/>
      <Path d="M138,314 Q144,326 140,334 L116,334 Q114,326 116,314Z" fill="#c08050"/>
    </Svg>
  );
}

function BodyBack({ selected, onSelect }) {
  const f = (m) => selected === m ? '#22c55e' : undefined;
  const o = (m) => selected === 'all' || selected === m ? 1 : 0.35;
  return (
    <Svg viewBox="0 0 200 400" width={SW * 0.42} height={SW * 0.84}>
      <Defs>
        <LinearGradient id="skinB" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#d4956a" /><Stop offset="1" stopColor="#b87848" />
        </LinearGradient>
      </Defs>
      {/* Head back */}
      <Ellipse cx="100" cy="30" rx="22" ry="26" fill="url(#skinB)" stroke="#a06838" strokeWidth="0.8"/>
      <Ellipse cx="100" cy="16" rx="22" ry="18" fill="#3d2815"/>
      <Rect x="90" y="54" width="20" height="14" rx="4" fill="#c8885a"/>
      {/* Traps */}
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#c07848'} d="M80,62 Q90,58 110,58 Q120,62 130,72 L70,72Z" stroke="#905020" strokeWidth="0.6"/>
      {/* Shoulders back */}
      <Ellipse onPress={()=>onSelect('Shoulders')} opacity={o('Shoulders')} fill={f('Shoulders')||'#c07848'} cx="68" cy="76" rx="20" ry="16" stroke="#a05828" strokeWidth="0.8"/>
      <Ellipse onPress={()=>onSelect('Shoulders')} opacity={o('Shoulders')} fill={f('Shoulders')||'#c07848'} cx="132" cy="76" rx="20" ry="16" stroke="#a05828" strokeWidth="0.8"/>
      {/* Upper back */}
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#bf7040'} d="M82,72 Q76,78 76,100 Q80,110 88,114 L100,112 L100,72Z" stroke="#905020" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#bf7040'} d="M118,72 Q124,78 124,100 Q120,110 112,114 L100,112 L100,72Z" stroke="#905020" strokeWidth="0.8"/>
      {/* Lats */}
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#b86838'} d="M76,100 Q66,106 64,126 L76,132 Q80,118 82,106Z" stroke="#905020" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#b86838'} d="M124,100 Q134,106 136,126 L124,132 Q120,118 118,106Z" stroke="#905020" strokeWidth="0.8"/>
      {/* Lower back */}
      <Rect onPress={()=>onSelect('Back')} opacity={o('Back')} fill={f('Back')||'#b06030'} x="84" y="114" width="32" height="40" rx="6" stroke="#905020" strokeWidth="0.5"/>
      {/* Triceps */}
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#bf7040'} d="M52,88 Q44,98 42,114 L52,118 Q56,106 60,94Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#bf7040'} d="M148,88 Q156,98 158,114 L148,118 Q144,106 140,94Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#b06830'} d="M42,118 Q36,130 36,148 L46,148 Q48,132 52,120Z" stroke="#905028" strokeWidth="0.6"/>
      <Path onPress={()=>onSelect('Arms')} opacity={o('Arms')} fill={f('Arms')||'#b06830'} d="M158,118 Q164,130 164,148 L154,148 Q152,132 148,120Z" stroke="#905028" strokeWidth="0.6"/>
      <Ellipse cx="41" cy="156" rx="7" ry="10" fill="#c88050"/>
      <Ellipse cx="159" cy="156" rx="7" ry="10" fill="#c88050"/>
      {/* Glutes */}
      <Path onPress={()=>onSelect('Glutes')} opacity={o('Glutes')} fill={f('Glutes')||'#c07040'} d="M82,155 Q72,162 70,178 Q78,186 92,184 L100,178Z" stroke="#905020" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Glutes')} opacity={o('Glutes')} fill={f('Glutes')||'#c07040'} d="M118,155 Q128,162 130,178 Q122,186 108,184 L100,178Z" stroke="#905020" strokeWidth="0.8"/>
      {/* Hamstrings */}
      <Path onPress={()=>onSelect('Legs')} opacity={o('Legs')} fill={f('Legs')||'#b86838'} d="M78,178 Q68,192 66,218 Q66,236 76,248 L88,246 Q84,226 84,206 Q84,190 86,180Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Legs')} opacity={o('Legs')} fill={f('Legs')||'#b86838'} d="M122,178 Q132,192 134,218 Q134,236 124,248 L112,246 Q116,226 116,206 Q116,190 114,180Z" stroke="#905028" strokeWidth="0.8"/>
      <Ellipse cx="80" cy="252" rx="10" ry="8" fill="#c09060"/>
      <Ellipse cx="120" cy="252" rx="10" ry="8" fill="#c09060"/>
      {/* Calves back */}
      <Path onPress={()=>onSelect('Calves')} opacity={o('Calves')} fill={f('Calves')||'#c07848'} d="M68,260 Q60,276 62,296 Q64,310 74,318 L84,316 Q78,302 78,286 Q78,270 76,260Z" stroke="#905028" strokeWidth="0.8"/>
      <Path onPress={()=>onSelect('Calves')} opacity={o('Calves')} fill={f('Calves')||'#c07848'} d="M132,260 Q140,276 138,296 Q136,310 126,318 L116,316 Q122,302 122,286 Q122,270 124,260Z" stroke="#905028" strokeWidth="0.8"/>
      <Path d="M62,318 Q56,330 60,338 L84,338 Q86,330 84,318Z" fill="#c08050"/>
      <Path d="M138,318 Q144,330 140,338 L116,338 Q114,330 116,318Z" fill="#c08050"/>
    </Svg>
  );
}

export default function ExercisesScreen() {
  const [selected, setSelected] = useState('all');
  const [popup, setPopup] = useState(null);
  const [view, setView] = useState('front');
  const flipAnim = useRef(new Animated.Value(0)).current;

  const exercises = selected === 'all' ? Object.values(EXERCISES).flat() : EXERCISES[selected] || [];

  function toggleView() {
    const toVal = view === 'front' ? 1 : 0;
    Animated.spring(flipAnim, { toValue: toVal, useNativeDriver: true, friction: 8 }).start();
    setView(view === 'front' ? 'back' : 'front');
  }

  const frontRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  const dc = (d) => d === 'beginner' ? { bg: COLORS.green100, c: COLORS.green700 } : d === 'intermediate' ? { bg: COLORS.blue50, c: COLORS.blue700 } : { bg: COLORS.red50, c: COLORS.rose700 };

  return (
    <View style={s.container}>
      {/* Body Panel */}
      <View style={s.bodyPanel}>
        <Text style={s.bodyLabel}>SÉLECTIONNER UN MUSCLE</Text>
        <View style={s.bodyWrap}>
          <Animated.View style={[s.bodyFace, { transform: [{ rotateY: frontRotate }], backfaceVisibility: 'hidden' }]}>
            <BodyFront selected={selected} onSelect={setSelected} />
          </Animated.View>
          <Animated.View style={[s.bodyFace, s.bodyBack, { transform: [{ rotateY: backRotate }], backfaceVisibility: 'hidden' }]}>
            <BodyBack selected={selected} onSelect={setSelected} />
          </Animated.View>
        </View>
        <TouchableOpacity style={s.rotateBtn} onPress={toggleView}>
          <Text style={s.rotateBtnText}>🔄 {view === 'front' ? 'Vue Arrière' : 'Vue Avant'}</Text>
        </TouchableOpacity>
        {selected !== 'all' && (
          <View style={s.selectedBadge}>
            <Text style={s.selectedText}>{selected} sélectionné</Text>
          </View>
        )}
      </View>

      {/* Exercise List */}
      <View style={s.listPanel}>
        <View style={s.listHeader}>
          <Text style={s.listTitle}>💪 {selected === 'all' ? 'Tous les exercices' : `${selected}`}</Text>
          <Text style={s.listCount}>{exercises.length} exercices</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chips}>
          {['all', ...MUSCLES].map((m) => (
            <TouchableOpacity key={m} style={[s.chip, selected === m && s.chipActive]} onPress={() => setSelected(m)}>
              <Text style={[s.chipText, selected === m && s.chipTextActive]}>{m === 'all' ? 'Tous' : m}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView style={s.exList} showsVerticalScrollIndicator={false}>
          {exercises.map((ex, i) => {
            const d = dc(ex.d);
            return (
              <TouchableOpacity key={i} style={s.exCard} onPress={() => setPopup(ex)}>
                <View style={s.exIcon}><Text style={{ fontSize: 22 }}>{ex.em}</Text></View>
                <View style={s.exInfo}>
                  <Text style={s.exName}>{ex.n}</Text>
                  <Text style={s.exEq}>{ex.eq}</Text>
                </View>
                <View style={[s.diffBadge, { backgroundColor: d.bg }]}>
                  <Text style={[s.diffText, { color: d.c }]}>{ex.d}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
          <View style={{ height: 20 }} />
        </ScrollView>
      </View>

      {/* Detail Modal */}
      <Modal visible={!!popup} transparent animationType="fade" onRequestClose={() => setPopup(null)}>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <View style={s.modalHeader}>
              <View>
                <Text style={s.modalTitle}>{popup?.n}</Text>
                <Text style={s.modalEq}>{popup?.eq}</Text>
              </View>
              <TouchableOpacity style={s.modalClose} onPress={() => setPopup(null)}>
                <Text style={s.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={s.modalIconBox}><Text style={{ fontSize: 48 }}>{popup?.em}</Text></View>
            <View style={s.modalStats}>
              {[{ v: popup?.s, l: 'Sets' }, { v: popup?.r, l: 'Reps' }, { v: popup?.t, l: 'Repos' }].map((x) => (
                <View key={x.l} style={s.modalStat}>
                  <Text style={s.modalStatV}>{x.v}</Text>
                  <Text style={s.modalStatL}>{x.l}</Text>
                </View>
              ))}
            </View>
            <Text style={s.modalDesc}>{popup?.desc}</Text>
            <ScrollView style={{ maxHeight: 200 }}>
              <Text style={s.stepsLabel}>COMMENT FAIRE</Text>
              {popup?.steps?.map((step, i) => (
                <View key={i} style={s.stepRow}>
                  <View style={s.stepNum}><Text style={s.stepNumText}>{i + 1}</Text></View>
                  <Text style={s.stepText}>{step}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: COLORS.green50 },
  bodyPanel: { width: SW * 0.42, backgroundColor: COLORS.green50, borderRightWidth: 1, borderRightColor: COLORS.green200, alignItems: 'center', paddingTop: 8, paddingHorizontal: 4 },
  bodyLabel: { fontSize: 9, fontWeight: '700', color: COLORS.green700, letterSpacing: 1.5, marginBottom: 4 },
  bodyWrap: { width: SW * 0.42, height: SW * 0.84, position: 'relative' },
  bodyFace: { position: 'absolute', width: '100%', height: '100%', alignItems: 'center' },
  bodyBack: { position: 'absolute' },
  rotateBtn: { backgroundColor: COLORS.green500, borderRadius: RADIUS.lg, paddingHorizontal: 14, paddingVertical: 8, marginTop: 6, ...SHADOWS.emerald },
  rotateBtnText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  selectedBadge: { backgroundColor: COLORS.green100, borderWidth: 1, borderColor: COLORS.green300, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, marginTop: 6 },
  selectedText: { fontSize: 11, fontWeight: '600', color: COLORS.green700 },
  listPanel: { flex: 1 },
  listHeader: { paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.green200, backgroundColor: COLORS.green50 },
  listTitle: { fontSize: 15, fontWeight: '700', color: COLORS.green900 },
  listCount: { fontSize: 11, color: COLORS.green500, marginTop: 2 },
  chips: { paddingHorizontal: 8, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.green100, maxHeight: 44 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1, borderColor: COLORS.green200, backgroundColor: COLORS.white, marginRight: 6 },
  chipActive: { backgroundColor: COLORS.green500, borderColor: COLORS.green500 },
  chipText: { fontSize: 11, fontWeight: '500', color: COLORS.green600 },
  chipTextActive: { color: COLORS.white },
  exList: { flex: 1, paddingHorizontal: 8, paddingTop: 6 },
  exCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: 10, marginBottom: 6, borderWidth: 1, borderColor: COLORS.green200, gap: 8 },
  exIcon: { width: 40, height: 40, backgroundColor: COLORS.green50, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.green200, alignItems: 'center', justifyContent: 'center' },
  exInfo: { flex: 1 },
  exName: { fontSize: 13, fontWeight: '600', color: COLORS.green900 },
  exEq: { fontSize: 11, color: COLORS.green500 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  diffText: { fontSize: 9, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.xl, padding: 20, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.green900 },
  modalEq: { fontSize: 13, color: COLORS.green500, marginTop: 2 },
  modalClose: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.slate100, alignItems: 'center', justifyContent: 'center' },
  modalCloseText: { fontSize: 14, color: COLORS.slate500 },
  modalIconBox: { width: '100%', height: 100, backgroundColor: COLORS.green50, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.green200, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  modalStats: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  modalStat: { flex: 1, backgroundColor: COLORS.green50, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.green200, padding: 10, alignItems: 'center' },
  modalStatV: { fontSize: 16, fontWeight: '800', color: COLORS.green900 },
  modalStatL: { fontSize: 11, color: COLORS.green500, marginTop: 2 },
  modalDesc: { fontSize: 13, color: COLORS.green700, lineHeight: 20, marginBottom: 12, backgroundColor: COLORS.green50, padding: 12, borderRadius: RADIUS.lg },
  stepsLabel: { fontSize: 10, fontWeight: '800', color: COLORS.green800, letterSpacing: 1.2, marginBottom: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  stepNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.green500, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  stepText: { flex: 1, fontSize: 13, color: COLORS.green700, lineHeight: 18 },
});
