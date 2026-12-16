"use client";

import {
  Accessibility, Maximize2, Minimize2, Pause, Play, Printer, Settings2,
  Square, Volume2, X
} from "lucide-react";
import {
  type ReactNode, useCallback, useEffect, useRef, useState
} from "react";
import { useUserPreferences, type UserPreferences } from "./user-preferences-provider";

interface PageContentProps {
  children: ReactNode;
  pageTitle: string;
  speechLanguage?: string;
}

const CHUNK_LIMIT = 220;

function splitSpeechText(text: string, limit = CHUNK_LIMIT) {
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const clean = sentence.trim();
    if (!clean) continue;
    if ((current + " " + clean).trim().length <= limit) {
      current = (current + " " + clean).trim();
    } else {
      if (current) chunks.push(current);
      if (clean.length <= limit) current = clean;
      else {
        const words = clean.split(/\s+/);
        current = "";
        let part = "";
        for (const word of words) {
          if ((part + " " + word).trim().length > limit) {
            if (part) chunks.push(part);
            part = word;
          } else part = (part + " " + word).trim();
        }
        current = part;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function PageContent({ children, pageTitle, speechLanguage = "en-NG" }: PageContentProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef(0);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const shouldContinueRef = useRef(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const [speechMessage, setSpeechMessage] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { preferences, updatePreferences, persistence } = useUserPreferences();

  useEffect(() => {
    setSpeechAvailable(typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined");
    const handleFullscreenChange = () => setIsFullscreen(document.fullscreenElement === panelRef.current);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const stopReading = useCallback((announce = true) => {
    shouldContinueRef.current = false;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    activeUtteranceRef.current = null;
    setIsSpeaking(false);
    setIsPaused(false);
    if (announce) setSpeechMessage("Reading stopped.");
  }, []);

  const speakNextChunkRef = useRef<() => void>(() => undefined);
  const speakNextChunk = useCallback(() => {
    if (!shouldContinueRef.current || !chunksRef.current[chunkIndexRef.current]) {
      shouldContinueRef.current = false;
      setIsSpeaking(false);
      setIsPaused(false);
      activeUtteranceRef.current = null;
      setSpeechMessage("Finished reading page content.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunksRef.current[chunkIndexRef.current]);
    utterance.lang = speechLanguage;
    utterance.rate = preferences.speechRate;
    utterance.pitch = 1;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setSpeechMessage(`Reading section ${chunkIndexRef.current + 1} of ${chunksRef.current.length}.`);
    };
    utterance.onend = () => {
      if (!shouldContinueRef.current) return;
      chunkIndexRef.current += 1;
      speakNextChunkRef.current();
    };
    utterance.onerror = (event) => {
      if (event.error === "canceled" || event.error === "interrupted") return;
      shouldContinueRef.current = false;
      setIsSpeaking(false);
      setIsPaused(false);
      setSpeechMessage("Speech playback stopped because the browser reported an error. Press Listen to try again.");
    };
    activeUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [preferences.speechRate, speechLanguage]);
  speakNextChunkRef.current = speakNextChunk;

  const startReading = useCallback(() => {
    if (!articleRef.current || !("speechSynthesis" in window)) {
      setSpeechMessage("Text-to-speech is not available in this browser.");
      return;
    }
    const text = Array.from(articleRef.current.querySelectorAll<HTMLElement>("h1, h2, h3, h4, p, li, blockquote, figcaption"))
      .filter(element => !element.closest("[data-speech-exclude='true']"))
      .map(element => element.innerText.trim()).filter(Boolean).join(". ");
    if (!text) {
      setSpeechMessage("There is no readable text in this page content.");
      return;
    }
    window.speechSynthesis.cancel();
    chunksRef.current = splitSpeechText(text);
    chunkIndexRef.current = 0;
    shouldContinueRef.current = true;
    setIsSpeaking(true);
    setIsPaused(false);
    setSpeechMessage("Starting page narration.");
    // A short delay lets Chromium clear a canceled utterance before queueing the first chunk.
    window.setTimeout(() => { if (shouldContinueRef.current) speakNextChunk(); }, 80);
  }, [speakNextChunk]);

  const togglePause = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    if (isPaused || window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setSpeechMessage("Reading resumed.");
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setSpeechMessage("Reading paused.");
    }
  }, [isPaused]);

  const toggleFullscreen = useCallback(async () => {
    const panel = panelRef.current;
    if (!panel) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (panel.requestFullscreen) await panel.requestFullscreen();
      else setSpeechMessage("Fullscreen is not supported by this browser.");
    } catch {
      setSpeechMessage("The browser could not open fullscreen mode.");
    }
  }, []);

  const printContent = useCallback(() => { stopReading(false); window.print(); }, [stopReading]);

  return (
    <div ref={panelRef} className={`page-content-panel ${isFullscreen ? "page-content-panel--fullscreen" : ""}`} aria-label={`${pageTitle} content and reading tools`}>
      
      <div className="page-content-toolbar" role="region" aria-label="Page content tools" data-speech-exclude="true">
        <div className="page-content-toolbar__label"><Volume2 size={17} aria-hidden="true" /><span>Reading & display tools</span></div>
        <div className="page-content-toolbar__label">Yes</div>
        <div className="page-content-toolbar__actions">
          {!isSpeaking ? (
            <button type="button" onClick={startReading} disabled={!speechAvailable} className="content-tool-button" aria-label="Read page content aloud"><Play size={16} aria-hidden="true" /><span>Listen</span></button>
          ) : (
            <>
              <button type="button" onClick={togglePause} className="content-tool-button" aria-label={isPaused ? "Resume reading" : "Pause reading"}><span>{isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</span><span>{isPaused ? "Resume" : "Pause"}</span></button>
              <button type="button" onClick={() => stopReading()} className="content-tool-button" aria-label="Stop reading"><Square size={15} aria-hidden="true" /><span>Stop</span></button>
            </>
          )}
          <button type="button" onClick={toggleFullscreen} className="content-tool-button" aria-label={isFullscreen ? "Exit fullscreen content" : "View content fullscreen"} aria-pressed={isFullscreen}>{isFullscreen ? <Minimize2 size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}<span>{isFullscreen ? "Exit fullscreen" : "Fullscreen"}</span></button>
          <button type="button" onClick={printContent} className="content-tool-button" aria-label="Print page content only"><Printer size={16} aria-hidden="true" /><span>Print</span></button>
          <button type="button" onClick={() => setSettingsOpen(value => !value)} className="content-tool-button" aria-expanded={settingsOpen} aria-controls="accessibility-settings"><Accessibility size={16} aria-hidden="true" /><span>Accessibility</span></button>
        </div>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{speechMessage || (speechAvailable ? "Text-to-speech is available." : "Text-to-speech is not available in this browser.")}</p>
      </div>

      {settingsOpen && (
        <section id="accessibility-settings" className="accessibility-settings" aria-label="Appearance and accessibility settings" data-speech-exclude="true">
          <div className="accessibility-settings__heading"><h2><Settings2 size={17} aria-hidden="true" /> Display & accessibility</h2><button type="button" className="settings-close" onClick={() => setSettingsOpen(false)} aria-label="Close accessibility settings"><X size={18}/></button></div>
          <p className="settings-persistence-note" role="status">{persistence === "backend" ? "Your preferences are syncing with your account." : persistence === "loading" ? "Loading saved preferences…" : "Preferences are saved in this browser. Account syncing requires the authenticated preferences API."}</p>
          <div className="accessibility-settings__grid">
            <fieldset><legend>Colour theme</legend><div className="settings-options">
              {(["light", "dark", "grey"] as const).map(theme => <button key={theme} type="button" className={`settings-choice theme-choice theme-choice--${theme}`} aria-pressed={preferences.theme === theme} onClick={() => updatePreferences({ theme })}>{theme[0].toUpperCase() + theme.slice(1)}</button>)}
            </div></fieldset>
            <fieldset><legend>Text size</legend><select value={preferences.textSize} onChange={event => updatePreferences({ textSize: event.target.value as UserPreferences["textSize"] })} aria-label="Text size"><option value="small">Small</option><option value="normal">Normal</option><option value="large">Large</option><option value="larger">Extra large</option><option value="largest">Largest</option></select></fieldset>
            <fieldset><legend>Line spacing</legend><select value={preferences.lineSpacing} onChange={event => updatePreferences({ lineSpacing: event.target.value as UserPreferences["lineSpacing"] })} aria-label="Line spacing"><option value="normal">Normal</option><option value="relaxed">Relaxed</option><option value="loose">Loose</option></select></fieldset>
            <fieldset><legend>Speech speed: {preferences.speechRate.toFixed(1)}×</legend><input type="range" min="0.7" max="2" step="0.1" value={preferences.speechRate} onChange={event => updatePreferences({ speechRate: Number(event.target.value) })} aria-label="Text-to-speech speed" /></fieldset>
            <label className="settings-toggle"><input type="checkbox" checked={preferences.highContrast} onChange={event => updatePreferences({ highContrast: event.target.checked })}/> High contrast</label>
            <label className="settings-toggle"><input type="checkbox" checked={preferences.reducedMotion} onChange={event => updatePreferences({ reducedMotion: event.target.checked })}/> Reduce motion</label>
            <label className="settings-toggle"><input type="checkbox" checked={preferences.readingWidth === "wide"} onChange={event => updatePreferences({ readingWidth: event.target.checked ? "wide" : "normal" })}/> Wider reading layout</label>
            <button type="button" className="settings-reset" onClick={() => { updatePreferences({ theme: "light", textSize: "normal", lineSpacing: "relaxed", highContrast: false, reducedMotion: false, readingWidth: "normal", speechRate: 1 }); }}>Reset display settings</button>
          </div>
        </section>
      )}

      <article ref={articleRef} className="page-content-printable" aria-label={pageTitle}>{children}</article>
    </div>
  );
}
