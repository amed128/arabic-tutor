import { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';

// Add your Anthropic API key here
const CLAUDE_API_KEY = '';
const CLAUDE_MODEL = 'claude-sonnet-4-20250514';

const ALPHABET = [
  { letter: '\u0627', name: 'Alif', transliteration: 'a', example: '\u0623\u064eb (ab) - p\u00e8re' },
  { letter: '\u0628', name: 'Ba', transliteration: 'b', example: '\u0628\u064e\u064a\u0652\u062a (bayt) - maison' },
  { letter: '\u062a', name: 'Ta', transliteration: 't', example: '\u062a\u064f\u0641\u064e\u0651\u0627\u062d (tuff\u0101\u1e25) - pomme' },
  { letter: '\u062b', name: 'Tha', transliteration: 'th', example: '\u062b\u064e\u0644\u064e\u0627\u062b\u064e\u0629 (thal\u0101tha) - trois' },
  { letter: '\u062c', name: 'Jim', transliteration: 'j', example: '\u062c\u064e\u0645\u0650\u064a\u0644 (jam\u012bl) - beau' },
  { letter: '\u062d', name: 'Ha', transliteration: '\u1e25', example: '\u062d\u064e\u064a\u064e\u0627\u0629 (\u1e25ay\u0101t) - vie' },
  { letter: '\u062e', name: 'Kha', transliteration: 'kh', example: '\u062e\u064f\u0628\u0652\u0632 (khubz) - pain' },
  { letter: '\u062f', name: 'Dal', transliteration: 'd', example: '\u062f\u064e\u0631\u0652\u0633 (dars) - le\u00e7on' },
  { letter: '\u0630', name: 'Dhal', transliteration: 'dh', example: '\u0630\u064e\u0647\u064e\u0628 (dhahab) - or' },
  { letter: '\u0631', name: 'Ra', transliteration: 'r', example: '\u0631\u064e\u062c\u064f\u0644 (rajul) - homme' },
  { letter: '\u0632', name: 'Zay', transliteration: 'z', example: '\u0632\u064e\u0647\u0652\u0631\u064e\u0629 (zahra) - fleur' },
  { letter: '\u0633', name: 'Sin', transliteration: 's', example: '\u0633\u064e\u0645\u064e\u0627\u0621 (sam\u0101\u02be) - ciel' },
  { letter: '\u0634', name: 'Shin', transliteration: 'sh', example: '\u0634\u064e\u0645\u0652\u0633 (shams) - soleil' },
  { letter: '\u0635', name: 'Sad', transliteration: '\u1e63', example: '\u0635\u064e\u0628\u064e\u0627\u062d (\u1e63ab\u0101\u1e25) - matin' },
  { letter: '\u0636', name: 'Dad', transliteration: '\u1e0d', example: '\u0636\u064e\u0648\u0652\u0621 (\u1e0daw\u02be) - lumi\u00e8re' },
  { letter: '\u0637', name: 'Ta', transliteration: '\u1e6d', example: '\u0637\u064e\u0639\u064e\u0627\u0645 (\u1e6da\u02bfam) - nourriture' },
  { letter: '\u0638', name: 'Dha', transliteration: '\u1e93', example: '\u0638\u064e\u0631\u0652\u0641 (\u1e93arf) - enveloppe' },
  { letter: '\u0639', name: 'Ayn', transliteration: '\u02bf', example: '\u0639\u064e\u064a\u0652\u0646 (\u02bfayn) - \u0153il' },
  { letter: '\u063a', name: 'Ghayn', transliteration: 'gh', example: '\u063a\u064f\u0631\u0652\u0641\u064e\u0629 (ghurfa) - chambre' },
  { letter: '\u0641', name: 'Fa', transliteration: 'f', example: '\u0641\u064e\u0631\u064e\u0633 (faras) - cheval' },
  { letter: '\u0642', name: 'Qaf', transliteration: 'q', example: '\u0642\u064e\u0644\u0652\u0628 (qalb) - c\u0153ur' },
  { letter: '\u0643', name: 'Kaf', transliteration: 'k', example: '\u0643\u0650\u062a\u064e\u0627\u0628 (kit\u0101b) - livre' },
  { letter: '\u0644', name: 'Lam', transliteration: 'l', example: '\u0644\u064e\u064a\u0652\u0644 (layl) - nuit' },
  { letter: '\u0645', name: 'Mim', transliteration: 'm', example: '\u0645\u064e\u0627\u0621 (m\u0101\u02be) - eau' },
  { letter: '\u0646', name: 'Nun', transliteration: 'n', example: '\u0646\u064e\u062c\u0652\u0645\u064e\u0629 (najma) - \u00e9toile' },
  { letter: '\u0647', name: 'Ha', transliteration: 'h', example: '\u0647\u064e\u0648\u064e\u0627\u0621 (haw\u0101\u02be) - air' },
  { letter: '\u0648', name: 'Waw', transliteration: 'w/\u016b', example: '\u0648\u064e\u0631\u0652\u062f\u064e\u0629 (warda) - rose' },
  { letter: '\u064a', name: 'Ya', transliteration: 'y/\u012b', example: '\u064a\u064e\u0648\u0652\u0645 (yawm) - jour' },
];

const FLASHCARDS = [
  { arabic: '\u0645\u064e\u0631\u0652\u062d\u064e\u0628\u0627\u064b', transliteration: 'mar\u1e25aban', french: 'Bonjour', category: 'Salutations' },
  { arabic: '\u0634\u064f\u0643\u0652\u0631\u0627\u064b', transliteration: 'shukran', french: 'Merci', category: 'Politesse' },
  { arabic: '\u0646\u064e\u0639\u064e\u0645', transliteration: 'na\u02bfam', french: 'Oui', category: 'Bases' },
  { arabic: '\u0644\u064e\u0627', transliteration: 'l\u0101', french: 'Non', category: 'Bases' },
  { arabic: '\u0645\u064e\u0627\u0621\u064c', transliteration: 'm\u0101\u02be', french: 'Eau', category: 'Objets' },
  { arabic: '\u062e\u064f\u0628\u0652\u0632\u064c', transliteration: 'khubz', french: 'Pain', category: 'Nourriture' },
  { arabic: '\u0628\u064e\u064a\u0652\u062a\u064c', transliteration: 'bayt', french: 'Maison', category: 'Lieux' },
  { arabic: '\u0643\u0650\u062a\u064e\u0627\u0628\u064c', transliteration: 'kit\u0101b', french: 'Livre', category: 'Objets' },
  { arabic: '\u0623\u064f\u0633\u0652\u0631\u064e\u0629\u064c', transliteration: 'usra', french: 'Famille', category: 'Famille' },
  { arabic: '\u0635\u064e\u062f\u0650\u064a\u0642\u064c', transliteration: '\u1e63ad\u012bq', french: 'Ami', category: 'Personnes' },
];

const GRAMMAR_LESSONS = [
  {
    title: 'Les pronoms personnels',
    icon: '\ud83d\udc64',
    content: 'En arabe standard, les pronoms sont :',
    table: [
      ['\u0623\u064e\u0646\u064e\u0627 (an\u0101)', 'Je'],
      ['\u0623\u064e\u0646\u0652\u062a\u064e (anta)', 'Tu (masc.)'],
      ['\u0623\u064e\u0646\u0652\u062a\u0650 (anti)', 'Tu (f\u00e9m.)'],
      ['\u0647\u064f\u0648\u064e (huwa)', 'Il'],
      ['\u0647\u0650\u064a\u064e (hiya)', 'Elle'],
      ['\u0646\u064e\u062d\u0652\u0646\u064f (na\u1e25nu)', 'Nous'],
    ],
    tip: "Commence par m\u00e9moriser \u0623\u064e\u0646\u064e\u0627 (je) et \u0647\u064f\u0648\u064e/\u0647\u0650\u064a\u064e (il/elle). Ce sont les plus utilis\u00e9s !",
  },
  {
    title: "L'article d\u00e9fini \u0627\u0644\u0640",
    icon: '\ud83d\udcd6',
    content: "Le mot 'al-' (\u0627\u0644\u0640) est l'\u00e9quivalent de 'le/la/les'. Il se place avant le nom.",
    table: [
      ['\u0628\u064e\u064a\u0652\u062a\u064c (bayt)', 'une maison'],
      ['\u0627\u064e\u0644\u0652\u0628\u064e\u064a\u0652\u062a\u064f (al-bayt)', 'la maison'],
      ['\u0643\u0650\u062a\u064e\u0627\u0628\u064c (kit\u0101b)', 'un livre'],
      ['\u0627\u064e\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u064f (al-kit\u0101b)', 'le livre'],
    ],
    tip: "\u0627\u0644\u0640 ne change jamais de forme ! Colle-le toujours au d\u00e9but du nom, sans espace.",
  },
  {
    title: 'Phrase nominale simple',
    icon: '\ud83d\udcac',
    content: "En arabe, pas besoin du verbe '\u00eatre' au pr\u00e9sent !",
    table: [
      ['\u0623\u064e\u0646\u064e\u0627 \u0637\u064e\u0627\u0644\u0650\u0628\u064c', 'Je (suis) \u00e9tudiant'],
      ['\u0647\u064f\u0648\u064e \u0645\u064f\u0639\u064e\u0644\u0650\u0651\u0645\u064c', 'Il (est) professeur'],
      ['\u0627\u064e\u0644\u0652\u0628\u064e\u064a\u0652\u062a\u064f \u0643\u064e\u0628\u0650\u064a\u0631\u064c', 'La maison (est) grande'],
    ],
    tip: "En arabe, la phrase '\u0647\u064f\u0648\u064e \u0645\u064f\u0639\u064e\u0644\u0650\u0651\u0645\u064c' est compl\u00e8te sans verbe. Pense \u00e0 une \u00e9quation.",
  },
];

const COLORS = {
  bg: '#0a0a1a',
  card: '#111126',
  header: '#1a0a2e',
  headerAlt: '#0d1b4b',
  border: '#2a1f5a',
  gold: '#d4a853',
  blue: '#5b8dd9',
  green: '#5dbf8a',
  pink: '#d46fa8',
  text: '#e8e0d5',
  muted: '#8a7fb5',
  dim: '#6b6490',
  darker: '#4a3f6b',
};

export default function ArabicTutor() {
  const [activeTab, setActiveTab] = useState('home');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [letterIndex, setLetterIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        '\u0645\u064e\u0631\u0652\u062d\u064e\u0628\u0627\u064b! Je suis ton professeur d\'arabe IA. Pose-moi n\'importe quelle question sur l\'arabe ! \ud83c\udf19',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const scrollRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: CLAUDE_MODEL,
          max_tokens: 1000,
          system:
            "Tu es un professeur d'arabe bienveillant et p\u00e9dagogue pour d\u00e9butants (MSA).\n" +
            'R\u00e8gles :\n' +
            '- R\u00e9ponds TOUJOURS en fran\u00e7ais\n' +
            '- Inclus TOUJOURS la translitt\u00e9ration et la traduction\n' +
            "- Encourage l'\u00e9l\u00e8ve r\u00e9guli\u00e8rement\n" +
            '- Limite tes r\u00e9ponses \u00e0 150 mots maximum',
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "D\u00e9sol\u00e9, une erreur s'est produite.";
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Erreur de connexion. R\u00e9essaie !' },
      ]);
    }
    setLoading(false);
  };

  const handleFlashcard = (correct) => {
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setCardFlipped(false);
    setTimeout(() => setCardIndex((i) => (i + 1) % FLASHCARDS.length), 300);
  };

  const card = FLASHCARDS[cardIndex];
  const letter = ALPHABET[letterIndex];
  const lesson = GRAMMAR_LESSONS[lessonIndex];

  const tabs = [
    { id: 'home', icon: '\ud83c\udfe0', label: 'Accueil' },
    { id: 'alphabet', icon: '\u0645', label: 'Alphabet' },
    { id: 'flashcards', icon: '\ud83c\udccf', label: 'Vocab' },
    { id: 'grammar', icon: '\ud83d\udcda', label: 'Grammaire' },
    { id: 'chat', icon: '\ud83d\udcac', label: 'IA' },
  ];

  return (
    <SafeAreaView style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerMoon}>\ud83c\udf19</Text>
        <View>
          <Text style={styles.headerTitle}>Arabic AI Tutor</Text>
          <Text style={styles.headerSub}>Arabe Standard \u00b7 D\u00e9butant</Text>
        </View>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreText}>\u2b50 {score.correct}/{score.total}</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        {/* HOME */}
        {activeTab === 'home' && (
          <ScrollView style={styles.flex} contentContainerStyle={styles.pad}>
            <View style={styles.heroCard}>
              <Text style={styles.heroArabic}>\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0647\u0650</Text>
              <Text style={styles.heroSub}>Bismill\u0101h \u00b7 Au nom de Dieu</Text>
              <Text style={styles.heroWelcome}>Bienvenue dans ton voyage vers l'arabe ! \ud83c\udf1f</Text>
            </View>
            <Text style={styles.sectionLabel}>Modules d'apprentissage</Text>
            {[
              { tab: 'alphabet', icon: '\u0645', title: 'Alphabet arabe', desc: '28 lettres \u00b7 Sons \u00b7 Exemples', color: COLORS.gold },
              { tab: 'flashcards', icon: '\ud83c\udccf', title: 'Flashcards', desc: `${FLASHCARDS.length} mots essentiels`, color: COLORS.blue },
              { tab: 'grammar', icon: '\ud83d\udcda', title: 'Grammaire', desc: `${GRAMMAR_LESSONS.length} le\u00e7ons de base`, color: COLORS.green },
              { tab: 'chat', icon: '\ud83e\udd16', title: 'Conversation IA', desc: 'Pratique avec Claude', color: COLORS.pink },
            ].map((item) => (
              <TouchableOpacity
                key={item.tab}
                onPress={() => setActiveTab(item.tab)}
                style={[styles.moduleRow, { borderColor: item.color + '33' }]}
              >
                <View style={[styles.moduleIcon, { backgroundColor: item.color + '22' }]}>
                  <Text style={{ fontSize: 22, color: item.color }}>{item.icon}</Text>
                </View>
                <View style={styles.flex}>
                  <Text style={styles.moduleTitle}>{item.title}</Text>
                  <Text style={styles.moduleDesc}>{item.desc}</Text>
                </View>
                <Text style={{ color: item.color, fontSize: 18 }}>\u2192</Text>
              </TouchableOpacity>
            ))}
            <View style={styles.wotdCard}>
              <Text style={styles.wotdLabel}>\ud83d\udca1 Mot du jour</Text>
              <Text style={styles.wotdArabic}>\u0635\u064e\u0628\u064e\u0627\u062d\u064f \u0627\u0644\u0652\u062e\u064e\u064a\u0652\u0631\u0650</Text>
              <Text style={styles.wotdTrans}>\u1e63ab\u0101\u1e25u l-khayr \u00b7 Bonjour (le matin)</Text>
            </View>
          </ScrollView>
        )}

        {/* ALPHABET */}
        {activeTab === 'alphabet' && (
          <ScrollView style={styles.flex} contentContainerStyle={styles.pad}>
            <Text style={styles.counterText}>
              Lettre {letterIndex + 1} / {ALPHABET.length}
            </Text>
            <View style={styles.letterCard}>
              <Text style={styles.bigLetter}>{letter.letter}</Text>
              <Text style={styles.letterName}>{letter.name}</Text>
              <Text style={styles.letterTrans}>
                Translitt\u00e9ration :{' '}
                <Text style={{ color: COLORS.blue }}>{letter.transliteration}</Text>
              </Text>
              <View style={styles.exampleBox}>
                <Text style={styles.exampleText}>{letter.example}</Text>
              </View>
            </View>
            <View style={styles.navRow}>
              <TouchableOpacity
                onPress={() =>
                  setLetterIndex((i) => (i - 1 + ALPHABET.length) % ALPHABET.length)
                }
                style={styles.navBtnSecondary}
              >
                <Text style={styles.navBtnSecondaryText}>\u2190 Pr\u00e9c.</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setLetterIndex((i) => (i + 1) % ALPHABET.length)}
                style={styles.navBtnPrimary}
              >
                <Text style={styles.navBtnPrimaryText}>Suiv. \u2192</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.letterGrid}>
              {ALPHABET.map((l, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setLetterIndex(i)}
                  style={[
                    styles.letterGridItem,
                    i === letterIndex && styles.letterGridItemActive,
                  ]}
                >
                  <Text
                    style={[styles.letterGridChar, i === letterIndex && { color: COLORS.gold }]}
                  >
                    {l.letter}
                  </Text>
                  <Text style={styles.letterGridName}>{l.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        {/* FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <ScrollView style={styles.flex} contentContainerStyle={styles.pad}>
            <Text style={styles.counterText}>
              Carte {cardIndex + 1}/{FLASHCARDS.length} \u00b7 {card.category}
            </Text>
            <Text style={[styles.counterText, { color: COLORS.blue, marginBottom: 16 }]}>
              Score : {score.correct}/{score.total} \u2713
            </Text>
            <TouchableOpacity
              onPress={() => setCardFlipped((f) => !f)}
              style={[styles.flashCard, cardFlipped && styles.flashCardFlipped]}
              activeOpacity={0.85}
            >
              {!cardFlipped ? (
                <>
                  <Text style={styles.flashArabic}>{card.arabic}</Text>
                  <Text style={styles.flashTrans}>{card.transliteration}</Text>
                  <Text style={styles.flashHint}>\ud83d\udc46 Appuie pour voir la traduction</Text>
                </>
              ) : (
                <>
                  <Text style={[styles.flashArabic, { fontSize: 44 }]}>{card.arabic}</Text>
                  <Text style={styles.flashTrans}>{card.transliteration}</Text>
                  <View style={styles.flashAnswerBox}>
                    <Text style={styles.flashAnswer}>{card.french}</Text>
                  </View>
                </>
              )}
            </TouchableOpacity>
            {cardFlipped && (
              <View style={styles.navRow}>
                <TouchableOpacity onPress={() => handleFlashcard(false)} style={styles.btnWrong}>
                  <Text style={styles.btnWrongText}>\u274c \u00c0 revoir</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleFlashcard(true)} style={styles.btnRight}>
                  <Text style={styles.btnRightText}>\u2705 Connu !</Text>
                </TouchableOpacity>
              </View>
            )}
            <View style={styles.dotRow}>
              {FLASHCARDS.map((_, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => {
                    setCardIndex(i);
                    setCardFlipped(false);
                  }}
                  style={[styles.dot, i === cardIndex && styles.dotActive]}
                >
                  <Text style={styles.dotText}>{i + 1}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        {/* GRAMMAR */}
        {activeTab === 'grammar' && (
          <ScrollView style={styles.flex} contentContainerStyle={styles.pad}>
            <View style={styles.navRow}>
              {GRAMMAR_LESSONS.map((l, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setLessonIndex(i)}
                  style={[styles.lessonTab, i === lessonIndex && styles.lessonTabActive]}
                >
                  <Text style={{ fontSize: 20 }}>{l.icon}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.grammarCard}>
              <Text style={styles.grammarTitle}>
                {lesson.icon} {lesson.title}
              </Text>
              <Text style={styles.grammarContent}>{lesson.content}</Text>
              {lesson.table.map(([arabic, french], i) => (
                <View key={i} style={styles.tableRow}>
                  <Text style={styles.tableArabic}>{arabic}</Text>
                  <Text style={styles.tableFrench}>{french}</Text>
                </View>
              ))}
            </View>
            <View style={styles.tipCard}>
              <Text style={styles.tipLabel}>\ud83d\udca1 Astuce de m\u00e9morisation</Text>
              <Text style={styles.tipText}>{lesson.tip}</Text>
            </View>
            <TouchableOpacity onPress={() => setActiveTab('chat')} style={styles.chatCta}>
              <Text style={styles.chatCtaText}>\ud83e\udd16 Demander une explication \u00e0 l'IA \u2192</Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {/* CHAT */}
        {activeTab === 'chat' && (
          <View style={styles.flex}>
            <ScrollView
              ref={scrollRef}
              style={styles.flex}
              contentContainerStyle={styles.chatMessages}
              onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
            >
              {messages.map((msg, i) => (
                <View
                  key={i}
                  style={[
                    styles.msgRow,
                    msg.role === 'user' ? styles.msgRowUser : styles.msgRowBot,
                  ]}
                >
                  {msg.role === 'assistant' && (
                    <View style={styles.botAvatar}>
                      <Text style={{ fontSize: 16 }}>\ud83c\udf19</Text>
                    </View>
                  )}
                  <View
                    style={[
                      styles.bubble,
                      msg.role === 'user' ? styles.bubbleUser : styles.bubbleBot,
                    ]}
                  >
                    <Text style={styles.bubbleText}>{msg.content}</Text>
                  </View>
                </View>
              ))}
              {loading && (
                <View style={styles.msgRowBot}>
                  <View style={styles.botAvatar}>
                    <Text style={{ fontSize: 16 }}>\ud83c\udf19</Text>
                  </View>
                  <View style={styles.bubbleBot}>
                    <Text style={[styles.bubbleText, { color: COLORS.gold, letterSpacing: 4 }]}>
                      \u00b7 \u00b7 \u00b7
                    </Text>
                  </View>
                </View>
              )}
            </ScrollView>
            <View style={styles.inputRow}>
              <TextInput
                value={input}
                onChangeText={setInput}
                onSubmitEditing={sendMessage}
                placeholder="Pose une question en fran\u00e7ais\u2026"
                placeholderTextColor={COLORS.dim}
                style={styles.textInput}
                returnKeyType="send"
                blurOnSubmit={false}
              />
              <TouchableOpacity
                onPress={sendMessage}
                disabled={loading || !input.trim()}
                style={[styles.sendBtn, (loading || !input.trim()) && styles.sendBtnDisabled]}
              >
                <Text style={styles.sendBtnText}>\u2191</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={styles.navTab}
          >
            <Text style={[styles.navIcon, activeTab !== tab.id && styles.navIconInactive]}>
              {tab.icon}
            </Text>
            <Text style={[styles.navLabel, activeTab === tab.id && styles.navLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  flex: { flex: 1 },
  pad: { padding: 20, paddingBottom: 24 },
  header: {
    backgroundColor: COLORS.header,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerMoon: { fontSize: 28 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.gold, letterSpacing: 1 },
  headerSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  scoreBadge: {
    marginLeft: 'auto',
    backgroundColor: '#1e1040',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  scoreText: { color: COLORS.gold, fontSize: 13, fontWeight: '600' },
  heroCard: {
    backgroundColor: COLORS.header,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  heroArabic: { fontSize: 48, color: COLORS.text, marginBottom: 8 },
  heroSub: { color: COLORS.muted, fontSize: 14 },
  heroWelcome: { marginTop: 16, color: COLORS.gold, fontSize: 15, textAlign: 'center' },
  sectionLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  moduleRow: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  moduleIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleTitle: { fontWeight: '600', fontSize: 15, color: COLORS.text },
  moduleDesc: { color: COLORS.dim, fontSize: 13, marginTop: 2 },
  wotdCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  wotdLabel: { color: COLORS.gold, fontSize: 14, marginBottom: 8 },
  wotdArabic: { fontSize: 36, color: COLORS.text, marginBottom: 6 },
  wotdTrans: { color: COLORS.muted, fontSize: 13 },
  counterText: { color: COLORS.gold, fontSize: 13, marginBottom: 4, textAlign: 'center' },
  letterCard: {
    backgroundColor: COLORS.header,
    borderWidth: 2,
    borderColor: COLORS.gold + '66',
    borderRadius: 24,
    padding: 32,
    marginBottom: 16,
    alignItems: 'center',
  },
  bigLetter: { fontSize: 96, color: COLORS.gold, lineHeight: 110, marginBottom: 8 },
  letterName: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  letterTrans: { color: COLORS.muted, fontSize: 16, marginTop: 4 },
  exampleBox: {
    marginTop: 16,
    backgroundColor: '#0a0a1a55',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  exampleText: { fontSize: 14, color: '#b0a8c8' },
  navRow: { flexDirection: 'row', gap: 12, marginBottom: 20, justifyContent: 'center' },
  navBtnSecondary: {
    backgroundColor: '#1e1040',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  navBtnSecondaryText: { color: COLORS.text, fontSize: 16 },
  navBtnPrimary: {
    backgroundColor: COLORS.gold,
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  navBtnPrimaryText: { color: '#0a0a1a', fontSize: 16, fontWeight: '700' },
  letterGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  letterGridItem: {
    width: '22%',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  letterGridItemActive: { backgroundColor: COLORS.gold + '33', borderColor: COLORS.gold },
  letterGridChar: { fontSize: 24, color: COLORS.text },
  letterGridName: { fontSize: 10, color: COLORS.dim, marginTop: 2 },
  flashCard: {
    backgroundColor: COLORS.header,
    borderWidth: 2,
    borderColor: COLORS.gold + '66',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
    marginBottom: 20,
  },
  flashCardFlipped: { backgroundColor: COLORS.headerAlt, borderColor: COLORS.blue + '66' },
  flashArabic: { fontSize: 64, color: COLORS.text, marginBottom: 12 },
  flashTrans: { color: COLORS.muted, fontSize: 15 },
  flashHint: { color: COLORS.gold, fontSize: 13, marginTop: 20 },
  flashAnswerBox: {
    backgroundColor: COLORS.blue + '22',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 8,
    marginTop: 16,
  },
  flashAnswer: { fontSize: 32, fontWeight: '700', color: COLORS.blue },
  btnWrong: {
    flex: 1,
    backgroundColor: '#3d1515',
    borderWidth: 1,
    borderColor: '#8b2222',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  btnWrongText: { color: '#ff6b6b', fontSize: 15, fontWeight: '600' },
  btnRight: {
    flex: 1,
    backgroundColor: '#153d25',
    borderWidth: 1,
    borderColor: '#226b3d',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  btnRightText: { color: COLORS.green, fontSize: 15, fontWeight: '600' },
  dotRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 20 },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: { backgroundColor: COLORS.gold + '33', borderColor: COLORS.gold },
  dotText: { fontSize: 14, color: COLORS.text },
  lessonTab: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  lessonTabActive: { backgroundColor: COLORS.gold, borderColor: COLORS.gold },
  grammarCard: {
    backgroundColor: COLORS.header,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
  },
  grammarTitle: { fontSize: 18, fontWeight: '700', color: COLORS.gold, marginBottom: 8 },
  grammarContent: { color: '#b0a8c8', fontSize: 14, marginBottom: 16 },
  tableRow: {
    backgroundColor: '#0a0a1a55',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tableArabic: { fontSize: 18, color: COLORS.text },
  tableFrench: { color: COLORS.blue, fontSize: 14 },
  tipCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.green + '33',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  tipLabel: { color: COLORS.green, fontSize: 13, fontWeight: '600', marginBottom: 8 },
  tipText: { color: COLORS.muted, fontSize: 13 },
  chatCta: {
    backgroundColor: '#1e1040',
    borderWidth: 1,
    borderColor: COLORS.gold + '55',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  chatCtaText: { color: COLORS.gold, fontSize: 14 },
  chatMessages: { padding: 16, gap: 12 },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 8 },
  msgRowUser: { justifyContent: 'flex-end' },
  msgRowBot: { justifyContent: 'flex-start' },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.gold + '33',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
  },
  bubbleUser: {
    backgroundColor: '#1e1040',
    borderColor: COLORS.gold + '44',
    borderBottomRightRadius: 4,
  },
  bubbleBot: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { fontSize: 14, color: COLORS.text, lineHeight: 22 },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.bg,
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 14,
  },
  sendBtn: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.gold,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: '#1e1040' },
  sendBtnText: { fontSize: 20, color: '#0a0a1a', fontWeight: '700' },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#0d0d20',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  navTab: { flex: 1, paddingVertical: 10, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 20 },
  navIconInactive: { opacity: 0.4 },
  navLabel: { fontSize: 10, color: COLORS.darker, fontWeight: '400' },
  navLabelActive: { color: COLORS.gold, fontWeight: '700' },
});
