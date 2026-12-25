import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { useRouter } from 'expo-router';
import {
  Alert,
  ImageBackground,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useAppState } from './state/AppState';

const profiles = [
  {
    id: 'maya',
    name: 'Maya',
    age: 27,
    city: 'Brooklyn',
    distance: 3,
    prompt: 'A perfect Sunday? Coffee, a long walk, and finding a new little bookstore.',
    interests: ['Art walks', 'Coffee', 'Live music'],
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&h=1200&fit=crop&crop=faces',
    remote: 'Down for a video date',
  },
  {
    id: 'leo',
    name: 'Leo',
    age: 29,
    city: 'Queens',
    distance: 8,
    prompt: 'Currently learning to make the kind of pasta that makes you cancel dinner plans.',
    interests: ['Cooking', 'Climbing', 'Dogs'],
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000&h=1200&fit=crop&crop=faces',
    remote: 'Open to something long-distance',
  },
  {
    id: 'jules',
    name: 'Jules',
    age: 26,
    city: 'Manhattan',
    distance: 15,
    prompt: 'Tell me the best live show you have ever seen. I will go one better.',
    interests: ['Concerts', 'Film', 'Brunch'],
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&h=1200&fit=crop&crop=faces',
    remote: 'Video dates over coffee',
  },
  {
    id: 'sam',
    name: 'Sam',
    age: 30,
    city: 'Jersey City',
    distance: 22,
    prompt: 'Looking for someone to split a playlist and a really good dessert with.',
    interests: ['Hiking', 'Podcasts', 'Dessert'],
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1000&h=1200&fit=crop&crop=faces',
    remote: 'Open to long-distance',
  },
];

function Pill({ children, selected, onPress, compact = false }) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      onPress={onPress}
      style={[styles.pill, compact && styles.pillCompact, selected && styles.pillSelected]}
    >
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{children}</Text>
    </Pressable>
  );
}

function EmptyState({ icon, title, detail }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDetail}>{detail}</Text>
    </View>
  );
}

export default function App({ tab }) {
  const router = useRouter();
  const {
    ageConfirmed,
    setAgeConfirmed,
    underage,
    setUnderage,
    mode,
    setMode,
    radius,
    setRadius,
    city,
    setCity,
    profileIndex,
    setProfileIndex,
    likedIds,
    setLikedIds,
    locationVisible,
    setLocationVisible,
  } = useAppState();

  const visibleProfiles = useMemo(() => {
    const candidates =
      mode === 'nearby' ? profiles.filter((profile) => profile.distance <= radius) : profiles;
    return candidates;
  }, [mode, radius]);
  const currentProfile =
    visibleProfiles.length > 0 ? visibleProfiles[profileIndex % visibleProfiles.length] : null;
  const likedProfiles = profiles.filter((profile) => likedIds.includes(profile.id));

  const showNextProfile = () => {
    if (visibleProfiles.length > 0) setProfileIndex((index) => (index + 1) % visibleProfiles.length);
  };

  const likeProfile = (profile) => {
    if (profile && !likedIds.includes(profile.id)) {
      setLikedIds((ids) => [...ids, profile.id]);
    }
    showNextProfile();
  };

  const confirmAge = () => {
    setUnderage(false);
    setAgeConfirmed(true);
  };

  if (!ageConfirmed) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <View style={styles.ageGate}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>n</Text>
          </View>
          <Text style={styles.eyebrow}>NEAR & FAR</Text>
          <Text style={styles.ageTitle}>Good connections{'\n'}start with care.</Text>
          <Text style={styles.ageCopy}>
            A space for meeting people nearby or across the distance. You must be 18 or older to
            continue.
          </Text>
          <View style={styles.ageNote}>
            <Text style={styles.ageNoteIcon}>⌖</Text>
            <Text style={styles.ageNoteText}>
              Your exact location stays private. This demo uses sample profiles.
            </Text>
          </View>
          {underage && (
            <Text style={styles.errorText}>You must be 18 or older to use Near & Far.</Text>
          )}
          <Pressable style={styles.primaryButton} onPress={confirmAge}>
            <Text style={styles.primaryButtonText}>I’m 18 or older</Text>
          </Pressable>
          <Pressable style={styles.textButton} onPress={() => setUnderage(true)}>
            <Text style={styles.textButtonLabel}>I’m under 18</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const renderProfileCard = (profile, actions = true) => (
    <View style={styles.profileCard} key={profile.id}>
      <ImageBackground
        source={{ uri: profile.photo }}
        imageStyle={styles.profilePhoto}
        style={styles.profilePhoto}
        accessibilityLabel={`${profile.name}'s profile photo`}
      >
        <View style={styles.photoTopRow}>
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>{mode === 'nearby' ? 'NEARBY · SAMPLE' : 'LONG-DISTANCE · SAMPLE'}</Text>
          </View>
          <Pressable
            accessibilityLabel={`Report or block ${profile.name}`}
            onPress={() =>
              Alert.alert(
                'Safety options',
                `Reporting and blocking ${profile.name} will be available when real accounts are connected.`,
                [{ text: 'Got it' }],
              )
            }
            style={styles.moreButton}
          >
            <Text style={styles.moreButtonText}>•••</Text>
          </Pressable>
        </View>
        <View style={styles.photoCaption}>
          <View style={styles.nameLine}>
            <Text style={styles.profileName}>{profile.name}, {profile.age}</Text>
            <View style={styles.adultBadge}>
              <Text style={styles.adultBadgeText}>18+</Text>
            </View>
          </View>
          <Text style={styles.profileLocation}>
            {mode === 'nearby' ? `${profile.distance} mi away · ${profile.city}` : `${profile.city} · ${profile.distance * 480} mi away`}
          </Text>
        </View>
      </ImageBackground>
      <View style={styles.profileDetails}>
        <Text style={styles.promptLabel}>A LITTLE ABOUT ME</Text>
        <Text style={styles.profilePrompt}>{profile.prompt}</Text>
        <View style={styles.interestRow}>
          {profile.interests.map((interest) => (
            <Pill key={interest} compact>{interest}</Pill>
          ))}
        </View>
        {mode === 'remote' && (
          <View style={styles.videoDateNote}>
            <Text style={styles.videoDateIcon}>↗</Text>
            <Text style={styles.videoDateText}>{profile.remote}</Text>
          </View>
        )}
      </View>
      {actions && (
        <View style={styles.actionRow}>
          <Pressable
            accessibilityLabel="Pass on profile"
            onPress={showNextProfile}
            style={[styles.roundAction, styles.passAction]}
          >
            <Text style={styles.passActionText}>×</Text>
          </Pressable>
          <Pressable
            accessibilityLabel={`Like ${profile.name}`}
            onPress={() => likeProfile(profile)}
            style={[styles.roundAction, styles.likeAction]}
          >
            <Text style={styles.likeActionText}>♡</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  const renderDiscover = () => (
    <>
      <View style={styles.headingBlock}>
        <Text style={styles.eyebrow}>A LITTLE CLOSER, OR A LITTLE FURTHER</Text>
        <Text style={styles.pageTitle}>Meet beyond{'\n'}the map.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setCity((value) => (value === 'Brooklyn, NY' ? 'Manhattan, NY' : 'Brooklyn, NY'))}
          style={styles.locationButton}
        >
          <Text style={styles.locationPin}>⌖</Text>
          <Text style={styles.locationLabel}>{city}</Text>
          <Text style={styles.locationChange}>CHANGE</Text>
        </Pressable>
      </View>

      <View style={styles.modeSwitch}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === 'nearby' }}
          onPress={() => { setMode('nearby'); setProfileIndex(0); }}
          style={[styles.modeOption, mode === 'nearby' && styles.modeOptionSelected]}
        >
          <Text style={[styles.modeTitle, mode === 'nearby' && styles.modeTitleSelected]}>Nearby</Text>
          <Text style={[styles.modeSubtitle, mode === 'nearby' && styles.modeSubtitleSelected]}>A good walk away</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: mode === 'remote' }}
          onPress={() => { setMode('remote'); setProfileIndex(0); }}
          style={[styles.modeOption, mode === 'remote' && styles.modeOptionSelected]}
        >
          <Text style={[styles.modeTitle, mode === 'remote' && styles.modeTitleSelected]}>Anywhere</Text>
          <Text style={[styles.modeSubtitle, mode === 'remote' && styles.modeSubtitleSelected]}>Open to distance</Text>
        </Pressable>
      </View>

      {mode === 'nearby' && (
        <View style={styles.radiusRow}>
          <Text style={styles.radiusLabel}>WITHIN</Text>
          {[10, 25, 50].map((miles) => (
            <Pill
              key={miles}
              selected={radius === miles}
              onPress={() => { setRadius(miles); setProfileIndex(0); }}
            >
              {miles} mi
            </Pill>
          ))}
          <View style={styles.privacyTiny}>
            <Text style={styles.privacyTinyIcon}>⌖</Text>
            <Text style={styles.privacyTinyText}>Approx.</Text>
          </View>
        </View>
      )}

      {currentProfile ? renderProfileCard(currentProfile) : (
        <EmptyState icon="⌖" title="No one in this radius yet" detail="Try a wider radius, or explore people open to distance." />
      )}
      <Text style={styles.demoNotice}>DEMO PROFILES · NO EXACT LOCATION SHARED</Text>
    </>
  );

  const renderLikes = () => (
    <View style={styles.secondaryPage}>
      <Text style={styles.eyebrow}>YOUR LITTLE LIST</Text>
      <Text style={styles.pageTitle}>People you{'\n'}liked.</Text>
      {likedProfiles.length ? (
        <View style={styles.listStack}>
          {likedProfiles.map((profile) => renderProfileCard(profile, false))}
        </View>
      ) : (
        <EmptyState icon="♡" title="Your likes will live here" detail="When someone catches your eye, tap the heart and you can find them again." />
      )}
    </View>
  );

  const renderChats = () => (
    <View style={styles.secondaryPage}>
      <Text style={styles.eyebrow}>GOOD CONVERSATIONS</Text>
      <Text style={styles.pageTitle}>Your chats.</Text>
      <EmptyState icon="◌" title="Your inbox is quiet" detail="When a connection is mutual, your conversation will show up here." />
      <Text style={styles.demoNotice}>MESSAGING IS NOT CONNECTED IN THIS DEMO</Text>
    </View>
  );

  const renderProfile = () => (
    <View style={styles.secondaryPage}>
      <Text style={styles.eyebrow}>YOUR SPACE</Text>
      <Text style={styles.pageTitle}>A little about you.</Text>
      <View style={styles.settingsCard}>
        <View style={styles.settingsHeader}>
          <View style={styles.avatarCircle}><Text style={styles.avatarInitial}>Y</Text></View>
          <View style={styles.settingsIdentity}>
            <Text style={styles.settingsName}>Your profile</Text>
            <Text style={styles.settingsSubtext}>Preview account · edit profile soon</Text>
          </View>
        </View>
        <View style={styles.settingDivider} />
        <Text style={styles.settingHeading}>PRIVACY & SAFETY</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingCopy}>
            <Text style={styles.settingTitle}>Show me in discovery</Text>
            <Text style={styles.settingDescription}>Local demo preference; no live profile is published.</Text>
          </View>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: locationVisible }}
            accessibilityLabel="Show me in discovery"
            onPress={() => setLocationVisible((visible) => !visible)}
            style={[styles.toggle, locationVisible && styles.toggleOn]}
          >
            <View style={[styles.toggleThumb, locationVisible && styles.toggleThumbOn]} />
          </Pressable>
        </View>
        <View style={styles.settingDivider} />
        <View style={styles.settingRow}>
          <View style={styles.settingCopy}>
            <Text style={styles.settingTitle}>Exact location</Text>
            <Text style={styles.settingDescription}>Never shown. Nearby distances are approximate.</Text>
          </View>
          <View style={styles.lockBadge}><Text style={styles.lockText}>PRIVATE</Text></View>
        </View>
      </View>
      <View style={styles.safetyCard}>
        <Text style={styles.safetyIcon}>✦</Text>
        <View style={styles.safetyCopy}>
          <Text style={styles.safetyTitle}>Meet with care</Text>
          <Text style={styles.safetyText}>Keep chats in the app, meet in public, and tell someone you trust.</Text>
        </View>
      </View>
      <Text style={styles.demoNotice}>FOR ADULTS 18+ · SAMPLE APP, NOT A LIVE DATING SERVICE</Text>
    </View>
  );

  const pageContent = {
    discover: renderDiscover,
    likes: renderLikes,
    chats: renderChats,
    profile: renderProfile,
  }[tab]();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <View style={styles.brandLockup}>
          <View style={styles.brandMarkSmall}><Text style={styles.brandMarkSmallText}>n</Text></View>
          <Text style={styles.brandWordmark}>near & far</Text>
        </View>
        <Pressable
          accessibilityLabel="Open safety and privacy settings"
          onPress={() => router.push('/profile')}
          style={styles.safetyButton}
        >
          <Text style={styles.safetyButtonIcon}>✦</Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {pageContent}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF8F5' },
  topBar: {
    height: 58,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F08C70',
    marginBottom: 22,
  },
  brandMarkText: { color: '#FFF9F3', fontSize: 36, fontWeight: '700', fontFamily: 'Georgia' },
  brandMarkSmall: {
    width: 29,
    height: 29,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ED856C',
  },
  brandMarkSmallText: { color: '#FFFFFF', fontSize: 21, fontWeight: '700', fontFamily: 'Georgia' },
  brandWordmark: { color: '#282D2A', fontSize: 17, fontWeight: '700', letterSpacing: -0.5 },
  safetyButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1ECE6',
  },
  safetyButtonIcon: { color: '#57625C', fontSize: 17 },
  scrollContent: { paddingHorizontal: 22, paddingBottom: 26 },
  headingBlock: { paddingTop: 13, paddingBottom: 18 },
  eyebrow: { color: '#A16C59', fontSize: 9, fontWeight: '800', letterSpacing: 1.8 },
  pageTitle: {
    marginTop: 8,
    color: '#29312C',
    fontSize: 37,
    lineHeight: 40,
    letterSpacing: -1.5,
    fontWeight: '700',
    fontFamily: 'Georgia',
  },
  locationButton: {
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F0ECE5',
    borderRadius: 18,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  locationPin: { color: '#718177', fontSize: 14, marginRight: 6 },
  locationLabel: { color: '#58645C', fontSize: 11, fontWeight: '600' },
  locationChange: { color: '#A16C59', fontSize: 8, fontWeight: '800', letterSpacing: 0.8, marginLeft: 9 },
  modeSwitch: {
    padding: 4,
    borderRadius: 17,
    backgroundColor: '#F0ECE6',
    flexDirection: 'row',
    marginBottom: 11,
  },
  modeOption: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 13, paddingVertical: 10 },
  modeOptionSelected: { backgroundColor: '#FFFFFF', shadowColor: '#41382D', shadowOpacity: 0.07, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  modeTitle: { color: '#8E9189', fontSize: 12, fontWeight: '700' },
  modeTitleSelected: { color: '#364139' },
  modeSubtitle: { color: '#A1A39C', fontSize: 9, marginTop: 2 },
  modeSubtitleSelected: { color: '#758177' },
  radiusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 13 },
  radiusLabel: { color: '#97958D', fontSize: 8, fontWeight: '800', letterSpacing: 1, marginRight: 1 },
  pill: { borderWidth: 1, borderColor: '#E7E1D9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
  pillCompact: { paddingHorizontal: 9, paddingVertical: 5, backgroundColor: '#F4F0EA', borderWidth: 0 },
  pillSelected: { backgroundColor: '#E5836A', borderColor: '#E5836A' },
  pillText: { color: '#727A72', fontSize: 9, fontWeight: '700' },
  pillTextSelected: { color: '#FFFFFF' },
  privacyTiny: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 3 },
  privacyTinyIcon: { color: '#758177', fontSize: 12 },
  privacyTinyText: { color: '#7E887F', fontSize: 9, fontWeight: '600' },
  profileCard: {
    overflow: 'hidden',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEAE4',
    marginBottom: 15,
  },
  profilePhoto: { width: '100%', height: 320, backgroundColor: '#DDD8D0' },
  photoTopRow: { padding: 13, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(27, 38, 34, 0.72)',
    borderRadius: 13,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#A5D4A8' },
  onlineText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  moreButton: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(27, 38, 34, 0.62)', alignItems: 'center', justifyContent: 'center' },
  moreButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', marginTop: -4 },
  photoCaption: { position: 'absolute', left: 16, right: 12, bottom: 14 },
  nameLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  profileName: { color: '#FFFFFF', fontSize: 29, fontWeight: '700', letterSpacing: -0.7, textShadowColor: 'rgba(0,0,0,0.28)', textShadowRadius: 5 },
  adultBadge: { backgroundColor: '#668F88', height: 18, minWidth: 22, paddingHorizontal: 4, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  adultBadgeText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
  profileLocation: { color: '#FFFFFF', fontSize: 11, fontWeight: '600', marginTop: 3, textShadowColor: 'rgba(0,0,0,0.4)', textShadowRadius: 4 },
  profileDetails: { paddingHorizontal: 15, paddingTop: 13, paddingBottom: 11 },
  promptLabel: { color: '#A16C59', fontSize: 8, fontWeight: '800', letterSpacing: 1.2, marginBottom: 5 },
  profilePrompt: { color: '#3B413B', fontSize: 13, lineHeight: 19, fontFamily: 'Georgia' },
  interestRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  videoDateNote: { backgroundColor: '#F7F1EB', flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 11, paddingHorizontal: 10, paddingVertical: 8, marginTop: 10 },
  videoDateIcon: { color: '#D17C64', fontSize: 14, fontWeight: '700' },
  videoDateText: { color: '#725F54', fontSize: 10, fontWeight: '600' },
  actionRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 17, paddingTop: 1, paddingBottom: 14 },
  roundAction: { width: 49, height: 49, borderRadius: 25, alignItems: 'center', justifyContent: 'center', shadowColor: '#51443A', shadowOpacity: 0.1, shadowRadius: 7, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  passAction: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EFEAE4' },
  passActionText: { color: '#91938D', fontSize: 31, fontWeight: '300', marginTop: -4 },
  likeAction: { backgroundColor: '#E7836A' },
  likeActionText: { color: '#FFFFFF', fontSize: 27, marginTop: -2 },
  demoNotice: { color: '#A2A198', textAlign: 'center', fontSize: 8, fontWeight: '700', letterSpacing: 1, marginTop: 4, marginBottom: 12 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, paddingVertical: 50, backgroundColor: '#F3EFE9', borderRadius: 20, marginVertical: 14 },
  emptyIcon: { color: '#D4826B', fontSize: 28, marginBottom: 11 },
  emptyTitle: { color: '#343D36', fontSize: 17, fontWeight: '700', fontFamily: 'Georgia', textAlign: 'center' },
  emptyDetail: { color: '#777D74', fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 6, maxWidth: 250 },
  secondaryPage: { paddingTop: 20, flex: 1 },
  listStack: { marginTop: 17 },
  settingsCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginTop: 22, borderWidth: 1, borderColor: '#EFEAE4' },
  settingsHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 15 },
  avatarCircle: { width: 45, height: 45, borderRadius: 23, backgroundColor: '#F1D9CD', alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { color: '#895F50', fontSize: 21, fontFamily: 'Georgia', fontWeight: '700' },
  settingsIdentity: { flex: 1 },
  settingsName: { color: '#343D36', fontSize: 14, fontWeight: '700' },
  settingsSubtext: { color: '#92948C', fontSize: 10, marginTop: 3 },
  settingDivider: { height: 1, backgroundColor: '#F0ECE6', marginVertical: 12 },
  settingHeading: { color: '#A16C59', fontSize: 8, fontWeight: '800', letterSpacing: 1.3, marginBottom: 2 },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 9 },
  settingCopy: { flex: 1 },
  settingTitle: { color: '#3B413B', fontSize: 12, fontWeight: '700' },
  settingDescription: { color: '#8A8D85', fontSize: 9, lineHeight: 14, marginTop: 3 },
  toggle: { width: 40, height: 23, borderRadius: 12, backgroundColor: '#D8D6D0', padding: 3, justifyContent: 'center' },
  toggleOn: { backgroundColor: '#7D998D' },
  toggleThumb: { width: 17, height: 17, borderRadius: 9, backgroundColor: '#FFFFFF' },
  toggleThumbOn: { alignSelf: 'flex-end' },
  lockBadge: { backgroundColor: '#F3EFE9', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8 },
  lockText: { color: '#7F897F', fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  safetyCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: '#EEF1EC', borderRadius: 17, padding: 14, marginTop: 14 },
  safetyIcon: { color: '#788E80', fontSize: 18 },
  safetyCopy: { flex: 1 },
  safetyTitle: { color: '#45564A', fontSize: 12, fontWeight: '700' },
  safetyText: { color: '#6E7D71', fontSize: 10, lineHeight: 15, marginTop: 4 },
  ageGate: { flex: 1, justifyContent: 'center', paddingHorizontal: 31, backgroundColor: '#FAF8F5' },
  ageTitle: { color: '#29312C', fontSize: 39, lineHeight: 43, letterSpacing: -1.5, fontWeight: '700', fontFamily: 'Georgia', marginTop: 10 },
  ageCopy: { color: '#72776F', fontSize: 14, lineHeight: 21, marginTop: 14, maxWidth: 320 },
  ageNote: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#F0ECE6', borderRadius: 14, padding: 13, marginTop: 24, marginBottom: 27 },
  ageNoteIcon: { color: '#77857B', fontSize: 21 },
  ageNoteText: { flex: 1, color: '#6F796F', fontSize: 10, lineHeight: 16 },
  primaryButton: { height: 53, backgroundColor: '#E7836A', borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  textButton: { alignItems: 'center', paddingVertical: 15 },
  textButtonLabel: { color: '#777D74', fontSize: 11, fontWeight: '600' },
  errorText: { color: '#AE554A', fontSize: 11, textAlign: 'center', marginBottom: 10 },
});
