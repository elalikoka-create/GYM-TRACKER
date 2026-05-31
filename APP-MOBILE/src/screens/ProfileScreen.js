import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import useAuthStore from '../store/authStore';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();

  function handleLogout() {
    Alert.alert('Déconnexion', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', style: 'destructive', onPress: logout },
    ]);
  }

  return (
    <View style={s.container}>
      <View style={s.card}>
        <View style={s.avatarWrap}>
          <View style={s.avatar}><Text style={s.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text></View>
        </View>
        <Text style={s.name}>{user?.name}</Text>
        <Text style={s.email}>{user?.email}</Text>
        <View style={[s.roleBadge, { backgroundColor: user?.role === 'admin' ? COLORS.amber50 : COLORS.emerald50 }]}>
          <Text style={[s.roleText, { color: user?.role === 'admin' ? COLORS.amber700 : COLORS.emerald700 }]}>
            {user?.role === 'admin' ? '👑 Administrateur' : '🏋️ Membre'}
          </Text>
        </View>
      </View>

      <View style={s.infoCard}>
        {[
          { icon: '📧', label: 'Email', value: user?.email },
          { icon: '👤', label: 'Rôle', value: user?.role },
          { icon: '📅', label: 'Membre depuis', value: user?.created_at?.slice(0, 10) },
        ].map(i => (
          <View key={i.label} style={s.infoRow}>
            <Text style={s.infoIcon}>{i.icon}</Text>
            <View style={s.infoContent}><Text style={s.infoLabel}>{i.label}</Text><Text style={s.infoValue}>{i.value || '—'}</Text></View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
        <Text style={s.logoutText}>🚪  Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:COLORS.slate50,paddingHorizontal:16,paddingTop:8},
  card:{backgroundColor:COLORS.white,borderRadius:RADIUS.xxl,padding:28,alignItems:'center',borderWidth:1,borderColor:COLORS.slate100,...SHADOWS.sm},
  avatarWrap:{marginBottom:16},
  avatar:{width:80,height:80,borderRadius:40,backgroundColor:COLORS.emerald100,alignItems:'center',justifyContent:'center',...SHADOWS.emerald},
  avatarText:{fontSize:32,fontWeight:'900',color:COLORS.emerald700},
  name:{fontSize:22,fontWeight:'900',color:COLORS.slate900},
  email:{fontSize:13,color:COLORS.slate400,marginTop:4},
  roleBadge:{paddingHorizontal:14,paddingVertical:6,borderRadius:999,marginTop:12},
  roleText:{fontSize:12,fontWeight:'700'},
  infoCard:{backgroundColor:COLORS.white,borderRadius:RADIUS.xxl,padding:20,marginTop:16,borderWidth:1,borderColor:COLORS.slate100,...SHADOWS.sm},
  infoRow:{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:12,borderBottomWidth:1,borderBottomColor:COLORS.slate50},
  infoIcon:{fontSize:20},
  infoContent:{flex:1},
  infoLabel:{fontSize:10,fontWeight:'800',color:COLORS.slate400,letterSpacing:1},
  infoValue:{fontSize:14,fontWeight:'600',color:COLORS.slate900,marginTop:2},
  logoutBtn:{backgroundColor:COLORS.white,borderRadius:RADIUS.xl,paddingVertical:16,alignItems:'center',marginTop:16,borderWidth:1,borderColor:COLORS.rose100},
  logoutText:{fontSize:14,fontWeight:'700',color:COLORS.rose500},
});
