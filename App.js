import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Share,
  Clipboard,
} from "react-native";

/**
 * Fonction de chiffrement / déchiffrement César
 * Décale chaque lettre d'un message selon une clé (shift) logique
 */
function caesarCipher(text, shift, decrypt = false) {
  if (decrypt) shift = (26 - (shift % 26)) % 26;
  return text
    .split("")
    .map((char) => {
      // Analyse et décalage des lettres majuscules
      if (char >= "A" && char <= "Z") {
        return String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
      }
      // Analyse et décalage des lettres minuscules
      else if (char >= "a" && char <= "z") {
        return String.fromCharCode(((char.charCodeAt(0) - 97 + shift) % 26) + 97);
      }
      // Caractères spéciaux et espaces restent intacts
      return char;
    })
    .join("");
}

// Couleurs pour le thème Clair (Light Mode)
const LIGHT = {
  bg: "#f5f5f5",
  card: "#fff",
  text: "#1a1a2e",
  subText: "#555",
  muted: "#888",
  border: "#dde",
  modeTagBg: "#e8e8f5",
  modeTagText: "#555",
  inputText: "#1a1a2e",
  resultBg: "#f0f4ff",
  statusBar: "dark-content",
};

// Couleurs pour le thème Sombre (Dark Mode)
const DARK = {
  bg: "#0a0a1a",
  card: "#1a1a2e",
  text: "#fff",
  subText: "#aaa",
  muted: "#666",
  border: "#2a2a4a",
  modeTagBg: "#1a1a2e",
  modeTagText: "#aaa",
  inputText: "#fff",
  resultBg: "#0f1020",
  statusBar: "light-content",
};

export default function App() {
  // Déclaration des états locaux de l'application
  const [activeTab, setActiveTab] = useState("Home"); // Navigation ("Home" ou "History")
  const [message, setMessage] = useState("");
  const [shift, setShift] = useState("3");
  const [result, setResult] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState([]); // Historique des actions

  // Sélection du jeu de couleurs selon le thème actuel
  const C = isDark ? DARK : LIGHT;

  // Traitement global pour le chiffrement et le déchiffrement
  const processMessage = (encrypt) => {
    if (!message.trim()) {
      Alert.alert("Erè", "Tanpri ekri yon mesaj dabò.");
      return;
    }
    const shiftVal = parseInt(shift) || 3;
    const res = caesarCipher(message, shiftVal, !encrypt);
    setResult(res);

    // Enregistrement dans l'historique
    const newHistoryItem = {
      id: Date.now().toString(),
      type: encrypt ? "Chiffrement (🔑)" : "Déchiffrement (🔒)",
      original: message,
      result: res,
      shift: shiftVal,
      date: new Date().toLocaleTimeString()
    };
    setHistory(prev => [newHistoryItem, ...prev]);
  };

  const handleEncrypt = () => processMessage(true);
  const handleDecrypt = () => processMessage(false);

  // Ré-injecter le résultat dans la zone de saisie pour réutilisation
  const handleSwap = () => {
    if (!result) return;
    setMessage(result);
    setResult("");
    setActiveTab("Home"); // Retour automatique sur l'accueil au cas où
  };

  // Copier le résultat dans le presse-papiers
  const handleCopy = () => {
    if (!result) return;
    Clipboard.setString(result);
    Alert.alert("Kopye!", "Rezilta a kopye nan clipboard.");
  };

  // Pataje le message chiffré à l'aide de l'API Share native
  const handleShare = async () => {
    if (!result) {
      Alert.alert("Erè", "Pa gen rezilta pou pataje.");
      return;
    }
    try {
      await Share.share({ message: result });
    } catch (e) {
      Alert.alert("Erè", "Impossible de partager le message.");
    }
  };

  // Vider l'historique
  const clearHistory = () => {
    Alert.alert(
      "Efase Istorik",
      "Èske ou sèten ou vle efase tout istorik ou an?",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Efase", style: "destructive", onPress: () => setHistory([]) }
      ]
    );
  };

  const charCount = message.length;

  return (
    <View style={[styles.root, { backgroundColor: C.bg }]}>
      <StatusBar barStyle={C.statusBar} backgroundColor={C.bg} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {activeTab === "Home" ? (
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
          >
            {/* Toggle Mode Sombre */}
            <View style={styles.topBar}>
              <TouchableOpacity
                style={[styles.modeTag, { backgroundColor: C.modeTagBg }]}
                onPress={() => setIsDark((d) => !d)}
              >
                <Text style={[styles.modeTagText, { color: C.modeTagText }]}>
                  {isDark ? "☀️ Mode" : "🌙 Mode"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Section Entête de l'application */}
            <View style={styles.header}>
              <Text style={styles.lockEmoji}>🔐</Text>
              <Text style={[styles.headerTitle, { color: C.text }]}>SECURE MESSAGE</Text>
              <Text style={styles.headerSub}>Protokòl Kriptografi Seza</Text>
            </View>

            {/* Zone de saisie du message */}
            <Text style={[styles.label, { color: C.muted }]}>MESAJ OU A</Text>
            <View style={styles.inputRow}>
              <Text style={[styles.charCount, { color: C.muted }]}>{charCount} karaktè(s)</Text>
            </View>
            <View style={[styles.inputBox, { backgroundColor: C.card, borderColor: C.border }]}>
              <TextInput
                style={[styles.input, { color: C.inputText }]}
                multiline
                numberOfLines={4}
                placeholder=""
                placeholderTextColor={C.muted}
                value={message}
                onChangeText={setMessage}
              />
            </View>

            {/* Configuration de la clé de décalage */}
            <View style={[styles.shiftBox, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={[styles.shiftLabel, { color: C.subText }]}>Décalage (Clé)</Text>
              <TextInput
                style={[styles.shiftInput, { color: "#5b8dee", borderColor: C.border }]}
                keyboardType="number-pad"
                value={shift}
                onChangeText={(t) => setShift(t.replace(/[^0-9]/g, ""))}
                maxLength={2}
              />
            </View>

            {/* Boutons de traitement (Chiffrement et Déchiffrement) */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: C.card, borderColor: C.border }]}
                onPress={handleEncrypt}
              >
                <Text style={styles.actionBtnText}>🔑</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: C.card, borderColor: C.border }]}
                onPress={handleDecrypt}
              >
                <Text style={styles.actionBtnText}>🔒</Text>
              </TouchableOpacity>
            </View>

            {/* Bouton de ré-injection rapide */}
            <TouchableOpacity style={styles.swapBtn} onPress={handleSwap}>
              <Text style={styles.swapBtnText}>⇄ Re-sezi /</Text>
            </TouchableOpacity>

            {/* Zone du résultat final */}
            <Text style={[styles.resultLabel, { color: C.muted }]}>REZILTÁ A</Text>
            <View style={[styles.resultBox, { backgroundColor: C.resultBg }]}>
              {result ? (
                <>
                  <Text style={styles.resultText}>{result}</Text>
                  <TouchableOpacity
                    style={[styles.copyBtn, { backgroundColor: C.card, borderColor: C.border }]}
                    onPress={handleCopy}
                  >
                    <Text style={[styles.copyBtnText, { color: C.subText }]}>📋 Copier le</Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>

            {/* Action de partage du résultat */}
            <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
              <Text style={styles.shareBtnText}>🚀 PARTAGER LE MESSAGE</Text>
            </TouchableOpacity>
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={styles.scroll}>
            <View style={styles.historyHeader}>
              <Text style={[styles.headerTitle, { color: C.text, flex: 1 }]}>🕒 Istorik</Text>
              {history.length > 0 && (
                <TouchableOpacity onPress={clearHistory} style={styles.clearBadge}>
                  <Text style={styles.clearBadgeText}>Vider</Text>
                </TouchableOpacity>
              )}
            </View>

            {history.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={{ fontSize: 40, marginBottom: 12 }}>🤷🏽‍♂️</Text>
                <Text style={{ color: C.muted, textAlign: 'center', fontSize: 16 }}>
                  Pa gen istorik ankò. Al chifre yon mesaj!
                </Text>
              </View>
            ) : (
              history.map((item) => (
                <View key={item.id} style={[styles.historyCard, { backgroundColor: C.card, borderColor: C.border }]}>
                  <View style={styles.historyCardHeader}>
                    <Text style={[styles.historyAction, { color: C.text }]}>{item.type}</Text>
                    <Text style={[styles.historyTime, { color: C.muted }]}>{item.date}</Text>
                  </View>

                  <Text style={[styles.historySub, { color: C.muted }]}>Clé: {item.shift}</Text>

                  <Text style={[styles.historyLabel, { color: C.subText }]}>Avant:</Text>
                  <Text style={[styles.historyContent, { color: C.muted }]}>{item.original}</Text>

                  <Text style={[styles.historyLabel, { color: C.subText }]}>Après:</Text>
                  <Text style={[styles.historyContent, { color: C.text, fontWeight: '700' }]}>{item.result}</Text>
                </View>
              ))
            )}
          </ScrollView>
        )}
      </KeyboardAvoidingView>

      {/* Barre de navigation bas */}
      <View style={[styles.bottomNav, { backgroundColor: C.card, borderColor: C.border }]}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("Home")}>
          <Text style={[styles.navIcon, activeTab === "Home" && { color: "#5b8dee" }]}>🏠</Text>
          <Text style={[styles.navLabel, activeTab === "Home" ? { color: "#5b8dee", fontWeight: "700" } : { color: C.muted }]}>
            Akèy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("History")}>
          <Text style={[styles.navIcon, activeTab === "History" && { color: "#5b8dee" }]}>🕒</Text>
          <Text style={[styles.navLabel, activeTab === "History" ? { color: "#5b8dee", fontWeight: "700" } : { color: C.muted }]}>
            Istorik
          </Text>
          {history.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{history.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

// styles de mise en page réactifs et épurés
const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 35, paddingBottom: 40 },

  topBar: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 8,
  },
  modeTag: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  modeTagText: { fontSize: 13 },

  header: { alignItems: "center", marginBottom: 24 },
  lockEmoji: { fontSize: 48, marginBottom: 6 },
  headerTitle: {
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 2,
  },
  headerSub: { fontSize: 14, color: "#5b8dee", marginTop: 4, fontStyle: "italic" },

  label: { fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: 2 },
  inputRow: { flexDirection: "row", justifyContent: "flex-end", marginBottom: 4 },
  charCount: { fontSize: 12 },

  inputBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    minHeight: 110,
  },
  input: { fontSize: 15, textAlignVertical: "top", lineHeight: 22 },

  shiftBox: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  shiftLabel: { fontSize: 15, fontWeight: "500" },
  shiftInput: {
    fontSize: 18,
    fontWeight: "800",
    width: 50,
    textAlign: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 4,
  },

  actionRow: { flexDirection: "row", gap: 12, marginBottom: 12 },
  actionBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  actionBtnText: { fontSize: 26 },

  swapBtn: {
    borderWidth: 1.5,
    borderColor: "#e07060",
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 18,
  },
  swapBtnText: { color: "#e07060", fontSize: 15, fontWeight: "700" },

  resultLabel: { fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: 8 },
  resultBox: {
    borderWidth: 1.5,
    borderColor: "#5b8dee",
    borderStyle: "dashed",
    borderRadius: 14,
    minHeight: 90,
    padding: 14,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  resultText: {
    color: "#5b8dee",
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  copyBtn: {
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderWidth: 1,
  },
  copyBtnText: { fontSize: 13, fontWeight: "600" },

  shareBtn: {
    backgroundColor: "#3bbfcf",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#3bbfcf",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  shareBtnText: { color: "#fff", fontSize: 15, fontWeight: "800", letterSpacing: 1 },

  // --- Historique ---
  historyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  clearBadge: {
    backgroundColor: "#ffe0e0",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  clearBadgeText: {
    color: "#e03030",
    fontWeight: "600",
    fontSize: 12,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  historyCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  historyCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  historyAction: {
    fontSize: 15,
    fontWeight: "800",
  },
  historyTime: {
    fontSize: 12,
  },
  historySub: {
    fontSize: 13,
    marginBottom: 8,
  },
  historyLabel: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 6,
    textTransform: "uppercase",
  },
  historyContent: {
    fontSize: 15,
    marginTop: 2,
  },

  // --- Navigation Bas ---
  bottomNav: {
    flexDirection: "row",
    borderTopWidth: 1,
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
    paddingTop: 10,
    justifyContent: "space-around",
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    position: "relative",
  },
  navIcon: {
    fontSize: 22,
    color: "#888",
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: "30%",
    backgroundColor: "#e07060",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    paddingHorizontal: 4,
  }
});
