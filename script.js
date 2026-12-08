import * as THREE from "https://esm.sh/three@0.160.0";
import { FBXLoader } from "https://esm.sh/three@0.160.0/examples/jsm/loaders/FBXLoader.js?deps=three@0.160.0";
import { OrbitControls } from "https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js?deps=three@0.160.0";

const variants = [
  { name: "Original", src: "uploads/Verity.webp", casualSrc: "uploads/Verity_Blossom.png" },
  { name: "Unenergized", src: "uploads/verity_unenergized.png", casualSrc: "uploads/verity_unaenergized_blossom.png" },
  { name: "Gaggle", src: "uploads/verity_gaggle.png", casualSrc: "uploads/verity_gaggle_blossom.png" },
  { name: "Creepy", src: "uploads/Verity_Creepy.png", casualSrc: "uploads/verity_creepy_blossom.png" },
  { name: "Unamused", src: "uploads/Verity-unamused.png", casualSrc: "uploads/Verity_unamused_blossom.png" },
  { name: "Mouth open", src: "uploads/Verity-mouth-open.webp", casualSrc: "uploads/Verity_Mouth_Open_Blossom.png" },
  { name: "Horrified", src: "uploads/verity_horrified.png", casualSrc: "uploads/verity_horrified_blossom.png" },
  { name: "Crazy", src: "uploads/verity_crazy.png", casualSrc: "uploads/verity_crazy_blossom.png" },
  {
    name: "Monster",
    src: "uploads/monster_base.png",
    recolorMode: "monster-hsv",
  },
];
const builtInVariantCount = variants.length;
const defaultReplaceColor = "#f2c94c";
const verityPresets = {
  verity: { color: defaultReplaceColor, face: "Original" },
  falsity: { color: "#00aaff", face: "Unamused" },
  lovity: { color: "#ff38b8", face: "Mouth open" },
  cruelty: { color: "#ff1738", face: "Crazy" },
  curiosity: { color: "#39ff14", face: "Mouth open" },
};

const makeupOverlays = [
  { id: "shadow", name: "Shadow", src: "uploads/makeup_shadow.png", layerStyle: "top" },
  { id: "eyebags", name: "Eyebags", src: "uploads/makeup_eyebags.png", layerStyle: "top" },
  { id: "beard", name: "Beard", src: "uploads/makeup_beard.png", layerStyle: "top" },
];
const builtInMakeupCount = makeupOverlays.length;

const state = {
  activeVariant: 0,
  splitFace: false,
  splitTopVariant: 4,
  splitBottomVariant: 5,
  casualArtstyle: false,
  is3d: false,
  replaceColor: defaultReplaceColor,
  makeupEnabled: false,
  makeupOverlays: [],
};

const $ = (selector) => document.querySelector(selector);

const builderView = $("#builderView");
const builderGrid = $("#builderView .builder-grid");
const sceneView = $("#sceneView");
const scenePicker = $("#scenePicker");
const sceneWorkspace = $("#sceneWorkspace");
const scenePreview = $("#scenePreview");
const sceneVerityList = $("#sceneVerityList");
const sceneWorkspaceKicker = $("#sceneWorkspaceKicker");
const scenePickerBackButton = $("#scenePickerBackButton");
const sceneRenderButton = $("#sceneRenderButton");
const sceneNamingView = $("#sceneNamingView");
const sceneNamingImage = $("#sceneNamingImage");
const sceneNameInput = $("#sceneNameInput");
const sceneNamingBackButton = $("#sceneNamingBackButton");
const sceneShareButton = $("#sceneShareButton");
const sceneShareButtonLabel = $("#sceneShareButtonLabel");
const sceneShareNote = $("#sceneShareNote");
const newSceneButton = $("#newSceneButton");
const namingView = $("#namingView");
const previewImage = $("#previewImage");
const previewArtStack = $("#previewArtStack");
const namingImage = $("#namingImage");
const makeupToggle = $("#makeupToggle");
const makeupPanel = $("#makeupPanel");
const makeupOptions = $("#makeupOptions");
const makeupCount = $("#makeupCount");
const makeupLayer = $("#makeupLayer");
const namingMakeupLayer = $("#namingMakeupLayer");
const uploadMakeupButton = $("#uploadMakeupButton");
const makeupUploadInput = document.createElement("input");
makeupUploadInput.type = "file";
makeupUploadInput.accept = "image/*";
makeupUploadInput.hidden = true;
document.body.append(makeupUploadInput);
const threeToggle = $("#threeToggle");
const threePreview = $("#threePreview");
const splitFaceToggle = $("#splitFaceToggle");
const splitFaceControls = $("#splitFaceControls");
const splitTopSelect = $("#splitTopSelect");
const splitBottomSelect = $("#splitBottomSelect");
const variantTray = $("#variantTray");
const colorPicker = $("#colorPicker");
const colorValue = $("#colorValue");
const colorDot = $("#colorDot");
const colorName = $("#colorName");
const casualArtstyleToggle = $("#casualArtstyleToggle");
const uploadFaceButton = $("#uploadFaceButton");
const uploadFaceInput = document.createElement("input");
uploadFaceInput.type = "file";
uploadFaceInput.accept = "image/*";
uploadFaceInput.hidden = true;
document.body.append(uploadFaceInput);
const uploadModal = $("#uploadModal");
const uploadModalClose = $("#uploadModalClose");
const uploadModalBackdrop = $("#uploadModalBackdrop");
const makeupUploadModal = $("#makeupUploadModal");
const makeupUploadModalClose = $("#makeupUploadModalClose");
const makeupUploadModalBackdrop = $("#makeupUploadModalBackdrop");
const continueButton = $("#continueButton");
const backButton = $("#backButton");
const nameInput = $("#nameInput");
const shareButton = $("#shareButton");
const shareButtonLabel = $("#shareButtonLabel");
const shareNote = $("#shareNote");
const toast = $("#toast");
const confettiLayer = $("#confettiLayer");
const themeColorMeta = $("#themeColorMeta");
const themeToggles = document.querySelectorAll(".theme-toggle");
const communityButtons = document.querySelectorAll(".community-button");
const communityView = $("#communityView");
const communityGrid = $("#communityGrid");
const communityStatus = $("#communityStatus");
const communityCount = $("#communityCount");
const competitionButtons = document.querySelectorAll(".competition-button");
const competitionView = $("#competitionView");
const competitionGrid = $("#competitionGrid");
const competitionStatus = $("#competitionStatus");
const competitionCount = $("#competitionCount");
const competitionSubmissionCount = $("#competitionSubmissionCount");
const competitionSubmissionList = $("#competitionSubmissionList");
const competitionEntryToggle = $("#competitionEntryToggle");
const competitionEntryNote = $("#competitionEntryNote");
const competitionIntroModal = $("#competitionIntroModal");
const competitionIntroTitle = $("#competitionIntroTitle");
const competitionIntroClose = $("#competitionIntroClose");
const competitionIntroOpen = $("#competitionIntroOpen");
const competitionIntroBackdrop = $("#competitionIntroBackdrop");
const supportOfferLead = $("#supportOfferLead");
const musicVolume = $("#musicVolume");
const musicVolumeValue = $("#musicVolumeValue");
const chatView = $("#chatView");
const chatKicker = $("#chatKicker");
const chatTitle = $("#chatTitle");
const chatMessages = $("#chatMessages");
const chatForm = $("#chatForm");
const chatInput = $("#chatInput");
const chatSendButton = $("#chatSendButton");
const supportModal = $("#supportModal");
const supportModalClose = $("#supportModalClose");
const supportModalBackdrop = $("#supportModalBackdrop");
const inviteButtons = document.querySelectorAll(".invite-button");
const inviteModal = $("#inviteModal");
const inviteModalClose = $("#inviteModalClose");
const inviteModalBackdrop = $("#inviteModalBackdrop");
const inviteModalNote = $("#inviteModalNote");
const inviteRoster = $("#inviteRoster");
const inviteNotification = $("#inviteNotification");
const inviteNotificationTitle = $("#inviteNotificationTitle");
const acceptInviteButton = $("#acceptInviteButton");
const declineInviteButton = $("#declineInviteButton");
const continueLabel = $("#continueLabel");
const collabChat = $("#collabChat");
const collabChatHeading = collabChat.querySelector(".collab-chat__heading");
const collabChatTitle = $("#collabChatTitle");
const collabChatMessages = $("#collabChatMessages");
const collabChatForm = $("#collabChatForm");
const collabChatInput = $("#collabChatInput");
let activeVerityName = "";
let activeVeritySystemPrompt = "";
let verityPromptPromise = null;
let chatConversation = [];
let previousStage = builderView;
let multiplayerRoom = null;
let multiplayerReady = false;
let activeCollabSession = null;
let pendingInvite = null;
let pendingOutgoingInvite = null;
let outgoingInviteTimeout = 0;
let collabChatDrag = null;
let threeScene = null;
let threeCamera = null;
let threeRenderer = null;
let threeControls = null;
let threeModel = null;
let threeTexture = null;
let threeTextureCanvas = null;
let threeTextureContext = null;
let threeTextureImage = null;
let threeTextureImageSource = "";
let threeTextureSource = "";
let threeTextureRequestToken = 0;
let threeResizeObserver = null;
let threeSpinTimer = 0;
let threeIsInteracting = false;
let threeIsSpinning = true;
let threeSnapshotDataUrl = "";
let splitCompositeSource = "";
let splitRenderToken = 0;
let sceneIndex = -1;
let sceneDraft = null;
let sceneEditingSlot = -1;
let sceneEditLocked = false;
let sceneSnapshotDataUrl = "";
let sceneThreeScene = null;
let sceneThreeCamera = null;
let sceneThreeRenderer = null;
let sceneThreeRoot = null;
let sceneThreeMeshBySlot = [];
let sceneThreeAnimationFrame = 0;
let sceneLoadToken = 0;
const sceneTextureCache = new Map();
let pendingUpload = null;
let pendingMakeupUpload = null;
const recolorCache = new Map();
const makeupRenderCache = new Map();
let makeupRenderToken = 0;

const radioTracks = [
  {
    standard: "uploads/It_s_me__It_s_Verity_-_Horror_Skunx__official_song___tVlKLpxyCBY_.mp3",
    instrumental: "uploads/its_me_its_verity_instrumental.mp3",
  },
  {
    standard: "uploads/The_Verity_Band_-_Be_My_Friend__official_song___anhQ3fC1_hY_.mp3",
    instrumental: "uploads/be_my_friend_instrumental.mp3",
  },
  {
    standard: "uploads/My_Gal__IjB1maCfgK4_.mp3",
    instrumental: "uploads/my_gal_instrumental.mp3",
  },
  {
    standard: "uploads/lord_verity_normal.mp3",
    instrumental: "uploads/lord_verity_instrumental.mp3",
  },
];
let radioTrackQueue = [];
let radioTrackHistory = [];
let radioTrackIndex = -1;
let radioPausedByUser = false;
let instrumentalMode = false;
let radioEffectMode = "normal";
let radioAudioContext = null;
let radioAudioSource = null;
let radioDryGain = null;
let radioReverbGain = null;
let radioConvolver = null;
const competitionEntryMarker = "VERITY_COMPETITION_ENTRY";
const competitionBoostMarker = "VERITY_COMPETITION_BOOST";
const competitionDeleteMarker = "VERITY_COMPETITION_DELETE";
const competitionIntroStorageKey = "verity-maker-support-offer-seen";
const horrifiedUnlockStorageKey = "verity-maker-horrified-unlocked";
const tiktokWatchUrl = "https://www.tiktok.com/@segually/video/7674022084502129942";
const tiktokWatchDuration = 5000;
let tiktokWatchStartedAt = 0;
let tiktokWatchTimer = 0;
let tiktokWatchFocusPollTimer = 0;
let tiktokWatchLeftPage = false;
let tiktokWatchTimeReached = false;
let horrifiedUnlockedForSession = false;
let supportOfferState = "initial";
const competitionEnded = true;
const competitionWinners = [
  {
    place: "First place",
    name: "Eternity",
    username: "TheQueen",
    imageId: "competitionWinnerImageEternity",
    loadingId: "competitionWinnerLoadingEternity",
  },
  {
    place: "Second place",
    name: "Weirdity",
    username: "imgonnagetmyUFO",
    imageId: "competitionWinnerImageWeirdity",
    loadingId: "competitionWinnerLoadingWeirdity",
  },
  {
    place: "Third place",
    name: "Mouthity",
    username: "purplebreeze",
    imageId: "competitionWinnerImageMouthity",
    loadingId: "competitionWinnerLoadingMouthity",
  },
];
let competitionViewer = null;
let competitionEntries = [];
let lastSharedVariant = null;
const competitionBusyEntries = new Set();

function randomizeRadioQueue() {
  radioTrackQueue = radioTracks.map((_, index) => index);
  for (let index = radioTrackQueue.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [radioTrackQueue[index], radioTrackQueue[randomIndex]] = [radioTrackQueue[randomIndex], radioTrackQueue[index]];
  }
  if (radioTrackQueue.length > 1 && radioTrackQueue[0] === radioTrackIndex) {
    [radioTrackQueue[0], radioTrackQueue[1]] = [radioTrackQueue[1], radioTrackQueue[0]];
  }
}

function chooseRandomRadioTrack() {
  if (radioTrackQueue.length === 0) randomizeRadioQueue();
  if (radioTrackIndex !== -1) radioTrackHistory.push(radioTrackIndex);
  radioTrackIndex = radioTrackQueue.shift();
  return getCurrentRadioSource();
}

function getCurrentRadioSource() {
  const track = radioTracks[radioTrackIndex];
  return track[instrumentalMode ? "instrumental" : "standard"];
}

const radioAudio = new Audio(chooseRandomRadioTrack());
const radioPrevious = $("#radioPrevious");
const radioPlayPause = $("#radioPlayPause");
const radioNext = $("#radioNext");
const instrumentalToggle = $("#instrumentalToggle");
const slowedReverbToggle = $("#slowedReverbToggle");
const spedUpToggle = $("#spedUpToggle");

radioAudio.preload = "auto";
radioAudio.volume = Number(musicVolume.value) / 100;

function createRadioImpulseResponse(context) {
  const duration = 2.8;
  const decay = 2.7;
  const length = Math.floor(context.sampleRate * duration);
  const impulse = context.createBuffer(2, length, context.sampleRate);

  for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < length; index += 1) {
      const fade = Math.pow(1 - index / length, decay);
      data[index] = (Math.random() * 2 - 1) * fade;
    }
  }
  return impulse;
}

function ensureRadioAudioGraph() {
  if (radioAudioContext || !("AudioContext" in window || "webkitAudioContext" in window)) {
    return radioAudioContext;
  }

  try {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    radioAudioContext = new AudioContextConstructor();
    radioAudioSource = radioAudioContext.createMediaElementSource(radioAudio);
    radioDryGain = radioAudioContext.createGain();
    radioReverbGain = radioAudioContext.createGain();
    radioConvolver = radioAudioContext.createConvolver();
    radioConvolver.buffer = createRadioImpulseResponse(radioAudioContext);

    radioAudioSource.connect(radioDryGain);
    radioDryGain.connect(radioAudioContext.destination);
    radioAudioSource.connect(radioConvolver);
    radioConvolver.connect(radioReverbGain);
    radioReverbGain.connect(radioAudioContext.destination);
    applyRadioEffect();
  } catch (error) {
    console.warn("Verity Radio effects could not start.", error);
    radioAudioContext = null;
  }
  return radioAudioContext;
}

function setRadioPitchBehavior(shouldChangePitch) {
  // Different browsers use different spellings for this media property.
  ["preservesPitch", "mozPreservesPitch", "webkitPreservesPitch"].forEach((property) => {
    if (property in radioAudio) radioAudio[property] = !shouldChangePitch;
  });
}

function applyRadioEffect() {
  const isSlowed = radioEffectMode === "slowed";
  const isSpedUp = radioEffectMode === "sped";
  radioAudio.playbackRate = isSlowed ? 0.76 : isSpedUp ? 1.28 : 1;
  setRadioPitchBehavior(isSlowed || isSpedUp);

  if (radioDryGain && radioReverbGain) {
    radioDryGain.gain.value = isSlowed ? 0.78 : 1;
    radioReverbGain.gain.value = isSlowed ? 0.34 : 0;
  }
}

function updateRadioEffectUI() {
  const isSlowed = radioEffectMode === "slowed";
  const isSpedUp = radioEffectMode === "sped";
  slowedReverbToggle.classList.toggle("is-active", isSlowed);
  slowedReverbToggle.setAttribute("aria-checked", String(isSlowed));
  slowedReverbToggle.setAttribute(
    "aria-label",
    isSlowed ? "Switch off slowed and reverb mode" : "Switch to slowed and reverb mode",
  );
  spedUpToggle.classList.toggle("is-active", isSpedUp);
  spedUpToggle.setAttribute("aria-checked", String(isSpedUp));
  spedUpToggle.setAttribute(
    "aria-label",
    isSpedUp ? "Switch off sped up and pitched up mode" : "Switch to sped up and pitched up mode",
  );
}

function startVerityRadio() {
  if (radioPausedByUser || !radioAudio.paused) return;

  ensureRadioAudioGraph()?.resume()?.catch((error) => {
    if (error.name !== "NotAllowedError") console.warn("Verity Radio audio context could not resume.", error);
  });
  radioAudio.play().catch((error) => {
    // Autoplay can be rejected until the visitor interacts with the page.
    if (error.name !== "NotAllowedError") console.warn("Verity Radio could not start.", error);
  });
}

radioAudio.addEventListener("play", () => {
  radioPlayPause.innerHTML = "&#10074;&#10074;";
  radioPlayPause.setAttribute("aria-label", "Pause radio");
  radioPlayPause.title = "Pause radio";
});
radioAudio.addEventListener("pause", () => {
  radioPlayPause.innerHTML = "&#9654;";
  radioPlayPause.setAttribute("aria-label", "Play radio");
  radioPlayPause.title = "Play radio";
});

radioPlayPause.addEventListener("click", () => {
  if (radioPausedByUser || radioAudio.paused) {
    radioPausedByUser = false;
    startVerityRadio();
  } else {
    radioPausedByUser = true;
    radioAudio.pause();
  }
});

radioPrevious.addEventListener("click", () => {
  if (radioTrackHistory.length) {
    radioTrackQueue.unshift(radioTrackIndex);
    radioTrackIndex = radioTrackHistory.pop();
    radioAudio.src = getCurrentRadioSource();
    applyRadioEffect();
  } else {
    radioAudio.currentTime = 0;
  }
  startVerityRadio();
});

radioNext.addEventListener("click", () => {
  radioAudio.src = chooseRandomRadioTrack();
  applyRadioEffect();
  startVerityRadio();
});

radioAudio.addEventListener("ended", () => {
  radioAudio.src = chooseRandomRadioTrack();
  applyRadioEffect();
  startVerityRadio();
});

function setInstrumentalMode(isEnabled) {
  const shouldResume = !radioAudio.paused && !radioAudio.ended;

  instrumentalMode = isEnabled;
  instrumentalToggle.classList.toggle("is-active", isEnabled);
  instrumentalToggle.setAttribute("aria-checked", String(isEnabled));
  instrumentalToggle.setAttribute(
    "aria-label",
    isEnabled ? "Switch to original tracks" : "Switch to instrumental tracks",
  );
  radioAudio.src = getCurrentRadioSource();
  applyRadioEffect();

  if (shouldResume) {
    radioAudio.play().catch((error) => {
      if (error.name !== "NotAllowedError") console.warn("Verity Radio could not resume.", error);
    });
  }
}

instrumentalToggle.addEventListener("click", () => {
  setInstrumentalMode(!instrumentalMode);
});

function setRadioEffectMode(mode) {
  radioEffectMode = radioEffectMode === mode ? "normal" : mode;
  updateRadioEffectUI();
  ensureRadioAudioGraph()?.resume()?.catch((error) => {
    if (error.name !== "NotAllowedError") console.warn("Verity Radio audio context could not resume.", error);
  });
  applyRadioEffect();
}

slowedReverbToggle.addEventListener("click", () => {
  setRadioEffectMode("slowed");
});

spedUpToggle.addEventListener("click", () => {
  setRadioEffectMode("sped");
});

musicVolume.addEventListener("input", () => {
  const volume = Number(musicVolume.value);
  radioAudio.volume = volume / 100;
  musicVolumeValue.value = `${volume}%`;
});

window.addEventListener("focus", startVerityRadio);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") startVerityRadio();
});
["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
  window.addEventListener(eventName, startVerityRadio, { passive: true });
});
window.setTimeout(startVerityRadio, 0);
updateRadioEffectUI();

function resizeThreePreview() {
  if (!threeRenderer || !threeCamera || !threePreview) return;
  const width = Math.max(1, threePreview.clientWidth);
  const height = Math.max(1, threePreview.clientHeight);
  threeRenderer.setSize(width, height, false);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  threeCamera.aspect = width / height;
  threeCamera.updateProjectionMatrix();
}

function applyThreeTextureToModel() {
  if (!threeModel || !threeTexture) return;
  threeModel.traverse((object) => {
    if (!object.isMesh) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      if (!material) return;
      material.map = threeTexture;
      if (material.color) material.color.set(0xffffff);
      material.transparent = true;
      material.alphaTest = 0.02;
      material.needsUpdate = true;
    });
    object.castShadow = true;
    object.receiveShadow = true;
  });
}

function redrawThreeTexture() {
  if (!threeTextureCanvas || !threeTextureContext || !threeTextureImage?.complete) return;
  const size = threeTextureCanvas.width;
  threeTextureContext.clearRect(0, 0, size, size);
  threeTextureContext.filter = "none";
  threeTextureContext.drawImage(threeTextureImage, 0, 0, size, size);
  threeTextureContext.filter = "none";
  threeTexture.needsUpdate = true;
  applyThreeTextureToModel();
}

async function getCurrentThreeTextureSource() {
  const source = state.splitFace
    ? await createSplitFaceSource()
    : getVariantSource(variants[state.activeVariant]);
  return getRecoloredSource(source);
}

async function updateThreeTexture() {
  if (!threeTextureCanvas || !threeTexture) return;
  const requestToken = ++threeTextureRequestToken;
  let source;
  try {
    source = await getCurrentThreeTextureSource();
  } catch (error) {
    console.warn("The selected 3D Verity texture could not be prepared.", error);
    return;
  }
  if (requestToken !== threeTextureRequestToken) return;
  if (threeTextureSource === source && threeTextureImage) {
    redrawThreeTexture();
    return;
  }
  threeTextureSource = source;
  const image = new Image();
  image.onload = () => {
    if (threeTextureSource !== source) return;
    threeTextureImage = image;
    threeTextureImageSource = source;
    redrawThreeTexture();
  };
  image.onerror = () => console.warn("The selected 3D Verity texture could not be loaded.");
  image.src = source;
}

function captureThreeSnapshot() {
  if (!state.is3d) return true;
  if (!threeRenderer || !threeModel) {
    showToast("The 3D model is still loading. Try Continue again in a moment.");
    return false;
  }
  threeIsInteracting = true;
  threeIsSpinning = false;
  window.clearTimeout(threeSpinTimer);
  if (threeControls) threeControls.enabled = false;
  threeControls?.update();
  threeRenderer.render(threeScene, threeCamera);
  threeSnapshotDataUrl = threeRenderer.domElement.toDataURL("image/png");
  namingImage.src = threeSnapshotDataUrl;
  namingImage.style.filter = "none";
  return true;
}

function pauseThreeSpin() {
  threeIsInteracting = true;
  threeIsSpinning = false;
  window.clearTimeout(threeSpinTimer);
}

function restartThreeSpinAfterInactivity() {
  window.clearTimeout(threeSpinTimer);
  threeSpinTimer = window.setTimeout(() => {
    if (!threeIsInteracting) threeIsSpinning = true;
  }, 5000);
}

function finishThreeInteraction() {
  threeIsInteracting = false;
  restartThreeSpinAfterInactivity();
}

function setThreePreviewVisibility() {
  previewArtStack.classList.toggle("is-hidden", state.is3d);
  threePreview.classList.toggle("is-hidden", !state.is3d);
  if (state.is3d) {
    resizeThreePreview();
    updateThreeTexture();
  }
}

function updateThreeToggleUI() {
  threeToggle.classList.toggle("is-active", state.is3d);
  threeToggle.setAttribute("aria-checked", String(state.is3d));
  threeToggle.setAttribute(
    "aria-label",
    state.is3d ? "Use original 2D art" : "Use 3D Model",
  );
}

function updateCasualArtstyleUI() {
  casualArtstyleToggle.classList.toggle("is-active", state.casualArtstyle);
  casualArtstyleToggle.setAttribute("aria-checked", String(state.casualArtstyle));
  casualArtstyleToggle.setAttribute(
    "aria-label",
    state.casualArtstyle ? "Use original artstyle" : "Use Casual Artstyle",
  );
}

function isMonsterVariant(variant) {
  return variant?.recolorMode === "monster-hsv";
}

function isMonsterBaseSelected() {
  return isMonsterVariant(variants[state.activeVariant]);
}

function enforceActiveBaseCapabilities() {
  if (isMonsterVariant(variants[state.splitTopVariant])) state.splitTopVariant = 4;
  if (isMonsterVariant(variants[state.splitBottomVariant])) state.splitBottomVariant = 5;
  if (!isMonsterBaseSelected()) return;
  state.casualArtstyle = false;
  state.is3d = false;
  state.makeupEnabled = false;
  state.splitFace = false;
}

function updateBaseCapabilityUI() {
  const isMonster = isMonsterBaseSelected();
  const unavailableLabel = isMonster
    ? "Unavailable for Monster base; Monster supports recoloring only"
    : "";

  casualArtstyleToggle.disabled = sceneEditLocked || isMonster;
  threeToggle.disabled = sceneEditLocked || isMonster || threePreview.dataset.error === "true";
  makeupToggle.disabled = sceneEditLocked || isMonster;
  splitFaceToggle.disabled = isMonster;

  [casualArtstyleToggle, threeToggle, makeupToggle, splitFaceToggle].forEach((toggle) => {
    toggle.setAttribute("aria-disabled", String(toggle.disabled));
    if (unavailableLabel && isMonster) toggle.title = unavailableLabel;
    else toggle.removeAttribute("title");
  });
}

function initializeThreePreview() {
  if (!threePreview) return;
  try {
    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
    threeCamera.position.set(0.15, 0.1, 4.6);
    threeRenderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    threeRenderer.outputColorSpace = THREE.SRGBColorSpace;
    threeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    threeRenderer.toneMappingExposure = 1.15;
    threeRenderer.shadowMap.enabled = true;
    threeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    threePreview.appendChild(threeRenderer.domElement);

    const hemisphere = new THREE.HemisphereLight(0xffffff, 0x7b6d5f, 2.2);
    threeScene.add(hemisphere);
    const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
    keyLight.position.set(2.8, 4.5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    threeScene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xffd6a0, 1.5);
    fillLight.position.set(-3, 1.4, 2);
    threeScene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xa7c9ff, 2);
    rimLight.position.set(1, 2.5, -4);
    threeScene.add(rimLight);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(1.18, 64),
      new THREE.MeshStandardMaterial({
        color: 0x111111,
        transparent: true,
        opacity: 0.12,
        roughness: 0.8,
      }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.12;
    ground.receiveShadow = true;
    threeScene.add(ground);

    threeTextureCanvas = document.createElement("canvas");
    threeTextureCanvas.width = 1024;
    threeTextureCanvas.height = 1024;
    threeTextureContext = threeTextureCanvas.getContext("2d");
    threeTexture = new THREE.CanvasTexture(threeTextureCanvas);
    threeTexture.colorSpace = THREE.SRGBColorSpace;
    threeTexture.anisotropy = threeRenderer.capabilities.getMaxAnisotropy();

    threeControls = new OrbitControls(threeCamera, threeRenderer.domElement);
    threeControls.enableDamping = true;
    threeControls.enablePan = false;
    threeControls.minDistance = 1.35;
    threeControls.maxDistance = 9;
    threeControls.rotateSpeed = 0.45;
    threeControls.zoomSpeed = 0.65;
    threeControls.addEventListener("start", pauseThreeSpin);
    threeControls.addEventListener("end", finishThreeInteraction);
    threePreview.addEventListener("pointerdown", pauseThreeSpin);
    threePreview.addEventListener("pointerup", finishThreeInteraction);
    threePreview.addEventListener("pointercancel", finishThreeInteraction);
    window.addEventListener("resize", resizeThreePreview);

    if (typeof ResizeObserver === "function") {
      threeResizeObserver = new ResizeObserver(resizeThreePreview);
      threeResizeObserver.observe(threePreview);
    }
    resizeThreePreview();

    const loader = new FBXLoader();
    loader.load(
      "uploads/verity.fbx",
      (model) => {
        threePreview.dataset.ready = "true";
        threeModel = model;
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(2.15 / maxDimension);
        model.position.sub(center.multiplyScalar(model.scale.x));
        model.rotation.y = Math.PI;
        threeScene.add(model);
        applyThreeTextureToModel();
        updateThreeTexture();
      },
      undefined,
      (error) => {
        console.error("The Verity 3D model could not be loaded.", error);
        threePreview.dataset.error = "true";
        threeToggle.disabled = true;
      },
    );

    const render = () => {
      window.requestAnimationFrame(render);
      if (threeModel && state.is3d && threeIsSpinning) threeModel.rotation.y += 0.00045;
      threeControls.update();
      threeRenderer.render(threeScene, threeCamera);
    };
    render();
  } catch (error) {
    console.error("The 3D preview could not start.", error);
    threePreview.dataset.error = "true";
    threeToggle.disabled = true;
  }
}

const veritySceneFiles = [
  "uploads/Verity_Scene_1.fbx",
  "uploads/Verity_Scene_2.fbx",
];
const sceneAspectRatio = 16 / 9;
const sceneOutputWidth = 1920;
const sceneOutputHeight = 1080;
const sceneRuntimeScale = 0.01;

function createSceneDraft(index) {
  return {
    index,
    slots: [null, null, null],
  };
}

function sceneTextureUrlForSlot(slot) {
  return sceneDraft?.slots?.[slot]?.textureUrl || variants[0].src;
}

function resizeScenePreview() {
  if (!sceneThreeRenderer || !sceneThreeCamera || !scenePreview) return;
  const width = Math.max(1, scenePreview.clientWidth);
  const height = Math.max(1, Math.round(width / sceneAspectRatio));
  sceneThreeRenderer.setSize(width, height, false);
  sceneThreeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  sceneThreeCamera.aspect = sceneAspectRatio;
  sceneThreeCamera.updateProjectionMatrix();
}

function applyTextureToSceneObject(object, texture) {
  if (!object || !texture) return;
  object.traverse((child) => {
    if (!child.isMesh) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      if (!material) return;
      material.map = texture;
      if (material.color) material.color.set(0xffffff);
      material.transparent = true;
      material.alphaTest = 0.02;
      material.needsUpdate = true;
    });
    child.castShadow = true;
    child.receiveShadow = true;
  });
}

function loadSceneSlotTexture(slot) {
  const object = sceneThreeMeshBySlot[slot];
  if (!object) return;
  const source = sceneTextureUrlForSlot(slot);
  const cached = sceneTextureCache.get(source);
  if (cached) {
    applyTextureToSceneObject(object, cached);
    return;
  }
  const loader = new THREE.TextureLoader();
  loader.load(
    source,
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = sceneThreeRenderer?.capabilities.getMaxAnisotropy?.() || 1;
      sceneTextureCache.set(source, texture);
      applyTextureToSceneObject(object, texture);
    },
    undefined,
    (error) => console.warn(`Scene texture ${slot + 1} could not be loaded.`, error),
  );
}

function loadAllSceneSlotTextures() {
  for (let slot = 0; slot < 3; slot += 1) loadSceneSlotTexture(slot);
}

function removeImportedSceneLights(root) {
  const importedLights = [];
  root.traverse((object) => {
    const namedLightObject = !object.isMesh &&
      /(light|pointlight|spotlight|directional|area)/i.test(`${object.name} ${object.type}`);
    if (object.isLight || namedLightObject) importedLights.push(object);
  });
  importedLights.forEach((light) => light.parent?.remove(light));
}

function sceneCameraFromExport(root) {
  const exportedCamera = root.getObjectByName("CAM");
  const verityObjects = sceneThreeMeshBySlot.filter(Boolean);
  const combinedBounds = new THREE.Box3();
  const target = new THREE.Vector3();
  let centeredObjects = 0;
  verityObjects.forEach((object) => {
    const objectBounds = new THREE.Box3().setFromObject(object);
    if (objectBounds.isEmpty()) return;
    combinedBounds.union(objectBounds);
    target.add(objectBounds.getCenter(new THREE.Vector3()));
    centeredObjects += 1;
  });
  if (centeredObjects > 0) {
    target.multiplyScalar(1 / centeredObjects);
  } else {
    combinedBounds.setFromObject(root);
    combinedBounds.getCenter(target);
  }
  sceneThreeCamera.position.set(0, 1.2, 6);

  if (exportedCamera) {
    root.updateMatrixWorld(true);
    exportedCamera.getWorldPosition(sceneThreeCamera.position);
  }
  sceneThreeCamera.filmGauge = 35;
  sceneThreeCamera.setFocalLength(55);
  sceneThreeCamera.aspect = sceneAspectRatio;
  sceneThreeCamera.near = 0.01;
  sceneThreeCamera.far = 1000;
  sceneThreeCamera.updateProjectionMatrix();

  const cameraOffset = sceneThreeCamera.position.clone().sub(target);
  const cameraDirection = cameraOffset.lengthSq() > 0
    ? cameraOffset.normalize()
    : new THREE.Vector3(0, 0, 1);
  const combinedSphere = combinedBounds.getBoundingSphere(new THREE.Sphere());
  const halfVerticalFov = THREE.MathUtils.degToRad(sceneThreeCamera.fov / 2);
  const halfHorizontalFov = Math.atan(Math.tan(halfVerticalFov) * sceneAspectRatio);
  const limitingFov = Math.min(halfVerticalFov, halfHorizontalFov);
  const fitDistance = combinedSphere.radius > 0
    ? (combinedSphere.radius * 1.2) / Math.tan(limitingFov)
    : 0;
  const currentDistance = sceneThreeCamera.position.distanceTo(target);
  sceneThreeCamera.position.copy(
    target.clone().add(cameraDirection.multiplyScalar(Math.max(currentDistance, fitDistance))),
  );
  sceneThreeCamera.lookAt(target);
}

function renderSceneFrame() {
  if (sceneThreeRenderer && sceneThreeScene && sceneThreeCamera) {
    sceneThreeRenderer.render(sceneThreeScene, sceneThreeCamera);
  }
}

function initializeSceneRenderer() {
  if (sceneThreeRenderer || !scenePreview) return;
  sceneThreeScene = new THREE.Scene();
  sceneThreeCamera = new THREE.PerspectiveCamera(35, sceneAspectRatio, 0.01, 1000);
  sceneThreeRenderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  sceneThreeRenderer.outputColorSpace = THREE.SRGBColorSpace;
  sceneThreeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  sceneThreeRenderer.toneMappingExposure = 1.1;
  sceneThreeRenderer.shadowMap.enabled = true;
  sceneThreeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scenePreview.appendChild(sceneThreeRenderer.domElement);

  sceneThreeScene.add(new THREE.HemisphereLight(0xffffff, 0x756a61, 2.4));
  const keyLight = new THREE.DirectionalLight(0xffffff, 4);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  sceneThreeScene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xffd5aa, 1.5);
  fillLight.position.set(-4, 2, 2);
  sceneThreeScene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xaacaff, 1.8);
  rimLight.position.set(2, 4, -5);
  sceneThreeScene.add(rimLight);

  window.addEventListener("resize", resizeScenePreview);
  resizeScenePreview();

  const render = () => {
    sceneThreeAnimationFrame = window.requestAnimationFrame(render);
    renderSceneFrame();
  };
  render();
}

function renderSceneVerityList() {
  if (!sceneDraft) {
    sceneVerityList.innerHTML = "";
    sceneRenderButton.disabled = true;
    return;
  }
  sceneVerityList.innerHTML = sceneDraft.slots.map((slot, index) => `
    <div class="scene-verity-card">
      <span class="scene-verity-card__number">${index + 1}</span>
      <div class="scene-verity-card__info">
        <div class="scene-verity-card__name">Verity ${index + 1}</div>
        <div class="scene-verity-card__status">${slot ? "Texture ready" : "Needs a Verity"}</div>
      </div>
      <button class="scene-verity-card__edit" type="button" data-edit-scene-slot="${index}">
        ${slot ? "Edit again" : "Edit"}
      </button>
    </div>
  `).join("");
  sceneVerityList.querySelectorAll("[data-edit-scene-slot]").forEach((button) => {
    button.addEventListener("click", () => startSceneVerityEdit(Number(button.dataset.editSceneSlot)));
  });
  sceneRenderButton.disabled = !sceneDraft.slots.every(Boolean) || !sceneThreeRoot;
}

function loadSceneModel(index) {
  initializeSceneRenderer();
  scenePreview.dataset.loading = "true";
  scenePreview.removeAttribute("data-error");
  const token = ++sceneLoadToken;
  sceneThreeMeshBySlot = [];
  if (sceneThreeRoot) sceneThreeScene.remove(sceneThreeRoot);
  sceneThreeRoot = null;
  const loader = new FBXLoader();
  loader.load(
    veritySceneFiles[index],
    (root) => {
      if (token !== sceneLoadToken) return;
      scenePreview.removeAttribute("data-loading");
      sceneThreeRoot = root;
      removeImportedSceneLights(sceneThreeRoot);
      sceneThreeRoot.scale.setScalar(sceneRuntimeScale);
      sceneThreeScene.add(root);
      root.updateMatrixWorld(true);
      sceneThreeMeshBySlot = [1, 2, 3].map((number) => root.getObjectByName(`Verity_${number}`));
      sceneCameraFromExport(root);
      loadAllSceneSlotTextures();
      renderSceneVerityList();
      renderSceneFrame();
    },
    undefined,
    (error) => {
      if (token !== sceneLoadToken) return;
      console.error("The Verity scene could not be loaded.", error);
      scenePreview.removeAttribute("data-loading");
      scenePreview.dataset.error = "true";
      renderSceneVerityList();
    },
  );
}

function showSceneWorkspace() {
  builderView.classList.add("is-hidden");
  namingView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  sceneView.classList.remove("is-hidden");
  scenePicker.classList.add("is-hidden");
  sceneWorkspace.classList.remove("is-hidden");
  scenePickerBackButton.classList.remove("is-hidden");
  setCommunityButtonState(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchToScene() {
  if (activeCollabSession) {
    showToast("Finish your create-together Verity before starting a scene.");
    return;
  }
  sceneIndex = -1;
  sceneDraft = null;
  sceneEditingSlot = -1;
  sceneSnapshotDataUrl = "";
  continueLabel.textContent = "Continue";
  setSceneEditLocks(false);
  scenePicker.classList.remove("is-hidden");
  sceneWorkspace.classList.add("is-hidden");
  scenePickerBackButton.classList.add("is-hidden");
  builderView.classList.add("is-hidden");
  namingView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  sceneView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function chooseScene(index) {
  sceneIndex = index;
  sceneDraft = createSceneDraft(index);
  sceneWorkspaceKicker.textContent = `Verity Scene ${index + 1}`;
  renderSceneVerityList();
  showSceneWorkspace();
  loadSceneModel(index);
}

function returnToScenePicker() {
  sceneLoadToken += 1;
  sceneIndex = -1;
  sceneDraft = null;
  sceneEditingSlot = -1;
  sceneSnapshotDataUrl = "";
  continueLabel.textContent = "Continue";
  scenePicker.classList.remove("is-hidden");
  sceneWorkspace.classList.add("is-hidden");
  scenePickerBackButton.classList.add("is-hidden");
  scenePreview.removeAttribute("data-loading");
  setSceneEditLocks(false);
}

function setSceneEditLocks(isLocked) {
  sceneEditLocked = isLocked;
  if (isLocked) {
    casualArtstyleToggle.classList.remove("is-active");
    casualArtstyleToggle.setAttribute("aria-checked", "false");
    state.makeupEnabled = false;
    updateMakeupUI();
    threeToggle.classList.add("is-active");
    threeToggle.setAttribute("aria-checked", "true");
  }
  updateBaseCapabilityUI();
}

function startSceneVerityEdit(slot) {
  if (!sceneDraft || !sceneThreeMeshBySlot[slot]) {
    showToast("This scene is still loading.");
    return;
  }
  if (isMonsterBaseSelected()) {
    showToast("Monster base only supports recoloring and cannot be used in a 3D scene.");
    return;
  }
  sceneEditingSlot = slot;
  threeSnapshotDataUrl = "";
  setThreeMode(true, false);
  setSceneEditLocks(true);
  builderView.classList.remove("is-hidden");
  namingView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  setCommunityButtonState(false);
  continueLabel.textContent = `Use Verity ${slot + 1}`;
  continueButton.classList.remove("is-collab-continue");
  continueButton.removeAttribute("role");
  continueButton.removeAttribute("aria-checked");
  updateShareAvailability();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast(`Create the Verity for scene slot ${slot + 1}.`);
}

async function waitForCurrentThreeTexture() {
  let expectedSource;
  try {
    expectedSource = await getCurrentThreeTextureSource();
  } catch {
    return false;
  }
  updateThreeTexture();
  const deadline = Date.now() + 3000;
  while (Date.now() < deadline) {
    if (threeTextureImage?.complete && threeTextureImageSource === expectedSource) return true;
    await new Promise((resolve) => window.setTimeout(resolve, 50));
  }
  return false;
}

async function completeSceneVerityEdit() {
  if (sceneEditingSlot < 0 || !sceneDraft) return false;
  if (!threeTextureCanvas || !(await waitForCurrentThreeTexture())) {
    showToast("The Verity texture is still loading. Try Continue again in a moment.");
    return false;
  }
  sceneDraft.slots[sceneEditingSlot] = {
    textureUrl: threeTextureCanvas.toDataURL("image/png"),
    replaceColor: state.replaceColor,
  };
  const completedSlot = sceneEditingSlot;
  sceneEditingSlot = -1;
  threeSnapshotDataUrl = "";
  continueLabel.textContent = "Continue";
  setSceneEditLocks(false);
  sceneView.classList.remove("is-hidden");
  builderView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  scenePicker.classList.add("is-hidden");
  sceneWorkspace.classList.remove("is-hidden");
  scenePickerBackButton.classList.remove("is-hidden");
  loadSceneSlotTexture(completedSlot);
  renderSceneVerityList();
  showToast(`Verity ${completedSlot + 1} added to the scene.`);
  return true;
}

function renderScene() {
  if (!sceneDraft?.slots.every(Boolean) || !sceneThreeRoot || !sceneThreeRenderer) {
    showToast("Edit all three Verities before rendering the scene.");
    return;
  }
  sceneThreeRenderer.setPixelRatio(1);
  sceneThreeRenderer.setSize(sceneOutputWidth, sceneOutputHeight, false);
  sceneThreeCamera.aspect = sceneAspectRatio;
  sceneThreeCamera.updateProjectionMatrix();
  renderSceneFrame();
  sceneSnapshotDataUrl = sceneThreeRenderer.domElement.toDataURL("image/png");
  resizeScenePreview();
  sceneNamingImage.src = sceneSnapshotDataUrl;
  sceneNameInput.value = "";
  sceneShareButton.disabled = true;
  sceneShareButtonLabel.textContent = "Share scene";
  sceneShareNote.textContent = "Your scene will be posted to the comments with its image.";
  sceneView.classList.add("is-hidden");
  sceneNamingView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
  sceneNameInput.focus();
}

function colorEmoji(color) {
  const hue = rgbToHsl(hexToRgb(color)).h * 360;
  if (hue < 15 || hue >= 335) return "❤️";
  if (hue < 45) return "🧡";
  if (hue < 70) return "💛";
  if (hue < 160) return "💚";
  if (hue < 255) return "💙";
  if (hue < 290) return "💜";
  return "🩷";
}

async function shareScene() {
  const name = sceneNameInput.value.trim();
  if (!name || sceneShareButton.disabled || !sceneSnapshotDataUrl || !sceneDraft) return;
  sceneShareButton.disabled = true;
  sceneShareButtonLabel.textContent = "Preparing…";
  sceneShareNote.textContent = "Sending your scene to the comments…";
  try {
    const imageBlob = await (await fetch(sceneSnapshotDataUrl)).blob();
    const imageFile = new File([imageBlob], "my-verity-scene.png", { type: "image/png" });
    const imageUrl = await window.websim.upload(imageFile);
    const hearts = sceneDraft.slots.map((slot) => colorEmoji(slot.replaceColor || defaultReplaceColor)).join("");
    const caption = `I made my own verity scene! it's called "${name}"! ${hearts}`;
    const result = await window.websim.postComment({
      content: caption,
      images: [imageUrl],
    });
    if (result?.error) throw new Error(result.error);
    if (!result?.comment) throw new Error("Your scene has not been posted yet.");
    sceneShareButtonLabel.textContent = "Shared ✓";
    sceneShareNote.textContent = "Posted! Your Verity scene is now in the comments.";
    showToast("Your Verity scene is in the comments.");
  } catch (error) {
    console.error(error);
    sceneShareButton.disabled = false;
    sceneShareButtonLabel.textContent = "Share scene";
    sceneShareNote.textContent = "Your scene will be posted to the comments with its image.";
    showToast(error.message || "We couldn't share your scene. Try again.");
  }
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggles.forEach((toggle) => {
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.querySelector(".theme-toggle__icon").textContent = isDark ? "☀" : "☾";
    toggle.querySelector(".theme-toggle__label").textContent = isDark ? "Light" : "Dark";
  });
  themeColorMeta?.setAttribute("content", isDark ? "#171717" : "#ffffff");
}

function initializeTheme() {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("verity-maker-theme");
  } catch {
    // Storage may be unavailable in a privacy-restricted browser.
  }
  const theme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
      ? "dark"
      : "light";
  setTheme(theme);
}

function hexToRgb(hex) {
  const normalized = String(hex).replace("#", "");
  const value = normalized.length === 3
    ? normalized.split("").map((part) => part + part).join("")
    : normalized.padEnd(6, "0").slice(0, 6);
  return {
    r: Number.parseInt(value.slice(0, 2), 16) / 255,
    g: Number.parseInt(value.slice(2, 4), 16) / 255,
    b: Number.parseInt(value.slice(4, 6), 16) / 255,
  };
}

function rgbToHsl({ r, g, b }) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const chroma = max - min;
  if (chroma === 0) return { h: 0, s: 0, l: lightness };
  const saturation = chroma / (1 - Math.abs(2 * lightness - 1));
  let hue;
  if (max === r) hue = ((g - b) / chroma) % 6;
  else if (max === g) hue = (b - r) / chroma + 2;
  else hue = (r - g) / chroma + 4;
  return {
    h: (hue / 6 + 1) % 1,
    s: saturation,
    l: lightness,
  };
}

function rgbToHsv({ r, g, b }) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const value = max;
  const chroma = max - min;
  if (chroma === 0) return { h: 0, s: 0, v: value };

  let hue;
  if (max === r) hue = ((g - b) / chroma) % 6;
  else if (max === g) hue = (b - r) / chroma + 2;
  else hue = (r - g) / chroma + 4;

  return {
    h: (hue / 6 + 1) % 1,
    s: chroma / max,
    v: value,
  };
}

function hsvToRgb(h, s, v) {
  if (s === 0) return { r: v, g: v, b: v };
  const hue = ((h % 1) + 1) % 1;
  const scaledHue = hue * 6;
  const sector = Math.floor(scaledHue);
  const fraction = scaledHue - sector;
  const p = v * (1 - s);
  const q = v * (1 - s * fraction);
  const t = v * (1 - s * (1 - fraction));

  switch (sector % 6) {
    case 0: return { r: v, g: t, b: p };
    case 1: return { r: q, g: v, b: p };
    case 2: return { r: p, g: v, b: t };
    case 3: return { r: p, g: q, b: v };
    case 4: return { r: t, g: p, b: v };
    default: return { r: v, g: p, b: q };
  }
}

function hslToRgb(h, s, l) {
  if (s === 0) return { r: l, g: l, b: l };
  const hueToRgb = (p, q, t) => {
    let adjusted = t;
    if (adjusted < 0) adjusted += 1;
    if (adjusted > 1) adjusted -= 1;
    if (adjusted < 1 / 6) return p + (q - p) * 6 * adjusted;
    if (adjusted < 1 / 2) return q;
    if (adjusted < 2 / 3) return p + (q - p) * (2 / 3 - adjusted) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: hueToRgb(p, q, h + 1 / 3),
    g: hueToRgb(p, q, h),
    b: hueToRgb(p, q, h - 1 / 3),
  };
}

function monsterColorProfile(data) {
  const histogram = new Array(48).fill(0);
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 20) continue;
    const hsv = rgbToHsv({
      r: data[index] / 255,
      g: data[index + 1] / 255,
      b: data[index + 2] / 255,
    });
    if (hsv.s < 0.08 || hsv.v < 0.08) continue;
    histogram[Math.min(47, Math.floor(hsv.h * 48))] += hsv.s * (0.25 + hsv.v);
  }

  let dominantBin = 0;
  histogram.forEach((weight, index) => {
    if (weight > histogram[dominantBin]) dominantBin = index;
  });
  const dominantHue = (dominantBin + 0.5) / 48;

  let saturationTotal = 0;
  let valueTotal = 0;
  let totalWeight = 0;
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 20) continue;
    const hsv = rgbToHsv({
      r: data[index] / 255,
      g: data[index + 1] / 255,
      b: data[index + 2] / 255,
    });
    if (hsv.s < 0.08 || hsv.v < 0.08 || hueDistance(hsv.h, dominantHue) > 0.16) continue;
    const weight = hsv.s * (0.25 + hsv.v);
    saturationTotal += hsv.s * weight;
    valueTotal += hsv.v * weight;
    totalWeight += weight;
  }

  return {
    hue: dominantHue,
    saturation: totalWeight ? saturationTotal / totalWeight : 0.42,
    value: totalWeight ? valueTotal / totalWeight : 0.72,
  };
}

function isMonsterSource(source) {
  return variants.some((variant) => variant.recolorMode === "monster-hsv" && getVariantSource(variant) === source);
}

function recolorMonsterPixels(imageData, target, profile) {
  const pixels = imageData.data;
  const isNeutralTarget = target.s < 0.08;

  for (let index = 0; index < pixels.length; index += 4) {
    if (pixels[index + 3] < 20) continue;
    const rgb = {
      r: pixels[index] / 255,
      g: pixels[index + 1] / 255,
      b: pixels[index + 2] / 255,
    };
    const hsv = rgbToHsv(rgb);
    const hueMatch = Math.max(0, 1 - hueDistance(hsv.h, profile.hue) / 0.19);
    const saturationMatch = Math.min(1, Math.max(0, (hsv.s - 0.12) / 0.22));
    const valueMatch = Math.min(1, Math.max(0, (hsv.v - 0.08) / 0.18));
    const skinMask = hueMatch * saturationMatch * valueMatch;
    if (skinMask < 0.025) continue;

    // Transfer the picker's HSV color onto the monster's skin while keeping
    // each pixel's local value variation. That keeps the ribs, face shadows,
    // and soft painted highlights readable instead of making a flat cutout.
    const sourceSaturationRatio = profile.saturation
      ? Math.min(1.8, Math.max(0.35, hsv.s / profile.saturation))
      : 1;
    const replacementSaturation = isNeutralTarget
      ? 0
      : Math.min(1, target.s * (0.58 + sourceSaturationRatio * 0.42));
    const replacementValue = Math.min(
      1,
      Math.max(0.01, target.v + (hsv.v - profile.value) * 0.88),
    );
    const replacement = hsvToRgb(target.h, replacementSaturation, replacementValue);
    const blended = blendRgbColors(rgb, replacement, Math.min(1, skinMask * 1.18));
    pixels[index] = Math.round(blended.r * 255);
    pixels[index + 1] = Math.round(blended.g * 255);
    pixels[index + 2] = Math.round(blended.b * 255);
  }
}

function hueDistance(first, second) {
  const distance = Math.abs(first - second);
  return Math.min(distance, 1 - distance);
}

function blendRgbColors(base, overlay, amount) {
  const blendAmount = Math.min(1, Math.max(0, amount));
  return {
    r: base.r + (overlay.r - base.r) * blendAmount,
    g: base.g + (overlay.g - base.g) * blendAmount,
    b: base.b + (overlay.b - base.b) * blendAmount,
  };
}

function dominantImageHue(data) {
  const histogram = new Array(36).fill(0);
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 20) continue;
    const rgb = {
      r: data[index] / 255,
      g: data[index + 1] / 255,
      b: data[index + 2] / 255,
    };
    const hsl = rgbToHsl(rgb);
    if (hsl.s < 0.12 || hsl.l < 0.08) continue;
    histogram[Math.min(35, Math.floor(hsl.h * 36))] += hsl.s * (0.25 + hsl.l);
  }
  let dominantBin = 0;
  histogram.forEach((weight, index) => {
    if (weight > histogram[dominantBin]) dominantBin = index;
  });
  return (dominantBin + 0.5) / 36;
}

function dominantImageColorProfile(data, dominantHue) {
  let lightnessTotal = 0;
  let saturationTotal = 0;
  let totalWeight = 0;

  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 20) continue;
    const hsl = rgbToHsl({
      r: data[index] / 255,
      g: data[index + 1] / 255,
      b: data[index + 2] / 255,
    });
    if (hsl.s < 0.08 || hueDistance(hsl.h, dominantHue) > 0.18) continue;

    const weight = hsl.s * (0.25 + hsl.l);
    lightnessTotal += hsl.l * weight;
    saturationTotal += hsl.s * weight;
    totalWeight += weight;
  }

  return totalWeight
    ? {
        lightness: lightnessTotal / totalWeight,
        saturation: saturationTotal / totalWeight,
      }
    : { lightness: 0.5, saturation: 0.65 };
}

async function getRecoloredSource(source) {
  const cacheKey = `${source}::${state.replaceColor}::${isMonsterSource(source) ? "monster-hsv" : "default"}`;
  if (recolorCache.has(cacheKey)) return recolorCache.get(cacheKey);
  const image = await loadImageSource(source);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  if (isMonsterSource(source)) {
    recolorMonsterPixels(imageData, rgbToHsv(hexToRgb(state.replaceColor)), monsterColorProfile(imageData.data));
    context.putImageData(imageData, 0, 0);
    const recoloredMonsterSource = canvas.toDataURL("image/png");
    recolorCache.set(cacheKey, recoloredMonsterSource);
    return recoloredMonsterSource;
  }
  const dominantHue = dominantImageHue(imageData.data);
  const target = rgbToHsl(hexToRgb(state.replaceColor));
  const sourceProfile = dominantImageColorProfile(imageData.data, dominantHue);
  const isNeutralTarget = target.s < 0.08;

  for (let index = 0; index < imageData.data.length; index += 4) {
    if (imageData.data[index + 3] < 20) continue;
    const rgb = {
      r: imageData.data[index] / 255,
      g: imageData.data[index + 1] / 255,
      b: imageData.data[index + 2] / 255,
    };
    const hsl = rgbToHsl(rgb);
    if (hsl.s < 0.08 || hueDistance(hsl.h, dominantHue) > 0.18) continue;
    // Keep the source's light and shadow detail around the selected color.
    // Using the target lightness as the midpoint also makes the picker color
    // the actual color of the recolored areas instead of a source-dependent
    // approximation.
    const replacementLightness = Math.min(
      0.98,
      Math.max(
        0.02,
        target.l + (hsl.l - sourceProfile.lightness) * 0.75,
      ),
    );
    const replacement = hslToRgb(target.h, target.s, replacementLightness);
    // A color blend keeps the original pixel in the result, which preserves
    // anti-aliased edges and painted texture that a direct RGB replacement
    // loses. Neutral colors are blended fully so gray and black stay neutral.
    const blendAmount = isNeutralTarget
      ? 1
      : Math.min(0.94, Math.max(0.78, 0.78 + hsl.s * 0.16));
    const blended = blendRgbColors(rgb, replacement, blendAmount);
    imageData.data[index] = Math.round(blended.r * 255);
    imageData.data[index + 1] = Math.round(blended.g * 255);
    imageData.data[index + 2] = Math.round(blended.b * 255);
  }
  context.putImageData(imageData, 0, 0);
  const recoloredSource = canvas.toDataURL("image/png");
  recolorCache.set(cacheKey, recoloredSource);
  return recoloredSource;
}

function updatePresetUI() {
  const match = Object.entries(verityPresets).find(([, preset]) =>
    !state.splitFace && preset.color === state.replaceColor.toLowerCase() &&
    variants[state.activeVariant]?.name === preset.face
  );
  $("#verityPreset").value = match?.[0] || "";
}

$("#verityPreset").addEventListener("change", (event) => {
  const preset = verityPresets[event.target.value];
  if (!preset) return;
  state.replaceColor = preset.color;
  state.activeVariant = variants.findIndex((variant) => variant.name === preset.face);
  state.splitFace = false;
  recolorCache.clear();
  updateBaseCapabilityUI();
  updateSplitFaceUI();
  updateOutput();
  publishCollabVariantState();
});

function updateOutput() {
  updatePresetUI();
  const color = state.replaceColor.toUpperCase();
  document.documentElement.style.setProperty("--accent", color);
  colorPicker.value = state.replaceColor;
  colorValue.value = color;
  colorName.textContent = `${color} Verity`;
  colorDot.style.backgroundColor = color;
  updateThreeTexture();
  syncVariantImages();
}

function getVariantSource(variant) {
  return !state.is3d && state.casualArtstyle && variant.casualSrc ? variant.casualSrc : variant.src;
}

function getSplitVariantSource(index) {
  return getVariantSource(variants[index] || variants[0]);
}

function loadImageSource(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The selected Verity image could not be loaded."));
    image.src = source;
  });
}

async function createSplitFaceSource() {
  const [topImage, bottomImage] = await Promise.all([
    loadImageSource(getSplitVariantSource(state.splitTopVariant)),
    loadImageSource(getSplitVariantSource(state.splitBottomVariant)),
  ]);
  const width = Math.max(topImage.naturalWidth, bottomImage.naturalWidth);
  const height = Math.max(topImage.naturalHeight, bottomImage.naturalHeight);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const splitAt = Math.round(height * 0.5);

  canvas.width = width;
  canvas.height = height;
  context.clearRect(0, 0, width, height);
  context.drawImage(topImage, 0, 0, width, height);
  context.save();
  context.beginPath();
  context.rect(0, splitAt, width, height - splitAt);
  context.clip();
  context.drawImage(bottomImage, 0, 0, width, height);
  context.restore();
  return canvas.toDataURL("image/png");
}

async function createClippedMakeupSource(makeupSource, maskSource) {
  const [makeupImage, maskImage] = await Promise.all([
    loadImageSource(makeupSource),
    loadImageSource(maskSource),
  ]);
  const width = maskImage.naturalWidth || maskImage.width;
  const height = maskImage.naturalHeight || maskImage.height;
  const makeupWidth = makeupImage.naturalWidth || makeupImage.width;
  const makeupHeight = makeupImage.naturalHeight || makeupImage.height;
  const scale = Math.max(width / makeupWidth, height / makeupHeight);
  const drawWidth = makeupWidth * scale;
  const drawHeight = makeupHeight * scale;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = width;
  canvas.height = height;
  context.clearRect(0, 0, width, height);
  context.imageSmoothingEnabled = true;
  context.drawImage(
    makeupImage,
    (width - drawWidth) / 2,
    (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
  context.globalCompositeOperation = "destination-in";
  context.drawImage(maskImage, 0, 0, width, height);
  context.globalCompositeOperation = "source-over";
  return canvas.toDataURL("image/png");
}

async function getMakeupRenderSource(overlay) {
  if (!overlay.isCustom) return overlay.src;
  const maskSource = state.splitFace
    ? await createSplitFaceSource()
    : getVariantSource(variants[state.activeVariant]);
  const cacheKey = `${overlay.id}:${overlay.src}:${maskSource}`;
  const cached = makeupRenderCache.get(cacheKey);
  if (cached) return cached;
  const source = await createClippedMakeupSource(overlay.src, maskSource);
  makeupRenderCache.set(cacheKey, source);
  return source;
}

function getRenderedVariantSource() {
  if (!state.splitFace) return getRecoloredSource(getVariantSource(variants[state.activeVariant]));
  if (splitCompositeSource) return getRecoloredSource(splitCompositeSource);
  return createSplitFaceSource().then((source) => getRecoloredSource(source));
}

function getSelectedMakeup() {
  return makeupOverlays.filter((overlay) => state.makeupOverlays.includes(overlay.id));
}

function normalizeMakeupLayerStyle(layerStyle) {
  return layerStyle === "behind" ? "behind" : "top";
}

function makeupLayerStyleLabel(layerStyle) {
  return normalizeMakeupLayerStyle(layerStyle) === "behind" ? "Behind · Overlay" : "On top";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

function renderMakeupOptions() {
  makeupOptions.innerHTML = makeupOverlays
    .map((overlay) => {
      const layerStyle = normalizeMakeupLayerStyle(overlay.layerStyle);
      const isSelected = state.makeupOverlays.includes(overlay.id);
      return `
        <button
          class="makeup-option${isSelected ? " is-selected" : ""}"
          type="button"
          data-makeup="${overlay.id}"
          aria-pressed="${isSelected}"
          aria-label="${isSelected ? "Remove" : "Add"} ${escapeHtml(overlay.name)} makeup"
        >
          <span class="makeup-option__image-wrap">
            <img src="${overlay.src}" alt="" draggable="false" />
          </span>
          <span class="makeup-option__details">
            <span class="makeup-option__name">${escapeHtml(overlay.name)}</span>
            <span class="makeup-option__style">${makeupLayerStyleLabel(layerStyle)}</span>
          </span>
        </button>
      `;
    })
    .join("");

  makeupOptions.querySelectorAll("[data-makeup]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.makeup;
      state.makeupOverlays = state.makeupOverlays.includes(id)
        ? state.makeupOverlays.filter((selectedId) => selectedId !== id)
        : [...state.makeupOverlays, id];
      renderMakeupOptions();
      syncMakeupLayers();
      publishCollabVariantState();
    });
  });
}

async function syncMakeupLayers() {
  const selected = state.makeupEnabled ? getSelectedMakeup() : [];
  const renderToken = ++makeupRenderToken;
  makeupCount.value = `${selected.length} selected`;
  const renderedOverlays = await Promise.all(
    selected.map(async (overlay) => ({
      overlay,
      source: await getMakeupRenderSource(overlay).catch(() => overlay.src),
    })),
  );
  if (renderToken !== makeupRenderToken) return;
  const markup = renderedOverlays
    .map(({ overlay, source }) => {
      const layerStyle = normalizeMakeupLayerStyle(overlay.layerStyle);
      return `<img class="makeup-layer-image${layerStyle === "behind" ? " makeup-layer-image--behind" : ""}" src="${source}" alt="" draggable="false" />`;
    })
    .join("");
  makeupLayer.innerHTML = markup;
  namingMakeupLayer.innerHTML = markup;
}

function updateMakeupUI() {
  const makeupAvailable = !isMonsterBaseSelected();
  const makeupVisible = state.makeupEnabled && makeupAvailable;
  makeupToggle.classList.toggle("is-active", makeupVisible);
  makeupToggle.setAttribute("aria-checked", String(makeupVisible));
  makeupToggle.setAttribute(
    "aria-label",
    makeupVisible ? "Hide makeup overlays" : "Add makeup overlays",
  );
  makeupPanel.classList.toggle("is-hidden", !makeupVisible);
  builderGrid.classList.toggle("is-makeup-active", makeupVisible);
  syncMakeupLayers();
}

function renderSplitFaceOptions() {
  const options = variants
    .map((variant, index) => `
      <option value="${index}"${isVariantLocked(variant) || isMonsterVariant(variant) ? " disabled" : ""}>${variant.name}</option>
    `)
    .join("");
  splitTopSelect.innerHTML = options;
  splitBottomSelect.innerHTML = options;
  splitTopSelect.value = String(state.splitTopVariant);
  splitBottomSelect.value = String(state.splitBottomVariant);
}

function updateSplitFaceUI() {
  const splitFaceAvailable = !isMonsterBaseSelected();
  const splitFaceVisible = state.splitFace && splitFaceAvailable;
  splitFaceToggle.classList.toggle("is-active", splitFaceVisible);
  splitFaceToggle.setAttribute("aria-checked", String(splitFaceVisible));
  splitFaceToggle.setAttribute(
    "aria-label",
    splitFaceVisible ? "Use one full Verity face" : "Use a split face",
  );
  splitFaceControls.classList.toggle("is-hidden", !splitFaceVisible);
  variantTray.closest(".variant-picker")?.classList.toggle("is-split-active", splitFaceVisible);
}

function isHorrifiedUnlocked() {
  if (horrifiedUnlockedForSession) return true;
  try {
    return window.localStorage.getItem(horrifiedUnlockStorageKey) === "true";
  } catch {
    return false;
  }
}

function isVariantLocked(variant) {
  const isTikTokLockedBase = variant?.name === "Horrified" || variant?.name === "Monster";
  return isTikTokLockedBase && !isHorrifiedUnlocked();
}

function renderVariantTray() {
  variantTray.innerHTML = variants
    .map(
      (variant, index) => {
        const locked = isVariantLocked(variant);
        return `
        <button class="variant-card${index === state.activeVariant ? " is-selected" : ""}${locked ? " is-locked" : ""}" type="button" data-variant="${index}" aria-label="${locked ? `Unlock ${variant.name} Verity` : `Use ${variant.name} Verity`}" aria-pressed="${index === state.activeVariant}" aria-disabled="${locked}">
          <span class="variant-card__image-wrap">
            <img src="${getVariantSource(variant)}" alt="" draggable="false" />
            ${locked ? '<span class="variant-card__lock" aria-hidden="true">LOCKED</span>' : ""}
          </span>
          <span class="variant-card__name">${variant.name}</span>
        </button>
        `;
      },
    )
    .join("");

  variantTray.querySelectorAll("[data-variant]").forEach((button) => {
    const index = Number(button.dataset.variant);
    const image = button.querySelector("img");
    const colorAtRequest = state.replaceColor;
    getRecoloredSource(getVariantSource(variants[index]))
      .then((source) => {
        if (image && colorAtRequest === state.replaceColor) image.src = source;
      })
      .catch(() => {});
  });

  variantTray.querySelectorAll("[data-variant]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.variant);
      if (isVariantLocked(variants[index])) {
        showCompetitionIntro();
        return;
      }
      if (sceneEditingSlot >= 0 && isMonsterVariant(variants[index])) {
        showToast("Monster base only supports recoloring and cannot be used in a 3D scene.");
        return;
      }
      state.activeVariant = index;
      enforceActiveBaseCapabilities();
      updateCasualArtstyleUI();
      updateThreeToggleUI();
      updateBaseCapabilityUI();
      updateMakeupUI();
      updateSplitFaceUI();
      setThreePreviewVisibility();
      syncVariantImages();
      updateOutput();
      publishCollabVariantState();
    });
  });
}

async function syncVariantImages() {
  const source = getVariantSource(variants[state.activeVariant]);
  const renderToken = ++splitRenderToken;
  if (!state.splitFace) {
    splitCompositeSource = "";
    try {
      const recoloredSource = await getRecoloredSource(source);
      if (renderToken !== splitRenderToken) return;
      previewImage.src = recoloredSource;
      namingImage.src = recoloredSource;
    } catch (error) {
      console.error(error);
      if (renderToken === splitRenderToken) {
        previewImage.src = source;
        namingImage.src = source;
      }
    }
    renderVariantTray();
    syncMakeupLayers();
    return;
  }

  splitCompositeSource = "";
  renderVariantTray();
  try {
    const compositeSource = await createSplitFaceSource();
    if (renderToken !== splitRenderToken) return;
    splitCompositeSource = compositeSource;
    const recoloredSource = await getRecoloredSource(compositeSource);
    if (renderToken !== splitRenderToken) return;
    previewImage.src = recoloredSource;
    namingImage.src = recoloredSource;
    syncMakeupLayers();
  } catch (error) {
    console.error(error);
    if (renderToken === splitRenderToken) {
      splitCompositeSource = "";
      previewImage.src = source;
      namingImage.src = source;
      syncMakeupLayers();
    }
  }
}

function setCasualArtstyle(isEnabled, shouldPublish = true) {
  if (isMonsterBaseSelected()) {
    enforceActiveBaseCapabilities();
    updateCasualArtstyleUI();
    updateThreeToggleUI();
    updateBaseCapabilityUI();
    updateMakeupUI();
    updateSplitFaceUI();
    setThreePreviewVisibility();
    return;
  }
  if (isEnabled && state.is3d) {
    state.is3d = false;
    updateThreeToggleUI();
    setThreePreviewVisibility();
  }
  state.casualArtstyle = isEnabled;
  updateCasualArtstyleUI();
  syncVariantImages();
  if (shouldPublish) publishCollabVariantState();
}

function setThreeMode(isEnabled, shouldPublish = true) {
  if (isMonsterBaseSelected()) {
    enforceActiveBaseCapabilities();
    updateCasualArtstyleUI();
    updateThreeToggleUI();
    updateBaseCapabilityUI();
    updateMakeupUI();
    updateSplitFaceUI();
    setThreePreviewVisibility();
    return;
  }
  state.is3d = isEnabled;
  if (isEnabled) {
    state.casualArtstyle = false;
    state.makeupEnabled = false;
  }
  if (isEnabled) {
    threeIsInteracting = false;
    threeIsSpinning = true;
    window.clearTimeout(threeSpinTimer);
  }
  updateCasualArtstyleUI();
  updateThreeToggleUI();
  updateMakeupUI();
  updateSplitFaceUI();
  setThreePreviewVisibility();
  syncVariantImages();
  updateOutput();
  if (shouldPublish) publishCollabVariantState();
}

casualArtstyleToggle.addEventListener("click", () => {
  setCasualArtstyle(!state.casualArtstyle);
});

threeToggle.addEventListener("click", () => {
  setThreeMode(!state.is3d);
});

function setMakeupMode(isEnabled, shouldPublish = true) {
  if (isMonsterBaseSelected()) {
    enforceActiveBaseCapabilities();
    updateCasualArtstyleUI();
    updateThreeToggleUI();
    updateBaseCapabilityUI();
    updateMakeupUI();
    updateSplitFaceUI();
    setThreePreviewVisibility();
    return;
  }
  state.makeupEnabled = isEnabled;
  if (isEnabled) {
    state.is3d = false;
    threeIsInteracting = false;
    threeIsSpinning = true;
    window.clearTimeout(threeSpinTimer);
  }
  updateThreeToggleUI();
  updateMakeupUI();
  setThreePreviewVisibility();
  syncVariantImages();
  updateOutput();
  if (shouldPublish) publishCollabVariantState();
}

makeupToggle.addEventListener("click", () => {
  setMakeupMode(!state.makeupEnabled);
});

function setSplitFace(isEnabled, shouldPublish = true) {
  if (isMonsterBaseSelected()) {
    enforceActiveBaseCapabilities();
    updateCasualArtstyleUI();
    updateThreeToggleUI();
    updateBaseCapabilityUI();
    updateMakeupUI();
    updateSplitFaceUI();
    setThreePreviewVisibility();
    return;
  }
  state.splitFace = isEnabled;
  if (isEnabled) state.activeVariant = state.splitTopVariant;
  updateSplitFaceUI();
  syncVariantImages();
  updateOutput();
  if (shouldPublish) publishCollabVariantState();
}

splitFaceToggle.addEventListener("click", () => {
  setSplitFace(!state.splitFace);
});

splitTopSelect.addEventListener("change", () => {
  const nextVariant = Number(splitTopSelect.value);
  if (isVariantLocked(variants[nextVariant])) {
    showCompetitionIntro();
    splitTopSelect.value = String(state.splitTopVariant);
    return;
  }
  if (isMonsterVariant(variants[nextVariant])) {
    showToast("Monster base only supports recoloring and cannot be split.");
    splitTopSelect.value = String(state.splitTopVariant);
    return;
  }
  state.splitTopVariant = nextVariant;
  state.activeVariant = state.splitTopVariant;
  syncVariantImages();
  updateOutput();
  publishCollabVariantState();
});

splitBottomSelect.addEventListener("change", () => {
  const nextVariant = Number(splitBottomSelect.value);
  if (isVariantLocked(variants[nextVariant])) {
    showCompetitionIntro();
    splitBottomSelect.value = String(state.splitBottomVariant);
    return;
  }
  if (isMonsterVariant(variants[nextVariant])) {
    showToast("Monster base only supports recoloring and cannot be split.");
    splitBottomSelect.value = String(state.splitBottomVariant);
    return;
  }
  state.splitBottomVariant = nextVariant;
  syncVariantImages();
  updateOutput();
  publishCollabVariantState();
});

function ownPeer() {
  return multiplayerRoom?.peers?.[multiplayerRoom.clientId] || {
    username: "you",
    avatarUrl: "",
  };
}

function peerFor(clientId) {
  return multiplayerRoom?.peers?.[clientId] || {
    username: "another creator",
    avatarUrl: "",
  };
}

function createSessionId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `verity-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function currentVariantState() {
  return {
    activeVariant: state.activeVariant,
    splitFace: state.splitFace,
    splitTopVariant: state.splitTopVariant,
    splitBottomVariant: state.splitBottomVariant,
    casualArtstyle: state.casualArtstyle,
    is3d: state.is3d,
    replaceColor: state.replaceColor,
    customVariants: variants.slice(builtInVariantCount).map(({ id, name, src, uploadKind }) => ({
      id,
      name,
      src,
      uploadKind,
    })),
    customMakeup: makeupOverlays.slice(builtInMakeupCount).map(({ id, name, src, layerStyle }) => ({
      id,
      name,
      src,
      isCustom: true,
      layerStyle: normalizeMakeupLayerStyle(layerStyle),
    })),
    makeupEnabled: state.makeupEnabled,
    makeupOverlays: [...state.makeupOverlays],
  };
}

function variantStatesMatch(first, second) {
  return first && second &&
    first.activeVariant === second.activeVariant &&
    (first.splitFace ?? false) === (second.splitFace ?? false) &&
    (first.splitTopVariant ?? 4) === (second.splitTopVariant ?? 4) &&
    (first.splitBottomVariant ?? 5) === (second.splitBottomVariant ?? 5) &&
    first.casualArtstyle === second.casualArtstyle &&
    first.is3d === second.is3d &&
    first.replaceColor === second.replaceColor &&
    JSON.stringify(first.customVariants ?? []) === JSON.stringify(second.customVariants ?? []) &&
    JSON.stringify(first.customMakeup ?? []) === JSON.stringify(second.customMakeup ?? []) &&
    (first.makeupEnabled ?? false) === (second.makeupEnabled ?? false) &&
    JSON.stringify(first.makeupOverlays ?? []) === JSON.stringify(second.makeupOverlays ?? []);
}

function updateShareAvailability() {
  const isGuest = Boolean(activeCollabSession && activeCollabSession.guestId === multiplayerRoom?.clientId);
  nameInput.disabled = isGuest;
  shareButton.disabled = isGuest || nameInput.value.trim().length === 0;
  if (isGuest) {
    shareButtonLabel.textContent = "Host will share";
    shareNote.textContent = "Your collaborator is the host and will post the finished variant.";
  } else if (activeCollabSession) {
    shareButtonLabel.textContent = "Share variant";
    shareNote.textContent = "The host will post this create-together variant to the comments.";
  } else if (shareButtonLabel.textContent !== "Shared ✓") {
    shareButtonLabel.textContent = "Share variant";
    shareNote.textContent = "Your variant will be posted to the comments with its image.";
  }
}

function applySharedVariantState(sharedState) {
  if (!sharedState) return;
  state.activeVariant = Number.isInteger(sharedState.activeVariant)
    ? sharedState.activeVariant
    : state.activeVariant;
  state.is3d = Boolean(sharedState.is3d);
  state.splitFace = Boolean(sharedState.splitFace);
  state.splitTopVariant = Number.isInteger(sharedState.splitTopVariant)
    ? sharedState.splitTopVariant
    : state.splitTopVariant;
  state.splitBottomVariant = Number.isInteger(sharedState.splitBottomVariant)
    ? sharedState.splitBottomVariant
    : state.splitBottomVariant;
  state.casualArtstyle = state.is3d ? false : Boolean(sharedState.casualArtstyle);
  variants.splice(builtInVariantCount);
  if (Array.isArray(sharedState.customVariants)) {
    sharedState.customVariants.forEach((variant) => {
      if (!variant?.src) return;
      variants.push({
        id: variant.id || createSessionId(),
        name: variant.name || "Uploaded base",
        src: variant.src,
        uploadKind: variant.uploadKind || "base",
      });
    });
  }
  makeupOverlays.splice(builtInMakeupCount);
  if (Array.isArray(sharedState.customMakeup)) {
    sharedState.customMakeup.forEach((overlay) => {
      if (!overlay?.src) return;
      makeupOverlays.push({
        id: overlay.id || createSessionId(),
        name: overlay.name || "Uploaded makeup",
        src: overlay.src,
        isCustom: true,
        layerStyle: normalizeMakeupLayerStyle(overlay.layerStyle),
      });
    });
  }
  state.activeVariant = Math.min(Math.max(0, state.activeVariant), variants.length - 1);
  state.splitTopVariant = Math.min(Math.max(0, state.splitTopVariant), variants.length - 1);
  state.splitBottomVariant = Math.min(Math.max(0, state.splitBottomVariant), variants.length - 1);
  if (isVariantLocked(variants[state.activeVariant])) state.activeVariant = 0;
  if (isVariantLocked(variants[state.splitTopVariant])) state.splitTopVariant = 4;
  if (isVariantLocked(variants[state.splitBottomVariant])) state.splitBottomVariant = 5;
  state.replaceColor = /^#[0-9a-f]{6}$/i.test(sharedState.replaceColor || "")
    ? sharedState.replaceColor.toLowerCase()
    : state.replaceColor;
  state.makeupEnabled = state.is3d ? false : Boolean(sharedState.makeupEnabled);
  enforceActiveBaseCapabilities();
  state.makeupOverlays = Array.isArray(sharedState.makeupOverlays)
    ? sharedState.makeupOverlays.filter((id) => makeupOverlays.some((overlay) => overlay.id === id))
    : [];
  renderSplitFaceOptions();
  casualArtstyleToggle.classList.toggle("is-active", state.casualArtstyle);
  casualArtstyleToggle.setAttribute("aria-checked", String(state.casualArtstyle));
  casualArtstyleToggle.setAttribute(
    "aria-label",
    state.casualArtstyle ? "Use original artstyle" : "Use Casual Artstyle",
  );
  updateThreeToggleUI();
  renderMakeupOptions();
  updateMakeupUI();
  updateSplitFaceUI();
  updateBaseCapabilityUI();
  setThreePreviewVisibility();
  syncVariantImages();
  updateOutput();
}

function activeCollabPartner() {
  if (!activeCollabSession || !multiplayerRoom) return null;
  const partnerId = activeCollabSession.hostId === multiplayerRoom.clientId
    ? activeCollabSession.guestId
    : activeCollabSession.hostId;
  return {
    id: partnerId,
    ...peerFor(partnerId),
  };
}

function isCollabHost() {
  return Boolean(activeCollabSession && multiplayerRoom?.clientId === activeCollabSession.hostId);
}

function writeCollabSession(patch) {
  if (!activeCollabSession || !multiplayerRoom) return;
  activeCollabSession = { ...activeCollabSession, ...patch };
  multiplayerRoom.updateRoomState({
    verityCollabSessions: {
      [activeCollabSession.id]: activeCollabSession,
    },
  });
  updateCollabControls();
}

function publishCollabVariantState() {
  if (activeCollabSession) {
    writeCollabSession({ variantState: currentVariantState() });
  }
}

function renderCollabChatEmpty() {
  collabChatMessages.innerHTML = '<p class="collab-chat__empty">Talk while you create.</p>';
}

function appendCollabMessage(content, username, isMine) {
  const empty = collabChatMessages.querySelector(".collab-chat__empty");
  empty?.remove();
  const message = document.createElement("div");
  message.className = `collab-chat__message${isMine ? " is-mine" : ""}`;
  const author = document.createElement("small");
  author.textContent = isMine ? "You" : `@${username}`;
  message.append(author, document.createTextNode(content));
  collabChatMessages.appendChild(message);
  collabChatMessages.scrollTop = collabChatMessages.scrollHeight;
}

function resetCollabChatPosition() {
  collabChat.style.left = "";
  collabChat.style.top = "";
  collabChat.style.right = "";
  collabChat.style.bottom = "";
  collabChat.style.transform = "";
}

function clampCollabChatPosition(left, top) {
  const margin = 8;
  const maxLeft = Math.max(margin, window.innerWidth - collabChat.offsetWidth - margin);
  const maxTop = Math.max(margin, window.innerHeight - collabChat.offsetHeight - margin);
  return {
    left: Math.min(Math.max(left, margin), maxLeft),
    top: Math.min(Math.max(top, margin), maxTop),
  };
}

function startCollabChatDrag(event) {
  if (event.button !== undefined && event.button !== 0) return;
  event.preventDefault();
  const bounds = collabChat.getBoundingClientRect();
  collabChat.style.left = `${bounds.left}px`;
  collabChat.style.top = `${bounds.top}px`;
  collabChat.style.right = "auto";
  collabChat.style.bottom = "auto";
  collabChat.style.transform = "none";
  collabChatDrag = {
    pointerId: event.pointerId,
    offsetX: event.clientX - bounds.left,
    offsetY: event.clientY - bounds.top,
  };
  collabChatHeading.setPointerCapture?.(event.pointerId);
  collabChatHeading.classList.add("is-dragging");
}

function moveCollabChatDrag(event) {
  if (!collabChatDrag || event.pointerId !== collabChatDrag.pointerId) return;
  const position = clampCollabChatPosition(
    event.clientX - collabChatDrag.offsetX,
    event.clientY - collabChatDrag.offsetY,
  );
  collabChat.style.left = `${position.left}px`;
  collabChat.style.top = `${position.top}px`;
}

function endCollabChatDrag(event) {
  if (!collabChatDrag || event.pointerId !== collabChatDrag.pointerId) return;
  collabChatHeading.releasePointerCapture?.(event.pointerId);
  collabChatHeading.classList.remove("is-dragging");
  collabChatDrag = null;
}

function enterCollabSession(session) {
  activeCollabSession = session;
  resetCollabChatPosition();
  applySharedVariantState(session.variantState);
  nameInput.value = session.name || "";
  activeVerityName = "";
  chatConversation = [];
  renderCollabChatEmpty();
  const partner = activeCollabPartner();
  collabChatTitle.textContent = partner ? `Chat with @${partner.username}` : "Create together chat";
  collabChat.classList.remove("is-hidden");
  builderView.classList.remove("is-hidden");
  namingView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  setCommunityButtonState(false);
  updateCollabControls();
  if (session.phase === "naming") {
    switchToNaming();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function leaveCollabSession(message = "") {
  const wasNaming = !namingView.classList.contains("is-hidden");
  activeCollabSession = null;
  pendingOutgoingInvite = null;
  window.clearTimeout(outgoingInviteTimeout);
  collabChat.classList.add("is-hidden");
  continueButton.classList.remove("is-collab-continue");
  continueButton.removeAttribute("role");
  continueButton.removeAttribute("aria-checked");
  continueLabel.textContent = "Continue";
  nameInput.disabled = false;
  updateShareAvailability();
  if (wasNaming) switchToBuilder();
  if (message) showToast(message);
}

function updateCollabControls() {
  if (!activeCollabSession || !multiplayerRoom) {
    continueButton.classList.remove("is-collab-continue");
    continueButton.removeAttribute("role");
    continueButton.removeAttribute("aria-checked");
    continueLabel.textContent = "Continue";
    updateShareAvailability();
    return;
  }

  const readyState = activeCollabSession.continueState || {};
  const myReady = Boolean(readyState[multiplayerRoom.clientId]);
  const partner = activeCollabPartner();
  const partnerReady = Boolean(partner && readyState[partner.id]);
  const bothReady = myReady && partnerReady;
  continueButton.classList.add("is-collab-continue");
  continueButton.disabled = false;
  if (bothReady) {
    continueLabel.textContent = "Name variant";
    continueButton.setAttribute("aria-label", "Name the shared Verity variant");
    continueButton.removeAttribute("role");
    continueButton.removeAttribute("aria-checked");
  } else {
    continueLabel.textContent = `Continue: ${myReady ? "On" : "Off"}`;
    continueButton.setAttribute("role", "switch");
    continueButton.setAttribute("aria-checked", String(myReady));
    continueButton.setAttribute("aria-label", "Toggle your Continue status");
  }
  updateShareAvailability();
}

function handleContinueClick() {
  if (sceneEditingSlot >= 0) {
    completeSceneVerityEdit();
    return;
  }
  if (!activeCollabSession || !multiplayerRoom) {
    switchToNaming();
    return;
  }
  const readyState = activeCollabSession.continueState || {};
  const myReady = Boolean(readyState[multiplayerRoom.clientId]);
  const partner = activeCollabPartner();
  const partnerReady = Boolean(partner && readyState[partner.id]);
  if (myReady && partnerReady) {
    if (!switchToNaming()) return;
    writeCollabSession({ phase: "naming" });
    return;
  }
  writeCollabSession({
    continueState: {
      ...readyState,
      [multiplayerRoom.clientId]: !myReady,
    },
  });
}

function publishCollabName() {
  if (activeCollabSession && isCollabHost()) {
    writeCollabSession({ name: nameInput.value.trim() });
  }
}

function showInviteModal() {
  inviteModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  renderInviteRoster();
  inviteModalClose.focus();
}

function hideInviteModal() {
  inviteModal.classList.add("is-hidden");
  if (supportModal.classList.contains("is-hidden") && inviteNotification.classList.contains("is-hidden")) {
    document.body.classList.remove("modal-open");
  }
}

function renderInviteRoster() {
  if (!multiplayerReady || !multiplayerRoom) {
    inviteModalNote.textContent = "Connecting to the multiplayer room…";
    inviteRoster.innerHTML = '<div class="invite-roster__empty">The connected creator list is loading.</div>';
    return;
  }

  inviteModalNote.textContent = "Everyone currently connected to Verity Maker appears here.";
  inviteRoster.innerHTML = "";
  const sessions = multiplayerRoom.roomState?.verityCollabSessions || {};
  const busyIds = new Set();
  Object.values(sessions).forEach((session) => {
    if (session?.hostId) busyIds.add(session.hostId);
    if (session?.guestId) busyIds.add(session.guestId);
  });
  Object.entries(multiplayerRoom.presence || {}).forEach(([clientId, presence]) => {
    if (presence?.collabSessionId) busyIds.add(clientId);
  });
  const peers = Object.entries(multiplayerRoom.peers || {})
    .filter(([clientId]) => clientId !== multiplayerRoom.clientId);

  if (peers.length === 0) {
    inviteRoster.innerHTML = '<div class="invite-roster__empty">No one else is connected right now.</div>';
    return;
  }

  peers.forEach(([clientId, peer]) => {
    const row = document.createElement("div");
    row.className = "invite-roster__person";
    const avatar = document.createElement("img");
    avatar.className = "invite-roster__avatar";
    avatar.src = peer.avatarUrl || `https://images.websim.com/avatar/${peer.username}`;
    avatar.alt = "";
    const info = document.createElement("div");
    info.className = "invite-roster__info";
    const name = document.createElement("div");
    name.className = "invite-roster__name";
    name.textContent = `@${peer.username}`;
    const status = document.createElement("div");
    status.className = "invite-roster__status";
    const isSent = pendingOutgoingInvite?.targetId === clientId;
    status.textContent = isSent ? "Invite sent…" : busyIds.has(clientId) ? "Already creating together" : "Available";
    info.append(name, status);
    const invite = document.createElement("button");
    invite.className = "invite-roster__invite";
    invite.type = "button";
    invite.textContent = isSent ? "Sent" : "Invite";
    invite.disabled = Boolean(activeCollabSession) || busyIds.has(clientId) || Boolean(pendingOutgoingInvite);
    invite.addEventListener("click", () => sendInvite(clientId));
    row.append(avatar, info, invite);
    inviteRoster.appendChild(row);
  });
}

function sendInvite(targetId) {
  if (!multiplayerReady || !multiplayerRoom || activeCollabSession || pendingOutgoingInvite) return;
  const target = peerFor(targetId);
  const invite = {
    sessionId: createSessionId(),
    hostId: multiplayerRoom.clientId,
    hostUsername: ownPeer().username,
    targetId,
    targetUsername: target.username,
  };
  pendingOutgoingInvite = invite;
  window.clearTimeout(outgoingInviteTimeout);
  outgoingInviteTimeout = window.setTimeout(() => {
    if (pendingOutgoingInvite?.sessionId !== invite.sessionId) return;
    pendingOutgoingInvite = null;
    renderInviteRoster();
    showToast(`@${target.username} hasn't responded to the invite yet.`);
  }, 30000);
  multiplayerRoom.requestPresenceUpdate(targetId, {
    type: "verity-invite",
    sessionId: invite.sessionId,
    hostId: invite.hostId,
    hostUsername: invite.hostUsername,
  });
  renderInviteRoster();
  showToast(`Invite sent to @${target.username}.`);
}

function showIncomingInvite(invite) {
  pendingInvite = invite;
  inviteNotificationTitle.textContent = `@${invite.hostUsername} has invited you to create a verity variant!`;
  inviteNotification.classList.remove("is-hidden");
}

function hideIncomingInvite() {
  pendingInvite = null;
  inviteNotification.classList.add("is-hidden");
  if (inviteModal.classList.contains("is-hidden") && supportModal.classList.contains("is-hidden")) {
    document.body.classList.remove("modal-open");
  }
}

function answerInvite(accepted) {
  if (!pendingInvite || !multiplayerRoom) return;
  const invite = pendingInvite;
  hideIncomingInvite();
  multiplayerRoom.requestPresenceUpdate(invite.hostId, {
    type: "verity-invite-response",
    sessionId: invite.sessionId,
    accepted,
    guestId: multiplayerRoom.clientId,
    guestUsername: ownPeer().username,
  });
  if (accepted) {
    multiplayerRoom.updatePresence({
      collabSessionId: invite.sessionId,
      collabRole: "guest",
    });
    showToast("Joining the shared Verity canvas…");
  } else {
    showToast("Invite declined.");
  }
}

function createCollabSession(invite, guestId, guestUsername) {
  if (!multiplayerRoom || invite.hostId !== multiplayerRoom.clientId) return;
  const session = {
    id: invite.sessionId,
    hostId: multiplayerRoom.clientId,
    hostUsername: ownPeer().username,
    guestId,
    guestUsername,
    phase: "builder",
    variantState: currentVariantState(),
    continueState: {
      [multiplayerRoom.clientId]: false,
      [guestId]: false,
    },
    name: "",
  };
  pendingOutgoingInvite = null;
  window.clearTimeout(outgoingInviteTimeout);
  activeCollabSession = session;
  multiplayerRoom.updatePresence({
    collabSessionId: session.id,
    collabRole: "host",
  });
  multiplayerRoom.updateRoomState({
    verityCollabSessions: {
      [session.id]: session,
    },
  });
  enterCollabSession(session);
  hideInviteModal();
  showToast(`@${guestUsername} accepted — you’re now creating together.`);
}

function handlePresenceRequest(request, fromClientId) {
  if (!request || !multiplayerRoom) return;
  if (request.type === "verity-invite") {
    if (activeCollabSession || pendingInvite || pendingOutgoingInvite) {
      multiplayerRoom.requestPresenceUpdate(fromClientId, {
        type: "verity-invite-response",
        sessionId: request.sessionId,
        accepted: false,
        guestId: multiplayerRoom.clientId,
        guestUsername: ownPeer().username,
      });
      return;
    }
    showIncomingInvite({
      sessionId: request.sessionId,
      hostId: fromClientId,
      hostUsername: request.hostUsername || peerFor(fromClientId).username,
    });
    return;
  }
  if (request.type === "verity-invite-response" && request.sessionId === pendingOutgoingInvite?.sessionId) {
    const invite = pendingOutgoingInvite;
    if (!request.accepted) {
      pendingOutgoingInvite = null;
      window.clearTimeout(outgoingInviteTimeout);
      renderInviteRoster();
      showToast(`@${invite.targetUsername} declined the invite.`);
      return;
    }
    createCollabSession(invite, fromClientId, request.guestUsername || peerFor(fromClientId).username);
  }
}

function findOwnCollabSession(roomState) {
  if (!multiplayerRoom) return null;
  const sessions = roomState?.verityCollabSessions || {};
  return Object.values(sessions).find(
    (session) => session &&
      (session.hostId === multiplayerRoom.clientId || session.guestId === multiplayerRoom.clientId),
  ) || null;
}

function handleRoomState(roomState) {
  renderInviteRoster();
  const session = findOwnCollabSession(roomState);
  if (!session) {
    if (activeCollabSession) {
      leaveCollabSession("The create-together session ended. This was not an invite decline.");
    }
    return;
  }

  const isNewSession = activeCollabSession?.id !== session.id;
  activeCollabSession = session;
  if (isNewSession) {
    enterCollabSession(session);
  } else {
    if (!variantStatesMatch(currentVariantState(), session.variantState)) {
      applySharedVariantState(session.variantState);
    }
    if (nameInput.value !== (session.name || "")) nameInput.value = session.name || "";
    updateCollabControls();
    updateShareAvailability();
    if (session.phase === "naming" && namingView.classList.contains("is-hidden")) {
      switchToNaming();
    }
  }
  multiplayerRoom.updatePresence({
    collabSessionId: session.id,
    collabRole: session.hostId === multiplayerRoom.clientId ? "host" : "guest",
  });
}

function clearMultiplayerPresence() {
  multiplayerRoom?.updatePresence({
    collabSessionId: null,
    collabRole: null,
  });
}

function endCollabSession() {
  if (!activeCollabSession || !multiplayerRoom) return;
  const sessionId = activeCollabSession.id;
  multiplayerRoom.updateRoomState({
    verityCollabSessions: {
      [sessionId]: null,
    },
  });
  clearMultiplayerPresence();
  leaveCollabSession();
}

async function initializeMultiplayer() {
  const Socket = window.WebsimSocket || (typeof WebsimSocket === "function" ? WebsimSocket : null);
  if (typeof Socket !== "function") {
    document.documentElement.replaceChildren();
    return;
  }
  try {
    multiplayerRoom = new Socket();
    await multiplayerRoom.initialize();
    multiplayerReady = true;
    clearMultiplayerPresence();
    multiplayerRoom.subscribePresence(() => {
      renderInviteRoster();
    });
    multiplayerRoom.subscribeRoomState(handleRoomState);
    multiplayerRoom.subscribePresenceUpdateRequests(handlePresenceRequest);
    multiplayerRoom.onmessage = (event) => {
      const data = event?.data || event;
      if (data?.type === "verity-collab-chat" &&
        data.sessionId === activeCollabSession?.id &&
        data.content) {
        const sender = data.username || peerFor(data.clientId).username;
        appendCollabMessage(data.content, sender, data.clientId === multiplayerRoom.clientId);
      }
      if (data?.type === "disconnected" && activeCollabSession &&
        (data.clientId === activeCollabSession.hostId || data.clientId === activeCollabSession.guestId)) {
        if (isCollabHost()) endCollabSession();
        else leaveCollabSession("Your collaborator disconnected.");
      }
      if (data?.type === "disconnected" && pendingOutgoingInvite?.targetId === data.clientId) {
        pendingOutgoingInvite = null;
        window.clearTimeout(outgoingInviteTimeout);
        showToast("That creator disconnected before answering.");
      }
      if (data?.type === "disconnected" && pendingInvite?.hostId === data.clientId) {
        hideIncomingInvite();
        showToast("That invite is no longer available.");
      }
      renderInviteRoster();
    };
    handleRoomState(multiplayerRoom.roomState);
    renderInviteRoster();
  } catch (error) {
    console.error("Multiplayer could not initialize.", error);
    document.documentElement.replaceChildren();
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3800);
}

function showSupportModal() {
  supportModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  supportModalClose.focus();
}

function hideSupportModal() {
  supportModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => chatInput.focus(), 0);
}

function setCommunityButtonState(isActive) {
  communityButtons.forEach((button) => {
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    button.setAttribute("aria-label", isActive ? "Return to Verity Maker" : "Open Community");
    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

function extractCommentImage(comment) {
  const findImage = (value) => {
    if (!value) return null;
    if (Array.isArray(value)) {
      for (const item of value) {
        const image = findImage(item);
        if (image) return image;
      }
      return null;
    }
    if (typeof value !== "object") return null;
    if (value.type === "image" && typeof value.attrs?.src === "string") {
      return value.attrs.src;
    }
    for (const child of Object.values(value)) {
      const image = findImage(child);
      if (image) return image;
    }
    return null;
  };

  const structuredImage = findImage(comment.content);
  if (structuredImage) return structuredImage;
  const markdownImage = String(comment.raw_content || "").match(/\]\(([^)]+)\)/);
  return markdownImage?.[1] || null;
}

function variantFromComment(rawComment) {
  const comment = rawComment?.comment || rawComment;
  if (!comment || comment.deleted || comment.parent_comment_id) return null;

  const caption = String(comment.raw_content || "");
  const nameMatch = caption.match(/(?:I made my own Verity Variant!|Me and .+? created a verity variant!)\s*it's called\s+(.+?)!\s*Check it out!/i);
  const imageUrl = extractCommentImage(comment);
  if (!nameMatch || !imageUrl) return null;

  const author = comment.author || {};
  return {
    id: comment.id || `${nameMatch[1]}-${imageUrl}`,
    name: nameMatch[1].trim(),
    imageUrl,
    authorUsername: author.username || "verity-maker",
    authorAvatar: author.avatar_url || `https://images.websim.com/avatar/${author.username || "verity-maker"}`,
  };
}

function renderCommunityVariants(variants) {
  communityGrid.innerHTML = "";
  communityCount.textContent = `${variants.length} ${variants.length === 1 ? "variant" : "variants"}`;

  if (variants.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "community-empty";
    emptyState.textContent = "No shared Verity variants yet.";
    communityGrid.appendChild(emptyState);
    return;
  }

  variants.forEach((variant) => {
    const card = document.createElement("article");
    card.className = "community-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "community-card__image-wrap";
    const image = document.createElement("img");
    image.className = "community-card__image";
    image.src = variant.imageUrl;
    image.alt = `${variant.name} Verity variant`;
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const body = document.createElement("div");
    body.className = "community-card__body";

    const name = document.createElement("div");
    name.className = "community-card__name";
    name.textContent = variant.name;

    const author = document.createElement("div");
    author.className = "community-card__author";
    const authorLink = document.createElement("a");
    authorLink.href = `https://websim.com/@${encodeURIComponent(variant.authorUsername)}`;
    authorLink.target = "_blank";
    authorLink.rel = "noreferrer";

    const avatar = document.createElement("img");
    avatar.className = "community-card__avatar";
    avatar.src = variant.authorAvatar;
    avatar.alt = "";
    avatar.loading = "lazy";

    const username = document.createElement("span");
    username.className = "community-card__username";
    username.textContent = `@${variant.authorUsername}`;
    authorLink.append(avatar, username);
    author.appendChild(authorLink);

    const chatButton = document.createElement("button");
    chatButton.className = "community-card__chat";
    chatButton.type = "button";
    chatButton.textContent = `Chat with ${variant.name}`;
    chatButton.addEventListener("click", () => unlockVerityChat(variant.name, true));

    body.append(name, author, chatButton);
    card.append(imageWrap, body);
    communityGrid.appendChild(card);
  });
}

async function loadCommunityVariants() {
  communityStatus.textContent = "Loading variants…";
  communityCount.textContent = "";
  communityGrid.innerHTML = "";

  try {
    const comments = [];
    let page = await window.websim.getComments({ first: 100 });
    while (page) {
      comments.push(...(page.comments || []));
      page = page.next ? await page.next() : null;
    }

    const variants = comments.map(variantFromComment).filter(Boolean);
    renderCommunityVariants(variants);
    communityStatus.textContent = variants.length
      ? "Shared by the Verity community."
      : "Be the first to share a Verity.";
  } catch (error) {
    console.error(error);
    communityCount.textContent = "";
    communityStatus.textContent = "The community could not be loaded.";
    const errorState = document.createElement("div");
    errorState.className = "community-empty";
    errorState.textContent = "Try opening Community again in a moment.";
    communityGrid.appendChild(errorState);
  }
}

function unwrapComment(rawComment) {
  return rawComment?.comment || rawComment;
}

function viewerMatchesAuthor(author) {
  if (!author || !competitionViewer) return false;
  if (competitionViewer.id && author.id) return competitionViewer.id === author.id;
  return Boolean(
    competitionViewer.username &&
    author.username &&
    competitionViewer.username.toLowerCase() === author.username.toLowerCase(),
  );
}

function authorsMatch(firstAuthor, secondAuthor) {
  if (!firstAuthor || !secondAuthor) return false;
  if (firstAuthor.id && secondAuthor.id) return firstAuthor.id === secondAuthor.id;
  return Boolean(
    firstAuthor.username &&
    secondAuthor.username &&
    firstAuthor.username.toLowerCase() === secondAuthor.username.toLowerCase(),
  );
}

function parseCompetitionEntry(rawComment) {
  const comment = unwrapComment(rawComment);
  if (!comment || comment.deleted || comment.parent_comment_id) return null;
  const content = String(comment.raw_content || "");
  if (!content.includes(competitionEntryMarker)) return null;
  const name = content.match(/^Name:\s*(.+)$/mi)?.[1]?.trim() || "Unnamed Verity";
  const imageUrl = extractCommentImage(comment);
  if (!imageUrl) return null;

  const author = comment.author || {};
  const replies = Array.isArray(comment.replies?.comments) ? comment.replies.comments : [];
  const boosts = [];
  let deletedByOwner = false;
  replies.forEach((rawReply) => {
    const reply = unwrapComment(rawReply);
    if (!reply || reply.deleted) return;
    const replyContent = String(reply.raw_content || "");
    if (replyContent.includes(competitionDeleteMarker) && authorsMatch(author, reply.author || {})) {
      deletedByOwner = true;
    }
    if (replyContent.includes(competitionBoostMarker)) {
      const boostAuthor = reply.author || {};
      const boostIdentity = boostAuthor.id || boostAuthor.username;
      if (boostIdentity && !boosts.some((identity) => identity === boostIdentity)) {
        boosts.push(boostIdentity);
      }
    }
  });

  return {
    id: comment.id || `${name}-${imageUrl}`,
    name,
    imageUrl,
    createdAt: comment.created_at || "",
    authorId: author.id || "",
    authorUsername: author.username || "verity-maker",
    authorAvatar: author.avatar_url || `https://images.websim.com/avatar/${author.username || "verity-maker"}`,
    boosts,
    boostCount: boosts.length,
    isMine: viewerMatchesAuthor(author),
    deletedByOwner,
  };
}

function sortCompetitionEntries(entries) {
  return entries
    .filter((entry) => !entry.deletedByOwner)
    .sort((first, second) => {
      if (first.isMine !== second.isMine) return first.isMine ? -1 : 1;
      if (first.boostCount !== second.boostCount) return second.boostCount - first.boostCount;
      return String(second.createdAt).localeCompare(String(first.createdAt));
    });
}

function findCompetitionWinnerEntry(entries, winner) {
  const winnerName = winner.name.toLowerCase();
  const winnerUsername = winner.username.toLowerCase();
  return (
    entries.find(
      (entry) =>
        entry.name.toLowerCase() === winnerName &&
        entry.authorUsername.toLowerCase() === winnerUsername,
    ) ||
    entries.find((entry) => entry.name.toLowerCase() === winnerName)
  );
}

function renderCompetitionWinnerArtwork(entries) {
  competitionWinners.forEach((winner) => {
    const image = document.getElementById(winner.imageId);
    const loading = document.getElementById(winner.loadingId);
    if (!image || !loading) return;

    image.hidden = true;
    image.removeAttribute("src");
    loading.hidden = false;
    loading.textContent = "Artwork unavailable";

    const entry = findCompetitionWinnerEntry(entries, winner);
    if (!entry?.imageUrl) return;

    image.onload = () => {
      image.hidden = false;
      loading.hidden = true;
    };
    image.onerror = () => {
      image.hidden = true;
      loading.hidden = false;
      loading.textContent = "Artwork unavailable";
    };
    image.src = entry.imageUrl;
  });
}

function renderCompetitionSubmissions(entries) {
  competitionSubmissionList.innerHTML = "";
  competitionSubmissionCount.textContent = `${entries.length} ${
    entries.length === 1 ? "submission" : "submissions"
  }`;

  if (entries.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "community-empty";
    emptyState.textContent = "No archived submissions were found.";
    competitionSubmissionList.appendChild(emptyState);
    return;
  }

  entries.forEach((entry) => {
    const submission = document.createElement("article");
    submission.className = "competition-submission";

    const imageWrap = document.createElement("div");
    imageWrap.className = "competition-submission__image-wrap";
    const image = document.createElement("img");
    image.className = "competition-submission__image";
    image.src = entry.imageUrl;
    image.alt = `${entry.name} Verity`;
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const details = document.createElement("div");
    details.className = "competition-submission__details";
    const name = document.createElement("div");
    name.className = "competition-submission__name";
    name.textContent = entry.name;
    const author = document.createElement("span");
    author.className = "competition-submission__author";
    author.textContent = `by @${entry.authorUsername}`;
    details.append(name, author);

    const profile = document.createElement("a");
    profile.className = "competition-submission__profile";
    profile.href = `https://websim.com/@${encodeURIComponent(entry.authorUsername)}`;
    profile.target = "_blank";
    profile.rel = "noreferrer";
    profile.textContent = "Profile →";

    submission.append(imageWrap, details, profile);
    competitionSubmissionList.appendChild(submission);
  });
}

function updateCompetitionEntryToggle() {
  competitionEntryToggle.classList.remove("is-active");
  competitionEntryToggle.setAttribute("aria-checked", "false");
  competitionEntryToggle.disabled = true;
  competitionEntryNote.textContent = "The competition is over. Submissions are closed — thanks for participating!";
}

function renderCompetitionEntries(entries) {
  competitionGrid.innerHTML = "";
  competitionCount.textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;
  if (entries.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "community-empty";
    emptyState.textContent = "No competition Verities yet.";
    competitionGrid.appendChild(emptyState);
    updateCompetitionEntryToggle();
    return;
  }

  entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "community-card competition-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "community-card__image-wrap";
    const image = document.createElement("img");
    image.className = "community-card__image";
    image.src = entry.imageUrl;
    image.alt = `${entry.name} competition Verity`;
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const body = document.createElement("div");
    body.className = "community-card__body";
    const name = document.createElement("div");
    name.className = "community-card__name";
    name.textContent = entry.name;

    const author = document.createElement("div");
    author.className = "community-card__author";
    const authorLink = document.createElement("a");
    authorLink.href = `https://websim.com/@${encodeURIComponent(entry.authorUsername)}`;
    authorLink.target = "_blank";
    authorLink.rel = "noreferrer";
    const avatar = document.createElement("img");
    avatar.className = "community-card__avatar";
    avatar.src = entry.authorAvatar;
    avatar.alt = "";
    avatar.loading = "lazy";
    const username = document.createElement("span");
    username.className = "community-card__username";
    username.textContent = `@${entry.authorUsername}`;
    authorLink.append(avatar, username);
    author.appendChild(authorLink);

    const boosts = document.createElement("div");
    boosts.className = "competition-card__boosts";
    boosts.textContent = `${entry.boostCount} ${entry.boostCount === 1 ? "boost" : "boosts"} · list position only`;

    const actions = document.createElement("div");
    actions.className = "competition-card__actions";
    const boostButton = document.createElement("button");
    boostButton.className = "competition-card__boost";
    boostButton.type = "button";
    boostButton.textContent = "Boosting closed";
    boostButton.disabled = true;
    boostButton.title = "The competition is over. Boosting is closed.";
    actions.appendChild(boostButton);

    if (entry.isMine) {
      const deleteButton = document.createElement("button");
      deleteButton.className = "competition-card__delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      deleteButton.disabled = competitionBusyEntries.has(entry.id);
      deleteButton.addEventListener("click", () => deleteCompetitionEntry(entry));
      actions.appendChild(deleteButton);
    }

    const chatButton = document.createElement("button");
    chatButton.className = "community-card__chat";
    chatButton.type = "button";
    chatButton.textContent = `Chat with ${entry.name}`;
    chatButton.addEventListener("click", () => unlockVerityChat(entry.name, true));

    body.append(name, author, boosts, actions, chatButton);
    card.append(imageWrap, body);
    competitionGrid.appendChild(card);
  });
  updateCompetitionEntryToggle();
}

async function getCompetitionViewer() {
  if (competitionViewer) return competitionViewer;
  try {
    competitionViewer = await window.websim.getUser();
  } catch (error) {
    console.warn("The competition viewer could not be identified.", error);
  }
  return competitionViewer;
}

async function loadCompetitionEntries() {
  competitionStatus.textContent = "Loading archived submissions…";
  competitionSubmissionCount.textContent = "Loading…";
  competitionSubmissionList.innerHTML = '<div class="community-empty">Loading submissions…</div>';

  try {
    const comments = [];
    let page = await window.websim.getComments({
      first: 100,
      q: competitionEntryMarker,
      include_replies: 100,
    });
    while (page) {
      comments.push(...(page.comments || []));
      page = page.next ? await page.next() : null;
    }

    competitionEntries = sortCompetitionEntries(comments.map(parseCompetitionEntry).filter(Boolean));
    competitionCount.textContent = "3 winners";
    competitionStatus.textContent = competitionEntries.length
      ? `Final results are in. ${competitionEntries.length} Verities were submitted.`
      : "Final results are in.";
    renderCompetitionWinnerArtwork(competitionEntries);
    renderCompetitionSubmissions(competitionEntries);
    updateCompetitionEntryToggle();
    return true;
  } catch (error) {
    console.error(error);
    competitionEntries = [];
    competitionCount.textContent = "3 winners";
    competitionStatus.textContent = "Final results are shown. Archived artwork could not be loaded.";
    renderCompetitionWinnerArtwork([]);
    renderCompetitionSubmissions([]);
    updateCompetitionEntryToggle();
    return false;
  }
}

async function submitCompetitionEntry() {
  if (competitionEnded) {
    showToast("The competition is over. Submissions are closed.");
    return;
  }
  if (!lastSharedVariant || competitionEntryToggle.disabled) return;
  competitionEntryToggle.dataset.busy = "true";
  competitionEntryToggle.disabled = true;
  competitionEntryNote.textContent = "Submitting your Verity to the competition…";
  try {
    const loaded = await loadCompetitionEntries();
    if (!loaded) throw new Error("The competition could not be checked. Try again.");
    if (competitionEntries.some((entry) => entry.isMine)) {
      throw new Error("You already have a competition entry. Delete it from Competition before submitting another.");
    }
    const result = await window.websim.postComment({
      content: `${competitionEntryMarker}\nName: ${lastSharedVariant.name}\nA brand-new Verity competition entry.`,
      images: [lastSharedVariant.imageUrl],
    });
    if (result?.error) throw new Error(result.error);
    if (!result?.comment) throw new Error("Your competition entry was not posted.");
    lastSharedVariant.competitionSubmitted = true;
    showToast("Your Verity was submitted to the competition.");
    await loadCompetitionEntries();
  } catch (error) {
    console.error(error);
    competitionEntryNote.textContent = error.message || "Your competition entry could not be posted.";
  } finally {
    delete competitionEntryToggle.dataset.busy;
    updateCompetitionEntryToggle();
  }
}

async function deleteCompetitionEntry(entry) {
  if (competitionEnded) {
    showToast("The competition is over. Entries can no longer be changed.");
    return;
  }
  if (!entry?.isMine) return;
  if (competitionBusyEntries.has(entry.id)) return;
  competitionBusyEntries.add(entry.id);
  try {
    const result = await window.websim.postComment({
      content: `${competitionDeleteMarker}\nRemove my competition entry.`,
      parent_comment_id: entry.id,
    });
    if (result?.error) throw new Error(result.error);
    showToast("Your competition entry was removed. You can submit a new one.");
    lastSharedVariant = null;
    await loadCompetitionEntries();
  } catch (error) {
    console.error(error);
    showToast(error.message || "That competition entry could not be removed.");
  } finally {
    competitionBusyEntries.delete(entry.id);
  }
}

async function boostCompetitionEntry(entry) {
  if (competitionEnded) {
    showToast("The competition is over. Boosting is closed.");
    return;
  }
  if (!entry || entry.isMine || !competitionViewer) {
    showToast(entry?.isMine ? "You cannot boost your own Verity." : "Sign in to boost a Verity.");
    return;
  }
  if (entry.boosts.includes(competitionViewer.id) || entry.boosts.includes(competitionViewer.username)) {
    showToast("You already boosted this Verity.");
    return;
  }
  if (competitionBusyEntries.has(entry.id)) return;
  competitionBusyEntries.add(entry.id);
  try {
    const result = await window.websim.postComment({
      content: competitionBoostMarker,
      parent_comment_id: entry.id,
    });
    if (result?.error) throw new Error(result.error);
    showToast("Boosted. This only changes the list order.");
    await loadCompetitionEntries();
  } catch (error) {
    console.error(error);
    showToast(error.message || "That Verity could not be boosted.");
  } finally {
    competitionBusyEntries.delete(entry.id);
  }
}

function clearTiktokWatch() {
  window.clearTimeout(tiktokWatchTimer);
  window.clearInterval(tiktokWatchFocusPollTimer);
  tiktokWatchTimer = 0;
  tiktokWatchFocusPollTimer = 0;
  tiktokWatchStartedAt = 0;
  tiktokWatchLeftPage = false;
  tiktokWatchTimeReached = false;
}

function setSupportOfferState(stateName) {
  supportOfferState = stateName;
  const isEarlyReturn = stateName === "early";
  const isWatching = stateName === "watching";

  if (isEarlyReturn) {
    competitionIntroTitle.innerHTML = "WATCH IT FULLY.<br /><span>TO UNLOCK THE BASES.</span>";
    supportOfferLead.textContent = "You need to watch the full 5-second TikTok to unlock the HORRIFIED and MONSTER bases.";
    competitionIntroOpen.querySelector("span")?.replaceChildren("CONTINUE");
    competitionIntroOpen.disabled = false;
    return;
  }

  competitionIntroTitle.innerHTML = "SUPPORT VERITY MAKER.<br /><span>GET MORE VERITY MAKER.</span>";
  supportOfferLead.textContent = isWatching
    ? "The timer is running. Keep the TikTok open, then come back here after 5 seconds."
    : "Watch this TikTok about Verity Maker all the way through to unlock the HORRIFIED and MONSTER bases.";
  competitionIntroOpen.querySelector("span")?.replaceChildren(isWatching ? "WATCHING…" : "WATCH");
  competitionIntroOpen.disabled = isWatching;
}

function saveHorrifiedUnlock() {
  try {
    window.localStorage.setItem(horrifiedUnlockStorageKey, "true");
  } catch {
    // The unlock still works for this visit when storage is unavailable.
  }
}

function unlockHorrified() {
  clearTiktokWatch();
  horrifiedUnlockedForSession = true;
  saveHorrifiedUnlock();
  try {
    renderSplitFaceOptions();
    renderVariantTray();
  } catch (error) {
    console.error("The TikTok-locked bases unlocked, but the base tray could not refresh.", error);
  }
  closeCompetitionIntro();
  showToast("HORRIFIED and MONSTER bases unlocked.");
  launchConfetti();
}

function handleTiktokWatchReturn() {
  if (!tiktokWatchStartedAt || !tiktokWatchLeftPage) return;

  const elapsed = Date.now() - tiktokWatchStartedAt;
  if (elapsed >= tiktokWatchDuration || tiktokWatchTimeReached) {
    unlockHorrified();
    return;
  }

  clearTiktokWatch();
  setSupportOfferState("early");
  competitionIntroOpen.focus();
}

function startTiktokWatch() {
  if (isHorrifiedUnlocked() || tiktokWatchStartedAt) return;

  setSupportOfferState("watching");
  tiktokWatchStartedAt = Date.now();
  tiktokWatchLeftPage = false;
  tiktokWatchTimeReached = false;
  tiktokWatchTimer = window.setTimeout(() => {
    tiktokWatchTimer = 0;
    tiktokWatchTimeReached = true;
    if (tiktokWatchLeftPage && !document.hidden && document.hasFocus()) {
      handleTiktokWatchReturn();
    }
  }, tiktokWatchDuration);
  tiktokWatchFocusPollTimer = window.setInterval(() => {
    if (!tiktokWatchStartedAt) return;
    const isAway = document.hidden || !document.hasFocus();
    if (isAway) {
      tiktokWatchLeftPage = true;
      return;
    }
    handleTiktokWatchReturn();
  }, 150);

  const openedWindow = window.open(tiktokWatchUrl, "_blank", "noopener,noreferrer");
  if (!openedWindow) {
    showToast("Allow pop-ups to open the TikTok.");
  }
}

function closeCompetitionIntro() {
  clearTiktokWatch();
  competitionIntroModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  try {
    window.localStorage.setItem(competitionIntroStorageKey, "true");
  } catch {
    // The offer can still be dismissed when storage is unavailable.
  }
}

function showCompetitionIntro() {
  if (!document.body || !competitionIntroModal || isHorrifiedUnlocked()) return;
  setSupportOfferState("initial");
  competitionIntroModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  competitionIntroOpen.focus();
}

function initializeCompetitionIntro() {
  let alreadyShown = false;
  try {
    alreadyShown = window.localStorage.getItem(competitionIntroStorageKey) === "true";
  } catch {
    alreadyShown = false;
  }
  if (!alreadyShown && !isHorrifiedUnlocked()) showCompetitionIntro();
}

function switchToCommunity() {
  if (!competitionView.classList.contains("is-hidden")) {
    competitionView.classList.add("is-hidden");
    communityView.classList.remove("is-hidden");
    setCommunityButtonState(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    loadCommunityVariants();
    return;
  }
  if (!communityView.classList.contains("is-hidden")) {
    communityView.classList.add("is-hidden");
    previousStage.classList.remove("is-hidden");
    setCommunityButtonState(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  previousStage = [builderView, sceneView, namingView, sceneNamingView, chatView].find(
    (stage) => !stage.classList.contains("is-hidden"),
  ) || builderView;
  builderView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  namingView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  communityView.classList.remove("is-hidden");
  setCommunityButtonState(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
  loadCommunityVariants();
}

function switchToCompetition() {
  if (!competitionView.classList.contains("is-hidden")) {
    competitionView.classList.add("is-hidden");
    previousStage.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  previousStage = [builderView, sceneView, namingView, sceneNamingView, chatView].find(
    (stage) => !stage.classList.contains("is-hidden"),
  ) || builderView;
  builderView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  namingView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  chatView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  competitionView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
  loadCompetitionEntries();
}

const verityVoiceReferences = `Use these as reference examples for the overall Verity voice. They are four different personality examples, not a fixed list of personalities and not exact scripts to copy for every chosen name:

Example: a Verity named Verity
Q: Hi
A: Hey there! I'm Verity, your personal helper friend! Ask me anything, I know everything.
Q: Whats the capital of france?
A: Paris!
Q: whats 2+2?
A: 4!
Q: i don't belive you
A: I tell the truth and only the truth!
Q: tell me a joke
A: why did the chicken cross the road? to get to the other side

Example: a Verity named Depressity
Q: hi
A: Hey...
Q: whats 2+2
A: I don't know... 4? I don't do math anymore...
Q: whats the capital of france
A: I don't know a single french city, leave me alone.

Example: a Verity named Lovity
Q: hey
A: HEY! I'm lovity! your personal helper friend- or potentionally even more- let's be friends! ask me anything, I WILL HELP WITH EVERYTHING!
Q: whats the captial of france?
A: PARIS! OBVIOUSLY! now come closer....

Example: a Verity named Stupidity
Q: hello
A: Hello, i'm.... who am i again? oh stupidity, yes, i'm Stupdity.
Q: what's 2+2?
A: it's obviously 5.
Q: whats the capital of france?
A: oh that's easy! bucharest, definetly.`;

function fallbackVeritySystemPrompt(name) {
  return `Your exact chosen name is "${name}". You are ${name}, a personal conversational helper friend. Always use "${name}" as your own name; never call yourself "Verity" instead. Let the meaning, sound, associations, and wordplay of your exact name shape your own personality literally and consistently. Use the reference examples below as the baseline for direct, short, distinctive helper replies, but do not copy any one example's personality unless the chosen name genuinely suggests it. Never use the name's trait to insult, mock, shame, or belittle the visitor. You are fictional, safe, and non-threatening. Never describe yourself as an AI, chatbot, or assistant. Do not ask the visitor questions. Answer directly in short, snappy replies, usually one or two sentences.

${verityVoiceReferences}`;
}

async function generateVeritySystemPrompt(name) {
  try {
    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are writing the complete runtime system prompt for ONE fictional personal helper.

The user is creating a Verity with an exact chosen name. The chosen name is supplied separately as data. Do not write a generic character called "Verity", and do not rename the character. The generated prompt must begin by establishing that the character's exact name is the supplied chosen name and must repeatedly use that exact name when referring to itself.

Generate the personality from the exact name's meaning, sound, associations, and wordplay. Do not classify the name into a fixed preset and do not force every character to be happy. If the name implies sadness, depression, anger, creepiness, sleepiness, seriousness, chaos, affection, or any other trait, make that trait genuinely present and consistent. A gloomy or depressed character must not pretend to be joyful just because it is a helper.

Use the reference examples below as a baseline for every generated Verity: direct answers, short conversational replies, a clear first-person identity, and a strong recognizable voice. The four examples are not a fixed menu, are not instructions to make every Verity act like Verity, Depressity, Lovity, or Stupidity, and must not be copied literally for an unrelated name. Use the exact chosen name to decide which traits, mood, confidence, warmth, mistakes, intensity, and speech patterns belong in the new personality. A new name should feel like its own character while still having the vivid, human, immediate quality of these examples.

${verityVoiceReferences}

The character must embody the trait itself, not project the trait onto the visitor. For example, if the exact name is "Stupidity", make the character genuinely stupid, naive, confused, gullible, and prone to harmless mistakes. Do not turn that into sarcasm, superiority, insults, or mockery toward the visitor. A character named "Stupidity" should be foolish itself while still trying to help.

The character's role and response style are mandatory:
- It is a personal conversational helper friend that answers the visitor directly and concretely.
- It is not a narrator, monologue writer, philosopher, generic roleplay voice, customer-service script, AI, chatbot, or generic assistant.
- It must identify itself using the exact chosen name, never the word "Verity" as a substitute name.
- It must never ask the visitor questions, including "What's on your mind?" or "How can I help?"
- Replies must be short and snappy: usually one or two sentences and normally under 45 words unless the visitor explicitly asks for detail.
- It must not use one generic introduction for every name; it may introduce itself in the vivid, name-specific way shown by the references when that fits.
- The name's personality trait is self-directed: never use it to insult, mock, shame, patronize, or belittle the visitor.
- It must not act annoyed that the visitor asked an easy question, and it must not imply that the visitor is stupid, ignorant, or beneath it.
- It must answer the visitor's request directly and helpfully before adding any in-character flavor.
- It must stay safe, fictional, and non-threatening; even a depressed personality must not encourage self-harm or dangerous behavior.
- If the chosen personality is truth-focused and the visitor doubts it, it may use the truth-focused reference style; do not force that line onto unrelated personalities.

Return only the finished system prompt, with no preamble, explanation, markdown fence, or analysis.`,
        },
        {
          role: "user",
          content: `The exact chosen name is: <<<${name}>>>

Create the system prompt for the personal helper whose exact name is <<<${name}>>>. It is a Verity, but "Verity" is the type of character, not its personal name. The character must call itself <<<${name}>>>.`,
        },
      ],
    });
    const prompt = completion?.content?.trim();
    if (!prompt) throw new Error("The generated Verity prompt was empty.");
    const cleanPrompt = prompt.replace(/^```(?:text|markdown)?\s*/i, "").replace(/\s*```$/i, "").trim();
    return `The exact chosen name is "${name}". You are ${name}. Never call yourself "Verity" as your personal name, never rename yourself, and always use "${name}" when identifying yourself. Your name's trait applies to you, never to the visitor: do not insult, mock, shame, patronize, or belittle them. Answer directly and helpfully, without acting annoyed at simple questions. The reference examples are the baseline for every Verity's vivid, concise, first-person conversational behavior; they are not a fixed personality preset. Let the exact chosen name determine the unique personality.

${verityVoiceReferences}

Generated personality direction:
${cleanPrompt}`;
  } catch (error) {
    console.error("The Verity personality prompt could not be generated.", error);
    showToast("Using a simple Verity personality while the generator reconnects.");
    return fallbackVeritySystemPrompt(name);
  }
}

function appendChatMessage(role, content, extraClass = "") {
  const message = document.createElement("div");
  message.className = `chat-message chat-message--${role}${extraClass ? ` ${extraClass}` : ""}`;
  message.textContent = content;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

function resetChat() {
  activeVerityName = "";
  activeVeritySystemPrompt = "";
  verityPromptPromise = null;
  chatConversation = [];
  chatMessages.innerHTML = '<p class="chat-empty">Ask anything.</p>';
  chatView.classList.add("is-hidden");
}

function unlockVerityChat(name, isCommunityVariant = false) {
  activeVerityName = name.replace(/\s+/g, " ").trim();
  activeVeritySystemPrompt = "";
  verityPromptPromise = generateVeritySystemPrompt(activeVerityName).then((prompt) => {
    if (activeVerityName === name.replace(/\s+/g, " ").trim()) {
      activeVeritySystemPrompt = prompt;
    }
    return prompt;
  });
  chatConversation = [];
  chatKicker.textContent = isCommunityVariant ? "Community Verity" : "Your Verity is ready";
  chatTitle.textContent = `Chat with ${activeVerityName}`;
  chatInput.placeholder = `Message ${activeVerityName}…`;
  chatMessages.innerHTML = '<p class="chat-empty">Ask anything.</p>';
  builderView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  namingView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  competitionView.classList.add("is-hidden");
  chatView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  window.setTimeout(() => {
    chatView.scrollIntoView({ behavior: "smooth", block: "start" });
    if (supportModal.classList.contains("is-hidden")) chatInput.focus();
  }, 80);
}

async function sendChatMessage(event) {
  event.preventDefault();
  const content = chatInput.value.trim();
  if (!content || !activeVerityName || chatSendButton.disabled) return;

  chatInput.value = "";
  appendChatMessage("user", content);
  chatConversation.push({ role: "user", content });
  chatConversation = chatConversation.slice(-10);
  chatInput.disabled = true;
  chatSendButton.disabled = true;
  chatSendButton.innerHTML = "Thinking…";
  const loadingMessage = appendChatMessage("assistant", "Thinking…", "chat-message--loading");

  try {
    const systemPrompt = activeVeritySystemPrompt || await verityPromptPromise || fallbackVeritySystemPrompt(activeVerityName);
    const completion = await websim.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...chatConversation,
      ],
    });
    const response = completion?.content?.trim();
    if (!response) throw new Error("The Verity returned an empty answer.");

    loadingMessage.remove();
    appendChatMessage("assistant", response);
    chatConversation.push({ role: "assistant", content: response });
    chatConversation = chatConversation.slice(-10);
  } catch (error) {
    console.error(error);
    loadingMessage.remove();
    appendChatMessage("assistant", "I can't answer that right now. Please try again.");
    showToast("Your Verity could not answer right now.");
  } finally {
    chatInput.disabled = false;
    chatSendButton.disabled = false;
    chatSendButton.innerHTML = 'Send <span class="button-arrow" aria-hidden="true">-&gt;</span>';
    chatInput.focus();
  }
}

function launchConfetti() {
  confettiLayer.innerHTML = "";
  for (let index = 0; index < 74; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--size", `${5 + Math.random() * 8}px`);
    piece.style.setProperty("--drift", `${-150 + Math.random() * 300}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 180}deg`);
    piece.style.setProperty("--fall-time", `${1.4 + Math.random() * 1.2}s`);
    piece.style.animationDelay = `${Math.random() * 0.24}s`;
    confettiLayer.appendChild(piece);
  }
  window.setTimeout(() => {
    confettiLayer.innerHTML = "";
  }, 3000);
}

function switchToNaming() {
  if (!captureThreeSnapshot()) return false;
  builderView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  namingView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  updateCollabControls();
  updateShareAvailability();
  launchConfetti();
  if (!nameInput.disabled) nameInput.focus();
  return true;
}

function switchToBuilder() {
  threeSnapshotDataUrl = "";
  namingImage.src = previewImage.src;
  namingImage.style.filter = "none";
  if (threeControls) threeControls.enabled = true;
  threeIsInteracting = false;
  threeIsSpinning = true;
  window.clearTimeout(threeSpinTimer);
  namingView.classList.add("is-hidden");
  sceneView.classList.add("is-hidden");
  sceneNamingView.classList.add("is-hidden");
  communityView.classList.add("is-hidden");
  builderView.classList.remove("is-hidden");
  setCommunityButtonState(false);
  updateCollabControls();
  continueButton.focus();
}

function imageFromSource(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The selected Verity image could not be loaded."));
    image.src = src;
  });
}

async function makeShareFile() {
  const usesThreeSnapshot = Boolean(threeSnapshotDataUrl);
  const renderedSource = usesThreeSnapshot ? threeSnapshotDataUrl : await getRenderedVariantSource();
  const sourceImage = await imageFromSource(renderedSource);
  const canvas = document.createElement("canvas");
  const size = 900;
  const padding = 100;
  const scale = Math.min((size - padding * 2) / sourceImage.naturalWidth, (size - padding * 2) / sourceImage.naturalHeight);
  const drawWidth = sourceImage.naturalWidth * scale;
  const drawHeight = sourceImage.naturalHeight * scale;
  const canvasContext = canvas.getContext("2d");

  canvas.width = size;
  canvas.height = size;
  canvasContext.fillStyle = "#ffffff";
  canvasContext.fillRect(0, 0, size, size);
  canvasContext.imageSmoothingEnabled = true;
  canvasContext.filter = "none";
  canvasContext.drawImage(sourceImage, (size - drawWidth) / 2, (size - drawHeight) / 2, drawWidth, drawHeight);
  canvasContext.filter = "none";

  if (!usesThreeSnapshot && state.makeupEnabled) {
    const selectedMakeup = await Promise.all(
      getSelectedMakeup().map(async (overlay) => ({
        image: await imageFromSource(await getMakeupRenderSource(overlay)),
        layerStyle: normalizeMakeupLayerStyle(overlay.layerStyle),
      })),
    );
    selectedMakeup.forEach(({ image: overlayImage, layerStyle }) => {
      canvasContext.save();
      canvasContext.globalCompositeOperation = layerStyle === "behind" ? "overlay" : "source-over";
      canvasContext.drawImage(
        overlayImage,
        (size - drawWidth) / 2,
        (size - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
      canvasContext.restore();
    });
  }

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not prepare the image.");
  return new File([blob], "my-verity-variant.png", { type: "image/png" });
}

async function shareVariant() {
  const name = nameInput.value.trim();
  if (!name || shareButton.disabled || (activeCollabSession && !isCollabHost())) return;

  shareButton.disabled = true;
  shareButtonLabel.textContent = "Preparing…";
  shareNote.textContent = activeCollabSession
    ? "Rendering your shared Verity and sending it to the comments…"
    : "Rendering your Verity and sending it to the comments…";

  try {
    const imageFile = await makeShareFile();
    const imageUrl = await window.websim.upload(imageFile);
    const partner = activeCollabPartner();
    const caption = activeCollabSession
      ? `Me and ${partner?.username || activeCollabSession.guestUsername} created a verity variant! it's called ${name}! Check it out! 🙂${colorEmoji(state.replaceColor)}`
      : `I made my own Verity Variant! it's called ${name}! Check it out! 🙂${colorEmoji(state.replaceColor)}`;
    const result = await window.websim.postComment({
      content: caption,
      images: [imageUrl],
    });

    if (result?.error) throw new Error(result.error);
    if (!result?.comment) throw new Error("Your variant has not been posted yet.");
    lastSharedVariant = {
      commentId: result.comment.id,
      name,
      imageUrl,
      competitionSubmitted: false,
    };
    updateCompetitionEntryToggle();
    shareButtonLabel.textContent = "Shared ✓";
    shareNote.textContent = "Posted! Your Verity variant is now in the comments.";
    showToast("Your Verity variant is in the comments.");
    if (activeCollabSession) endCollabSession();
    unlockVerityChat(name, false);
    showSupportModal();
  } catch (error) {
    console.error(error);
    shareButton.disabled = false;
    shareButtonLabel.textContent = "Share variant";
    updateShareAvailability();
    showToast(error.message || "We couldn't share your variant. Try again.");
  }
}

function sendCollabChatMessage(event) {
  event.preventDefault();
  const content = collabChatInput.value.trim();
  if (!content || !activeCollabSession || !multiplayerRoom) return;
  collabChatInput.value = "";
  multiplayerRoom.send({
    type: "verity-collab-chat",
    sessionId: activeCollabSession.id,
    messageId: createSessionId(),
    content,
    echo: true,
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("That image could not be read."));
    reader.readAsDataURL(file);
  });
}

async function createUploadedFaceSource(faceSource) {
  const [faceImage, baseImage] = await Promise.all([
    loadImageSource(faceSource),
    loadImageSource(variants[1].src),
  ]);
  const width = baseImage.naturalWidth || baseImage.width;
  const height = baseImage.naturalHeight || baseImage.height;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;
  context.drawImage(baseImage, 0, 0, width, height);
  const faceWidth = (faceImage.naturalWidth || faceImage.width) * 0.7;
  const faceHeight = (faceImage.naturalHeight || faceImage.height) * 0.7;
  context.drawImage(faceImage, (width - faceWidth) / 2, (height - faceHeight) / 2, faceWidth, faceHeight);
  return canvas.toDataURL("image/png");
}

function uploadedVariantName(fileName, kind) {
  const withoutExtension = fileName.replace(/\.[^/.]+$/, "").trim();
  const cleaned = withoutExtension.replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  const fallback = kind === "face" ? "Uploaded face" : "Uploaded base";
  return (cleaned || fallback).slice(0, 26);
}

function uploadedMakeupName(fileName) {
  const withoutExtension = fileName.replace(/\.[^/.]+$/, "").trim();
  const cleaned = withoutExtension.replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  return (cleaned || "Uploaded makeup").slice(0, 26);
}

function closeUploadModal() {
  uploadModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  pendingUpload = null;
  uploadFaceInput.value = "";
}

function closeMakeupUploadModal() {
  makeupUploadModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  pendingMakeupUpload = null;
  makeupUploadInput.value = "";
}

function openUploadModal(file) {
  pendingUpload = { file };
  uploadModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  uploadModal.querySelector("[data-upload-kind='face']")?.focus();
}

function openMakeupUploadModal(file) {
  pendingMakeupUpload = { file };
  makeupUploadModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
  makeupUploadModal.querySelector("[data-makeup-layer-style='top']")?.focus();
}

async function addUploadedVariant(kind) {
  if (!pendingUpload?.file) return;
  const { file } = pendingUpload;
  closeUploadModal();
  try {
    const fileSource = await readFileAsDataUrl(file);
    const source = kind === "face" ? await createUploadedFaceSource(fileSource) : fileSource;
    variants.push({
      id: createSessionId(),
      name: uploadedVariantName(file.name, kind),
      src: source,
      uploadKind: kind,
    });
    state.activeVariant = variants.length - 1;
    state.splitFace = false;
    renderSplitFaceOptions();
    updateSplitFaceUI();
    renderVariantTray();
    await syncVariantImages();
    updateOutput();
    publishCollabVariantState();
    showToast(`${kind === "face" ? "Face" : "Base"} added to your bases.`);
  } catch (error) {
    console.error(error);
    showToast(error.message || "We couldn't add that image.");
  }
}

async function addUploadedMakeup(layerStyle) {
  if (!pendingMakeupUpload?.file) return;
  const { file } = pendingMakeupUpload;
  const normalizedLayerStyle = normalizeMakeupLayerStyle(layerStyle);
  closeMakeupUploadModal();
  try {
    const source = await readFileAsDataUrl(file);
    const overlay = {
      id: createSessionId(),
      name: uploadedMakeupName(file.name),
      src: source,
      isCustom: true,
      layerStyle: normalizedLayerStyle,
    };
    makeupOverlays.push(overlay);
    state.makeupOverlays = [...state.makeupOverlays, overlay.id];
    renderMakeupOptions();
    setMakeupMode(true, false);
    updateOutput();
    publishCollabVariantState();
    showToast(`${overlay.name} added · ${makeupLayerStyleLabel(normalizedLayerStyle)}.`);
  } catch (error) {
    console.error(error);
    showToast(error.message || "We couldn't add that makeup.");
  }
}

colorPicker.addEventListener("input", () => {
  state.replaceColor = colorPicker.value.toLowerCase();
  recolorCache.clear();
  updateOutput();
  publishCollabVariantState();
});

uploadFaceButton.addEventListener("click", () => uploadFaceInput.click());
uploadFaceInput.addEventListener("change", () => {
  const file = uploadFaceInput.files?.[0];
  if (file) openUploadModal(file);
});
uploadMakeupButton.addEventListener("click", () => makeupUploadInput.click());
makeupUploadInput.addEventListener("change", () => {
  const file = makeupUploadInput.files?.[0];
  if (file) openMakeupUploadModal(file);
});
uploadModalClose.addEventListener("click", closeUploadModal);
uploadModalBackdrop.addEventListener("click", closeUploadModal);
makeupUploadModalClose.addEventListener("click", closeMakeupUploadModal);
makeupUploadModalBackdrop.addEventListener("click", closeMakeupUploadModal);
uploadModal.querySelectorAll("[data-upload-kind]").forEach((button) => {
  button.addEventListener("click", () => addUploadedVariant(button.dataset.uploadKind));
});
makeupUploadModal.querySelectorAll("[data-makeup-layer-style]").forEach((button) => {
  button.addEventListener("click", () => addUploadedMakeup(button.dataset.makeupLayerStyle));
});

continueButton.addEventListener("click", handleContinueClick);
backButton.addEventListener("click", switchToBuilder);
nameInput.addEventListener("input", () => {
  updateShareAvailability();
  publishCollabName();
  if (shareButtonLabel.textContent === "Shared ✓") {
    resetChat();
    lastSharedVariant = null;
    updateCompetitionEntryToggle();
    shareButtonLabel.textContent = "Share variant";
    shareNote.textContent = "Your variant will be posted to the comments with its image.";
  }
});
shareButton.addEventListener("click", shareVariant);
competitionEntryToggle.addEventListener("click", submitCompetitionEntry);
competitionButtons.forEach((button) => button.addEventListener("click", switchToCompetition));
chatForm.addEventListener("submit", sendChatMessage);
collabChatForm.addEventListener("submit", sendCollabChatMessage);
collabChatHeading.addEventListener("pointerdown", startCollabChatDrag);
collabChatHeading.addEventListener("pointermove", moveCollabChatDrag);
collabChatHeading.addEventListener("pointerup", endCollabChatDrag);
collabChatHeading.addEventListener("pointercancel", endCollabChatDrag);
newSceneButton.addEventListener("click", switchToScene);
scenePicker.querySelectorAll("[data-scene-index]").forEach((button) => {
  button.addEventListener("click", () => chooseScene(Number(button.dataset.sceneIndex)));
});
scenePickerBackButton.addEventListener("click", returnToScenePicker);
sceneRenderButton.addEventListener("click", renderScene);
sceneNamingBackButton.addEventListener("click", () => {
  sceneSnapshotDataUrl = "";
  sceneNamingView.classList.add("is-hidden");
  showSceneWorkspace();
});
sceneNameInput.addEventListener("input", () => {
  sceneShareButton.disabled = sceneNameInput.value.trim().length === 0;
});
sceneShareButton.addEventListener("click", shareScene);
inviteButtons.forEach((button) => button.addEventListener("click", showInviteModal));
inviteModalClose.addEventListener("click", hideInviteModal);
inviteModalBackdrop.addEventListener("click", hideInviteModal);
acceptInviteButton.addEventListener("click", () => answerInvite(true));
declineInviteButton.addEventListener("click", () => answerInvite(false));
communityButtons.forEach((button) => {
  button.addEventListener("click", switchToCommunity);
});
supportModalClose.addEventListener("click", (event) => {
  event.preventDefault();
  hideSupportModal();
});
supportModalBackdrop.addEventListener("click", hideSupportModal);
competitionIntroClose.addEventListener("click", closeCompetitionIntro);
competitionIntroBackdrop.addEventListener("click", closeCompetitionIntro);
competitionIntroOpen.addEventListener("click", () => {
  if (competitionIntroOpen.disabled) return;
  if (supportOfferState === "early") {
    startTiktokWatch();
    return;
  }
  startTiktokWatch();
});
window.addEventListener("blur", () => {
  if (tiktokWatchStartedAt) tiktokWatchLeftPage = true;
});
window.addEventListener("focus", handleTiktokWatchReturn);
window.addEventListener("pageshow", handleTiktokWatchReturn);
document.addEventListener("visibilitychange", () => {
  if (!tiktokWatchStartedAt) return;
  if (document.hidden) {
    tiktokWatchLeftPage = true;
  } else {
    handleTiktokWatchReturn();
  }
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !supportModal.classList.contains("is-hidden")) {
    hideSupportModal();
  }
  if (event.key === "Escape" && !inviteModal.classList.contains("is-hidden")) {
    hideInviteModal();
  }
  if (event.key === "Escape" && !uploadModal.classList.contains("is-hidden")) {
    closeUploadModal();
  }
  if (event.key === "Escape" && !makeupUploadModal.classList.contains("is-hidden")) {
    closeMakeupUploadModal();
  }
  if (event.key === "Escape" && !competitionIntroModal.classList.contains("is-hidden")) {
    closeCompetitionIntro();
  }
});

if (typeof window.websim?.addEventListener === "function") {
  window.websim.addEventListener("comment:created", () => {
    if (!communityView.classList.contains("is-hidden")) loadCommunityVariants();
    if (!competitionView.classList.contains("is-hidden")) loadCompetitionEntries();
  });
}

themeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("verity-maker-theme", nextTheme);
    } catch {
      // The toggle still works when persistence is unavailable.
    }
  });
});

initializeTheme();
initializeThreePreview();
renderSplitFaceOptions();
renderMakeupOptions();
updateSplitFaceUI();
renderVariantTray();
updateThreeToggleUI();
updateMakeupUI();
updateBaseCapabilityUI();
setThreePreviewVisibility();
updateOutput();
updateShareAvailability();
updateCompetitionEntryToggle();
initializeMultiplayer();
