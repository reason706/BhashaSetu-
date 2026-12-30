import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Volume2,
  Turtle,
  Bookmark,
  BookmarkCheck,
  Mic,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Languages,
  Check,
  Award,
  Eye,
  EyeOff,
  Search,
  BookMarked,
  Printer,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  X,
  Play,
  Square,
  Puzzle,
  Headphones,
  AlertTriangle,
  Plus,
  Trash2,
  FileText,
  XCircle,
  MoreVertical,
  BookOpen,
  PenLine,
  Shuffle,
  Clock,
  Layers,
  Info,
  Download,
  Ear,
  PenTool,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import {
  LectureUnit,
  VocabularyItem,
  PronunciationItem,
  GrammaticalRole,
  ModuleScoreRecord,
  LanguageMode,
  MistakeItem,
} from '../types/curriculum';
import { speechService, PronunciationResult } from '../services/speech';
import {
  ENGLISH_USAGE_TIPS,
  ENGLISH_PRONUNCIATION_RULES,
  ENGLISH_SPELLING_EXPLANATIONS,
  ENGLISH_QUIZ_EXPLANATIONS,
  ENGLISH_GRAMMAR_CONTENT,
} from '../utils/englishExplanations';
import { getMassiveLexicon } from '../data/massiveLexicon';
import { CORE_SYLLABUS } from '../data/syllabus';
import { WordPhoneticsPopover } from './ui/ResponsivePrimitives';
import { toast } from 'sonner';
import { levelInfo } from '../data/course/levels';
import { buildLessonCheck, buildPartTest, buildWarmUp } from '../data/course/lessonQuiz';
import { LessonSoundCards, PhoneticsLink, ReadAndWrite, SoundItOut } from './learn/LessonExtras';
import { QuizAnswer, QuizItem, QuizResult, QuizRunner } from './learn/QuizRunner';
import {
  scrollBehavior,
  useModalBehavior,
  backdropDismiss,
  MODAL_BACKDROP_CLASS,
} from '../hooks/useModalBehavior';

interface LecturePlayerProps {
  lecture: LectureUnit;
  allLectures?: LectureUnit[];
  savedWordIds: string[];
  masteredWordIds?: string[];
  lectureNote?: string;
  completedUnitIds?: string[];
  completedSteps?: number[];
  mistakeNotebook?: MistakeItem[];
  preferredSpeechRate: number;
  languageMode: LanguageMode;
  isCompleted: boolean;
  initialStep?: ModuleStep;
  onToggleSaveWord: (wordId: string) => void;
  onToggleMasteredWord?: (wordId: string) => void;
  onUpdateLectureNote?: (lectureId: string, note: string) => void;
  onCompleteLecture: (scoreRecord: ModuleScoreRecord) => void;
  onCompleteStep?: (lectureId: string, stepIndex: number) => void;
  onSelectLecture?: (lectureId: string, step?: ModuleStep) => void;
  onRecordMistake?: (mistake: Omit<MistakeItem, 'id' | 'consecutiveCorrect' | 'createdAt'>) => void;
  onPracticeMistake?: (mistakeId: string, wasCorrect: boolean) => void;
  onRemoveMistake?: (mistakeId: string) => void;
  onUpdateMistakeNote?: (mistakeId: string, userNote: string) => void;
  onUpdateWordSRS?: (wordId: string, wasCorrect: boolean) => void;
  onBackToDashboard: () => void;
  onOpenSectionDictionary?: (lectureNumber: number) => void;
  onOpenPhonetics?: (unit: number) => void;
}

export type ModuleStep = 0 | 1 | 2 | 3 | 4;

const MODULE_TABS: {
  step: ModuleStep;
  number: string;
  label: string;
  shortLabel: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { step: 0, number: '1', label: 'Vocab', shortLabel: 'Vocab', description: 'New words, one card at a time', Icon: BookOpen },
  { step: 1, number: '2', label: 'Speak', shortLabel: 'Speak', description: 'Syllables, stress & voice check', Icon: Mic },
  { step: 2, number: '3', label: 'Spell', shortLabel: 'Spell', description: 'One rule, dictation and quizzes', Icon: PenLine },
  { step: 3, number: '4', label: 'Grammar', shortLabel: 'Grammar', description: 'Word order, builder and quiz', Icon: Shuffle },
  { step: 4, number: '5', label: 'Dialogue', shortLabel: 'Dialogue', description: 'Listen, then play a role', Icon: MessageSquare },
];

const ROLE_STYLES: Record<
  GrammaticalRole,
  { border: string; bg: string; activeBg: string; text: string; label: string; labelNepali: string }
> = {
  Subject: {
    border: 'border-sky-300 dark:border-sky-700',
    bg: 'bg-[#E9F2F8] dark:bg-sky-950/40',
    activeBg: 'bg-sky-100 dark:bg-sky-900/70 ring-2 ring-sky-500',
    text: 'text-[#1E4E68] dark:text-sky-200',
    label: 'Subject',
    labelNepali: 'Subject · कर्ता',
  },
  Verb: {
    border: 'border-[#9E2A2B]/35 dark:border-[#F87171]/40',
    bg: 'bg-[#F8EAE7] dark:bg-[#9E2A2B]/20',
    activeBg: 'bg-[#9E2A2B]/15 dark:bg-[#9E2A2B]/30 ring-2 ring-[#9E2A2B]',
    text: 'text-[#9E2A2B] dark:text-[#FCA5A5]',
    label: 'Verb',
    labelNepali: 'Verb · क्रिया',
  },
  Object: {
    border: 'border-amber-300 dark:border-amber-700',
    bg: 'bg-[#F6EFE2] dark:bg-amber-950/40',
    activeBg: 'bg-amber-100 dark:bg-amber-900/70 ring-2 ring-amber-500',
    text: 'text-[#735122] dark:text-amber-200',
    label: 'Object',
    labelNepali: 'Object · कर्म',
  },
  Modifier: {
    border: 'border-emerald-300 dark:border-emerald-700',
    bg: 'bg-[#E7F1EC] dark:bg-emerald-950/40',
    activeBg: 'bg-emerald-100 dark:bg-emerald-900/70 ring-2 ring-emerald-600',
    text: 'text-[#2D6A4F] dark:text-emerald-200',
    label: 'Modifier',
    labelNepali: 'Modifier · क्रियाविशेषण',
  },
  Connector: {
    border: 'border-purple-300 dark:border-purple-700',
    bg: 'bg-purple-50/70 dark:bg-purple-950/40',
    activeBg: 'bg-purple-100 dark:bg-purple-900/70 ring-2 ring-purple-500',
    text: 'text-purple-900 dark:text-purple-200',
    label: 'Connector',
    labelNepali: 'Connector · संयोजक',
  },
};

export const LecturePlayer: React.FC<LecturePlayerProps> = ({
  lecture,
  allLectures = CORE_SYLLABUS,
  savedWordIds,
  masteredWordIds = [],
  lectureNote = '',
  completedUnitIds = [],
  completedSteps = [],
  mistakeNotebook = [],
  preferredSpeechRate,
  languageMode,
  isCompleted,
  initialStep = 0,
  onToggleSaveWord,
  onToggleMasteredWord,
  onUpdateLectureNote,
  onCompleteLecture,
  onCompleteStep,
  onSelectLecture,
  onRecordMistake,
  onPracticeMistake,
  onRemoveMistake,
  onUpdateMistakeNote,
  onUpdateWordSRS,
  onBackToDashboard,
  onOpenSectionDictionary,
  onOpenPhonetics,
}) => {
  const [activeModule, setActiveModule] = useState<ModuleStep>(initialStep);
  const [showIntroCover, setShowIntroCover] = useState<boolean>(
    () => initialStep === 0 && !isCompleted && completedSteps.length === 0
  );
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [revealedNepaliWordIds, setRevealedNepaliWordIds] = useState<Record<string, boolean>>({});
  const [showSyntaxNepali, setShowSyntaxNepali] = useState<boolean>(languageMode !== 'english-only');
  const [showExtendedBank, setShowExtendedBank] = useState(false);
  const [bankQuery, setBankQuery] = useState('');
  const [bankCategoryFilter, setBankCategoryFilter] = useState<'all' | 'silent' | 'saved'>('all');
  const [bankPage, setBankPage] = useState(1);

  // Step 01: Swipeable Flashcard Index & Self-Test Mode
  const [currentVocabIdx, setCurrentVocabIdx] = useState(0);
  const [visibleVocabCount, setVisibleVocabCount] = useState(12);
  const [selfTestMaskWords, setSelfTestMaskWords] = useState(false);
  const [unmaskedWordIds, setUnmaskedWordIds] = useState<Record<string, boolean>>({});

  // Step 02: Swipeable Pronunciation Lab Card Index & Speed / Self-Check
  const [currentPronIdx, setCurrentPronIdx] = useState(0);
  const [pronCardSpeed, setPronCardSpeed] = useState<0.5 | 0.75 | 1.0>(1.0);
  const [showVoiceTextFallback, setShowVoiceTextFallback] = useState(false);
  const [voiceSelfCheckText, setVoiceSelfCheckText] = useState('');
  const [voiceSelfCheckResult, setVoiceSelfCheckResult] = useState<string | null>(null);

  // Step 03: Paginated Spelling Mini-Quiz & Silent-Letter Pattern Bank
  const [currentSpellQuizIdx, setCurrentSpellQuizIdx] = useState(0);
  const [selectedPatternIdx, setSelectedPatternIdx] = useState(0);

  // Step 04: Sentence Structure Mapper Mode, Paginated Capstone & Spot the Error
  const [mapperMode, setMapperMode] = useState<'action' | 'adverb'>('action');
  const [showNepaliGrammarExpl, setShowNepaliGrammarExpl] = useState(true);
  const [currentGrammarQuizIdx, setCurrentGrammarQuizIdx] = useState(0);
  const [currentSpotErrorIdx, setCurrentSpotErrorIdx] = useState(0);
  const [spotErrorAnswers, setSpotErrorAnswers] = useState<Record<string, string>>({});

  // Step 05: Paginated Dialogue Comprehension & Key Phrases Saved
  const [currentDialogueQuizIdx, setCurrentDialogueQuizIdx] = useState(0);
  const [savedPhraseIds, setSavedPhraseIds] = useState<Record<string, boolean>>({});

  // Touch / Pointer Swipe Tracking Ref
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const makeSwipeHandlers = (onSwipeLeft: () => void, onSwipeRight: () => void) => ({
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      if (t) swipeStartRef.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!swipeStartRef.current) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - swipeStartRef.current.x;
      const dy = t.clientY - swipeStartRef.current.y;
      swipeStartRef.current = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        speechService.triggerHaptic('light');
        if (dx < 0) onSwipeLeft();
        else onSwipeRight();
      }
    },
    onMouseDown: (e: React.MouseEvent) => {
      // Avoid interfering with inputs or buttons
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'button') return;
      swipeStartRef.current = { x: e.clientX, y: e.clientY };
    },
    onMouseUp: (e: React.MouseEvent) => {
      if (!swipeStartRef.current) return;
      const dx = e.clientX - swipeStartRef.current.x;
      const dy = e.clientY - swipeStartRef.current.y;
      swipeStartRef.current = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        speechService.triggerHaptic('light');
        if (dx < 0) onSwipeLeft();
        else onSwipeRight();
      }
    },
  });

  // Responsive Top Bar 3-Dot Menu, Personal Scratchpad Drawer, Mistake Notes Drawer & Printable Cheat Sheet state
  const [showMobileOverflowMenu, setShowMobileOverflowMenu] = useState(false);
  useModalBehavior(showMobileOverflowMenu, () => setShowMobileOverflowMenu(false));
  const [showScratchpadDrawer, setShowScratchpadDrawer] = useState(false);
  const [scratchpadDraft, setScratchpadDraft] = useState(lectureNote);
  const [scratchpadSavedAt, setScratchpadSavedAt] = useState<string | null>(null);
  const [showMistakeNotesDrawer, setShowMistakeNotesDrawer] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  // Module B: Live mic pronunciation state
  const [listeningWordId, setListeningWordId] = useState<string | null>(null);
  const [micResults, setMicResults] = useState<Record<string, PronunciationResult>>({});
  const [micError, setMicError] = useState<string | null>(null);

  // Module C: Audio Dictation & Spelling Bee state
  const [dictationWordIdx, setDictationWordIdx] = useState(0);
  const [dictationInput, setDictationInput] = useState('');
  const [dictationChecked, setDictationChecked] = useState(false);
  const [dictationShowHint, setDictationShowHint] = useState(false);
  const [dictationResultsByWordId, setDictationResultsByWordId] = useState<
    Record<string, 'correct' | 'wrong'>
  >({});
  const [dictationStreak, setDictationStreak] = useState(0);
  const [dictationNoteDraft, setDictationNoteDraft] = useState('');
  const [dictationNoteSaved, setDictationNoteSaved] = useState(false);

  // Module C: Multiple-choice Spelling quiz state
  const [spellingAnswers, setSpellingAnswers] = useState<Record<string, string>>({});

  // Mistake Notes Interactive State (Custom Note creation + Per-Mistake Note editing + Re-drill)
  const [mistakeScopeFilter, setMistakeScopeFilter] = useState<'lecture' | 'all'>('lecture');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savedNoteIds, setSavedNoteIds] = useState<Record<string, boolean>>({});
  const [mistakeDrillInputs, setMistakeDrillInputs] = useState<Record<string, string>>({});
  const [showAddCustomNoteForm, setShowAddCustomNoteForm] = useState(false);
  const [customNoteWord, setCustomNoteWord] = useState('');
  const [customNoteWrong, setCustomNoteWrong] = useState('');
  const [customNoteText, setCustomNoteText] = useState('');

  // Module D: Syntax mapper, Interactive Sentence Builder & Capstone quiz state
  const [highlightedRole, setHighlightedRole] = useState<GrammaticalRole | null>('Verb');
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, string>>({});
  const [builderPlacedIndices, setBuilderPlacedIndices] = useState<Record<string, number[]>>({});
  const [builderChecked, setBuilderChecked] = useState<Record<string, boolean>>({});

  // Module E: Real-life dialogue, two-speaker audio & role-play state
  const [isPlayingFullDialogue, setIsPlayingFullDialogue] = useState(false);
  const [dialoguePlaybackRate, setDialoguePlaybackRate] = useState<number>(
    () => speechService.getDialogueCalibration().dialogueRate
  );
  const [activeDialogueLineIdx, setActiveDialogueLineIdx] = useState<number | null>(null);
  const [rolePlaySpeaker, setRolePlaySpeaker] = useState<'off' | 'A' | 'B'>('off');
  const [showDialogueNepali, setShowDialogueNepali] = useState<boolean>(
    languageMode !== 'english-only'
  );
  const [dialogueAnswers, setDialogueAnswers] = useState<Record<string, string>>({});
  const [listeningDialogueLineIdx, setListeningDialogueLineIdx] = useState<number | null>(null);
  const [dialogueMicResults, setDialogueMicResults] = useState<Record<number, PronunciationResult>>(
    {}
  );

  const [showCompletionSummary, setShowCompletionSummary] = useState(false);

  /** The 12 lectures from before the 74-lesson course keep their silent-letter cards */
  const isFirstOriginal = lecture.id === 'lecture-1-silent-consonants';
  const isOriginalLecture = lecture.id.startsWith('lecture-');
  const [showMoreWords, setShowMoreWords] = useState(false);
  const [hideDialogueText, setHideDialogueText] = useState(false);
  const [showSceneWords, setShowSceneWords] = useState<Record<number, boolean>>({});

  // End-of-lesson check (ten questions) or part test (twenty, on review lessons)
  const [checkItems, setCheckItems] = useState<QuizItem[] | null>(null);
  const [checkAnswers, setCheckAnswers] = useState<QuizAnswer[] | null>(null);
  const [checkRound, setCheckRound] = useState(0);

  // Five quick questions from earlier lessons, offered before the lesson starts
  const warmUpItems = useMemo(
    () => buildWarmUp(lecture, allLectures, completedUnitIds),
    // Fixed for this visit: answers must not change the questions
    [lecture.id]
  );
  const [warmUpState, setWarmUpState] = useState<'offer' | 'running' | 'done'>('offer');
  const [warmUpAnswers, setWarmUpAnswers] = useState<QuizAnswer[]>([]);

  useEffect(() => {
    setActiveModule(initialStep);
    setShowIntroCover(initialStep === 0 && !isCompleted && completedSteps.length === 0);
    setShowMoreWords(false);
    setHideDialogueText(false);
    setShowSceneWords({});
    setCheckItems(null);
    setCheckAnswers(null);
    setWarmUpState('offer');
    setWarmUpAnswers([]);
    setSelectedPatternIdx(0);
    setMapperMode('action');
    setSpotErrorAnswers({});
    setSpellingAnswers({});
    setGrammarAnswers({});
    setMicResults({});
    setDictationResultsByWordId({});
    setBuilderPlacedIndices({});
    setBuilderChecked({});
    setShowCompletionSummary(false);
    setIsPlayingFullDialogue(false);
    setActiveDialogueLineIdx(null);
    setRolePlaySpeaker('off');
    setDialogueAnswers({});
    setListeningDialogueLineIdx(null);
    setDialogueMicResults({});
    setDictationWordIdx(0);
    setDictationInput('');
    setDictationChecked(false);
    setDictationShowHint(false);
    setDictationNoteDraft('');
    setDictationNoteSaved(false);
    setCurrentVocabIdx(0);
    setCurrentPronIdx(0);
    setCurrentSpellQuizIdx(0);
    setCurrentGrammarQuizIdx(0);
    setCurrentSpotErrorIdx(0);
    setCurrentDialogueQuizIdx(0);
    setVisibleVocabCount(12);
    setSelfTestMaskWords(false);
    setUnmaskedWordIds({});
    setShowMobileOverflowMenu(false);
    setScratchpadDraft(lectureNote || '');
    // Only a new lesson or step resets the player; saving a note must not
  }, [lecture.id, initialStep]);

  const lectureMistakes = useMemo(
    () => mistakeNotebook.filter((m) => m.lectureId === lecture.id),
    [mistakeNotebook, lecture.id]
  );

  const displayedMistakes = useMemo(
    () => (mistakeScopeFilter === 'lecture' ? lectureMistakes : mistakeNotebook),
    [mistakeScopeFilter, lectureMistakes, mistakeNotebook]
  );

  const sectionBankWords = useMemo(() => {
    const all = getMassiveLexicon(CORE_SYLLABUS);
    return all.filter((w) => w.lectureNumber === lecture.lectureNumber && !w.isCoreLessonWord);
  }, [lecture.lectureNumber]);

  const allStepOneWords: VocabularyItem[] = useMemo(() => {
    return showMoreWords ? [...lecture.moduleA_vocabulary, ...sectionBankWords] : lecture.moduleA_vocabulary;
  }, [lecture.moduleA_vocabulary, sectionBankWords, showMoreWords]);

  const visibleStepOneWords = useMemo(() => {
    return allStepOneWords.slice(0, visibleVocabCount);
  }, [allStepOneWords, visibleVocabCount]);

  const filteredBankWords = useMemo(() => {
    const q = bankQuery.toLowerCase().trim();
    return sectionBankWords.filter((w) => {
      if (bankCategoryFilter === 'saved' && !savedWordIds.includes(w.id)) return false;
      if (
        bankCategoryFilter === 'silent' &&
        !w.segments?.some((s) => s.silent) &&
        !w.silentLettersSummary.toLowerCase().includes('silent')
      ) {
        return false;
      }
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.nepaliMeaning.toLowerCase().includes(q) ||
        w.ipa.toLowerCase().includes(q)
      );
    });
  }, [sectionBankWords, bankQuery, bankCategoryFilter, savedWordIds]);

  const bankPageSize = 12;
  const bankTotalPages = Math.max(1, Math.ceil(filteredBankWords.length / bankPageSize));
  const currentBankSlice = filteredBankWords.slice(
    (bankPage - 1) * bankPageSize,
    bankPage * bankPageSize
  );

  // Deterministic scramble of Sentence Builder tiles per exercise
  const scrambledBuilders = useMemo(() => {
    const builders = lecture.moduleD_grammar.sentenceBuilders || [];
    return builders.map((b) => {
      const indexed = b.correctTokens.map((tile, idx) => ({
        ...tile,
        originalIndex: idx,
      }));
      const scrambled = [...indexed].sort((a, bItem) => {
        const hashA = (a.text.charCodeAt(0) * 17 + a.originalIndex * 31) % 97;
        const hashB = (bItem.text.charCodeAt(0) * 17 + bItem.originalIndex * 31) % 97;
        return hashA - hashB;
      });
      if (
        scrambled.length > 1 &&
        scrambled.every((item, i) => item.originalIndex === i)
      ) {
        const tmp = scrambled[0];
        scrambled[0] = scrambled[1];
        scrambled[1] = tmp;
      }
      return {
        exercise: b,
        scrambledTiles: scrambled,
        targetSentence: b.correctTokens.map((t) => t.text).join(' '),
      };
    });
  }, [lecture.moduleD_grammar.sentenceBuilders]);

  const isFullNepali = languageMode === 'full-nepali';
  const showWordMeaningsByDefault = languageMode !== 'english-only';

  const currentDictationWord: VocabularyItem | undefined =
    lecture.moduleA_vocabulary[dictationWordIdx] || lecture.moduleA_vocabulary[0];

  const dictationCorrectCount = Object.values(dictationResultsByWordId).filter(
    (v) => v === 'correct'
  ).length;

  const handleSpeak = (
    text: string,
    id: string,
    rate = preferredSpeechRate,
    speakerIndex?: 0 | 1
  ) => {
    setIsPlayingFullDialogue(false);
    setActiveDialogueLineIdx(null);
    setSpeakingId(id);
    speechService.speak(text, {
      rate,
      speakerIndex,
      onEnd: () => setSpeakingId((prev) => (prev === id ? null : prev)),
    });
  };

  const handleSelectDictationWord = (idx: number, autoSpeak = true) => {
    const target = lecture.moduleA_vocabulary[idx];
    setDictationWordIdx(idx);
    setDictationInput('');
    setDictationChecked(false);
    setDictationShowHint(false);
    setDictationNoteDraft('');
    setDictationNoteSaved(false);
    if (autoSpeak && target) {
      handleSpeak(target.word, `dictation-${target.id}`, preferredSpeechRate);
    }
  };

  const handleCheckDictationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDictationWord || dictationChecked || !dictationInput.trim()) return;

    const cleanTyped = dictationInput.trim().toLowerCase();
    const cleanTarget = currentDictationWord.word.trim().toLowerCase();
    const isExact = cleanTyped === cleanTarget;

    if (isExact) {
      speechService.playCorrectTone();
    } else {
      speechService.playWrongTone();
    }

    setDictationChecked(true);
    setDictationResultsByWordId((prev) => ({
      ...prev,
      [currentDictationWord.id]: isExact ? 'correct' : 'wrong',
    }));
    setDictationStreak((prev) => (isExact ? prev + 1 : 0));

    if (onUpdateWordSRS) {
      onUpdateWordSRS(currentDictationWord.id, isExact);
    }

    if (!isExact && onRecordMistake) {
      const englishTip = ENGLISH_USAGE_TIPS[currentDictationWord.id];
      onRecordMistake({
        lectureId: lecture.id,
        lectureNumber: lecture.lectureNumber,
        category: 'dictation',
        sourceType: 'dictation',
        prompt: `Audio Dictation: Spell "${currentDictationWord.nepaliMeaning}" (${currentDictationWord.ipa})`,
        nepaliHint: currentDictationWord.englishExample,
        userWrongAnswer: dictationInput.trim(),
        correctAnswer: currentDictationWord.word,
        explanation:
          englishTip ||
          `${currentDictationWord.silentLettersSummary}. ${currentDictationWord.usageTipNepali}`,
      });
    }
  };

  const handleSaveDictationMistakeNote = () => {
    if (!currentDictationWord || !dictationNoteDraft.trim() || !onRecordMistake) return;
    const englishTip = ENGLISH_USAGE_TIPS[currentDictationWord.id];
    onRecordMistake({
      lectureId: lecture.id,
      lectureNumber: lecture.lectureNumber,
      category: 'dictation',
      sourceType: 'dictation',
      prompt: `Audio Dictation: Spell "${currentDictationWord.nepaliMeaning}" (${currentDictationWord.ipa})`,
      nepaliHint: currentDictationWord.englishExample,
      userWrongAnswer: dictationInput.trim() || '(left empty)',
      correctAnswer: currentDictationWord.word,
      explanation:
        englishTip ||
        `${currentDictationWord.silentLettersSummary}. ${currentDictationWord.usageTipNepali}`,
      userNote: dictationNoteDraft.trim(),
    });
    setDictationNoteSaved(true);
  };

  const handleCreateCustomMistakeNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNoteWord.trim() || !customNoteText.trim() || !onRecordMistake) return;
    onRecordMistake({
      lectureId: lecture.id,
      lectureNumber: lecture.lectureNumber,
      category: 'spelling',
      sourceType: 'custom-note',
      prompt: `Study Note: ${customNoteWord.trim()}`,
      userWrongAnswer: customNoteWrong.trim() || 'Watch out for tricky spelling/pronunciation',
      correctAnswer: customNoteWord.trim(),
      explanation: customNoteText.trim(),
      userNote: customNoteText.trim(),
    });
    setCustomNoteWord('');
    setCustomNoteWrong('');
    setCustomNoteText('');
    setShowAddCustomNoteForm(false);
  };

  const handlePlayFullDialogue = (
    speedRate: number = speechService.getDialogueCalibration().dialogueRate
  ) => {
    const lines = lecture.moduleE_dialogue?.lines || [];
    if (lines.length === 0) return;

    if (isPlayingFullDialogue && dialoguePlaybackRate === speedRate) {
      speechService.stop();
      setIsPlayingFullDialogue(false);
      setActiveDialogueLineIdx(null);
      return;
    }

    speechService.stop();
    const calibration = speechService.setDialogueCalibration({ dialogueRate: speedRate });
    setDialoguePlaybackRate(speedRate);
    setIsPlayingFullDialogue(true);
    let idx = 0;

    const playNext = () => {
      if (idx >= lines.length) {
        setIsPlayingFullDialogue(false);
        setActiveDialogueLineIdx(null);
        return;
      }
      const line = lines[idx];
      const speakerIdx = (idx % 2) as 0 | 1;
      setActiveDialogueLineIdx(idx);

      // In Role-Play Shadowing mode (Listen -> Record -> Compare), automatically trigger microphone recording on the learner's own character turn!
      const isUserRoleTurn =
        (rolePlaySpeaker === 'A' && speakerIdx === 0) ||
        (rolePlaySpeaker === 'B' && speakerIdx === 1);

      if (isUserRoleTurn) {
        if (speechService.isRecognitionSupported()) {
          const lineIndexForTurn = idx;
          speechService
            .evaluatePronunciation(line.english, (listening) => {
              setListeningDialogueLineIdx(listening ? lineIndexForTurn : null);
            })
            .then((result) => {
              setDialogueMicResults((prev) => ({ ...prev, [lineIndexForTurn]: result }));
            })
            .catch(() => {
              setListeningDialogueLineIdx(null);
            })
            .finally(() => {
              window.setTimeout(() => {
                idx += 1;
                playNext();
              }, 600);
            });
        } else {
          window.setTimeout(() => {
            idx += 1;
            playNext();
          }, 2800);
        }
        return;
      }

      speechService.speak(line.english, {
        rate: speedRate,
        pitch: speakerIdx === 0 ? calibration.speakerAPitch : calibration.speakerBPitch,
        speakerIndex: speakerIdx,
        onEnd: () => {
          window.setTimeout(() => {
            idx += 1;
            playNext();
          }, calibration.turnPauseMs);
        },
      });
    };

    playNext();
  };

  const handleDialogueLineMicPractice = async (lineIdx: number, englishSentence: string) => {
    setMicError(null);
    if (!speechService.isRecognitionSupported()) {
      setMicError(
        'Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari with microphone permissions.'
      );
      return;
    }

    try {
      const result = await speechService.evaluatePronunciation(englishSentence, (listening) => {
        setListeningDialogueLineIdx(listening ? lineIdx : null);
      });
      if (result.passed) {
        speechService.playCorrectTone();
      } else {
        speechService.playWrongTone();
      }
      setDialogueMicResults((prev) => ({ ...prev, [lineIdx]: result }));
    } catch (err: unknown) {
      setListeningDialogueLineIdx(null);
      setMicError(err instanceof Error ? err.message : 'Could not access microphone.');
    }
  };

  const handleMicPractice = async (item: PronunciationItem) => {
    setMicError(null);
    if (!speechService.isRecognitionSupported()) {
      setMicError(
        'Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari with microphone permissions.'
      );
      return;
    }

    try {
      const result = await speechService.evaluatePronunciation(item.word, (listening) => {
        setListeningWordId(listening ? item.id : null);
      });
      if (result.passed) {
        speechService.playCorrectTone();
      } else {
        speechService.playWrongTone();
      }
      setMicResults((prev) => ({ ...prev, [item.id]: result }));
      if (onUpdateWordSRS) {
        onUpdateWordSRS(item.id, result.passed);
      }
    } catch (err: unknown) {
      setListeningWordId(null);
      setMicError(err instanceof Error ? err.message : 'Could not access microphone.');
    }
  };

  const spellingQuizzes = lecture.moduleC_spelling.quizzes;
  const spellingCorrectCount = spellingQuizzes.filter(
    (q) => spellingAnswers[q.id] === q.correctAnswer
  ).length;

  const grammarExercises = lecture.moduleD_grammar.capstoneExercises;
  const grammarCorrectCount = grammarExercises.filter(
    (ex) => grammarAnswers[ex.id] === ex.correctAnswer
  ).length;

  const handleSelectSpellingAnswer = (
    quiz: (typeof spellingQuizzes)[number],
    selectedOption: string
  ) => {
    setSpellingAnswers((prev) => ({ ...prev, [quiz.id]: selectedOption }));
    const isCorrect = selectedOption === quiz.correctAnswer;
    if (isCorrect) {
      speechService.playCorrectTone();
    } else {
      speechService.playWrongTone();
    }
    if (!isCorrect && onRecordMistake) {
      const englishExpl = ENGLISH_QUIZ_EXPLANATIONS[quiz.id];
      onRecordMistake({
        lectureId: lecture.id,
        lectureNumber: lecture.lectureNumber,
        category: 'spelling',
        sourceType: 'spelling',
        prompt: quiz.promptEnglish || quiz.prompt || '',
        nepaliHint: quiz.promptNepaliHint || quiz.nepaliHint,
        userWrongAnswer: selectedOption,
        correctAnswer: quiz.correctAnswer,
        options: quiz.options,
        explanation: englishExpl || quiz.commonMistakeExplanationNepali || quiz.explanationNepali || '',
      });
    }
  };

  const handleSelectGrammarAnswer = (
    ex: (typeof grammarExercises)[number],
    selectedOption: string
  ) => {
    setGrammarAnswers((prev) => ({ ...prev, [ex.id]: selectedOption }));
    const isCorrect = selectedOption === ex.correctAnswer;
    if (isCorrect) {
      speechService.playCorrectTone();
    } else {
      speechService.playWrongTone();
    }
    if (!isCorrect && onRecordMistake) {
      const englishExpl = ENGLISH_GRAMMAR_CONTENT[lecture.id]?.exerciseExplanationsEnglish[ex.id];
      onRecordMistake({
        lectureId: lecture.id,
        lectureNumber: lecture.lectureNumber,
        category: 'grammar',
        sourceType: 'grammar',
        prompt: ex.questionPrompt,
        nepaliHint: ex.nepaliContext,
        userWrongAnswer: selectedOption,
        correctAnswer: ex.correctAnswer,
        options: ex.options,
        explanation: englishExpl || ex.explanationNepali,
      });
    }
  };

  const handleToggleBuilderTile = (exerciseId: string, scrambledIdx: number) => {
    setBuilderChecked((prev) => ({ ...prev, [exerciseId]: false }));
    setBuilderPlacedIndices((prev) => {
      const current = prev[exerciseId] || [];
      if (current.includes(scrambledIdx)) {
        return {
          ...prev,
          [exerciseId]: current.filter((i) => i !== scrambledIdx),
        };
      }
      return {
        ...prev,
        [exerciseId]: [...current, scrambledIdx],
      };
    });
  };

  const handleResetBuilder = (exerciseId: string) => {
    setBuilderChecked((prev) => ({ ...prev, [exerciseId]: false }));
    setBuilderPlacedIndices((prev) => ({ ...prev, [exerciseId]: [] }));
  };

  const dialogueQuestions = lecture.moduleE_dialogue?.comprehensionQuestions || [];
  const dialogueCorrectCount = dialogueQuestions.filter(
    (q) => dialogueAnswers[q.id] === q.correctAnswer
  ).length;

  const handleSelectDialogueAnswer = (
    q: (typeof dialogueQuestions)[number],
    selectedOption: string
  ) => {
    setDialogueAnswers((prev) => ({ ...prev, [q.id]: selectedOption }));
    const isCorrect = selectedOption === q.correctAnswer;
    if (isCorrect) {
      speechService.playCorrectTone();
    } else {
      speechService.playWrongTone();
    }
    if (!isCorrect && onRecordMistake) {
      onRecordMistake({
        lectureId: lecture.id,
        lectureNumber: lecture.lectureNumber,
        category: 'dialogue',
        sourceType: 'dialogue',
        prompt: q.question,
        nepaliHint: q.nepaliQuestion,
        userWrongAnswer: selectedOption,
        correctAnswer: q.correctAnswer,
        options: q.options,
        explanation: isFullNepali ? q.explanationNepali : q.explanationEnglish,
      });
    }
  };

  const handleFinishLecture = () => {
    if (onCompleteStep) {
      onCompleteStep(lecture.id, activeModule);
    }
    const scoreRecord: ModuleScoreRecord = {
      unitId: lecture.id,
      spellingScore: spellingCorrectCount + dictationCorrectCount,
      spellingTotal: spellingQuizzes.length + Object.keys(dictationResultsByWordId).length,
      grammarScore: grammarCorrectCount,
      grammarTotal: grammarExercises.length,
      dialogueScore: dialogueCorrectCount,
      dialogueTotal: dialogueQuestions.length,
      pronunciationPracticed:
        Object.keys(micResults).length + Object.keys(dialogueMicResults).length,
      completedAt: new Date().toISOString(),
    };
    onCompleteLecture(scoreRecord);
    setShowCompletionSummary(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  const recordCheckMistake = ({ item, picked, right }: QuizAnswer) => {
    if (right || !onRecordMistake) return;
    onRecordMistake({
      lectureId: lecture.id,
      lectureNumber: lecture.lectureNumber,
      category: 'vocabulary',
      sourceType: 'vocab-quiz',
      prompt: item.say ? `${item.q} (listening)` : item.q,
      nepaliHint: item.sub,
      userWrongAnswer: picked,
      correctAnswer: item.answer,
      options: item.options,
      explanation: item.why || '',
    });
  };

  const startLessonCheck = () => {
    speechService.stop();
    setIsPlayingFullDialogue(false);
    setActiveDialogueLineIdx(null);
    onCompleteStep?.(lecture.id, 4);
    setCheckItems(lecture.isReview ? buildPartTest(lecture, allLectures) : buildLessonCheck(lecture));
    setCheckAnswers(null);
    setCheckRound((n) => n + 1);
    window.scrollTo({ top: 0 });
  };

  const finishWithCelebration = () => {
    speechService.playCelebrationChime();
    toast.success(`Lesson ${lecture.lectureNumber} finished!`, {
      description: 'Your progress and quiz scores have been saved.',
    });
    setCheckItems(null);
    handleFinishLecture();
  };

  const goToModule = (nextStep: ModuleStep, markCurrentComplete = false) => {
    if (markCurrentComplete && onCompleteStep) {
      onCompleteStep(lecture.id, activeModule);
    }
    speechService.stop();
    setIsPlayingFullDialogue(false);
    setActiveDialogueLineIdx(null);
    setActiveModule(nextStep);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  const englishGrammar = ENGLISH_GRAMMAR_CONTENT[lecture.id];

  // Shared Renderer for the Interactive Mistake Notes Section
  const renderMistakeNotesSection = () => (
    <div className="card p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E0D6] dark:border-[#2E2924] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9E2A2B] dark:text-[#F87171]">
            <FileText className="w-4 h-4" />
            <span>Lecture Mistake Notes & Weak-Words Vault</span>
          </div>
          <h3 className="text-lg font-semibold text-[#1C1917] dark:text-[#F5F2EB] mt-0.5">
            Mistake Notes ({lectureMistakes.length} in Lecture {String(lecture.lectureNumber).padStart(2, '0')} · {mistakeNotebook.length} Total)
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
            Review words or questions you missed during Audio Dictation, Spelling, or Grammar, write your own personal mnemonic note, and re-drill them twice in a row (2/2) to master them.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-[#F2ECE1] dark:bg-[#141210] rounded-xl border border-[#E7E0D6] dark:border-[#2E2924]">
            <button
              type="button"
              onClick={() => setMistakeScopeFilter('lecture')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                mistakeScopeFilter === 'lecture'
                  ? 'bg-white dark:bg-[#1F1C18] text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              This Lecture ({lectureMistakes.length})
            </button>
            <button
              type="button"
              onClick={() => setMistakeScopeFilter('all')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                mistakeScopeFilter === 'all'
                  ? 'bg-white dark:bg-[#1F1C18] text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              All Lectures ({mistakeNotebook.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddCustomNoteForm((prev) => !prev)}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#9E2A2B] text-white text-xs font-semibold hover:bg-[#872223] inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Mistake Note</span>
          </button>
        </div>
      </div>

      {/* Custom Mistake Note Creation Form */}
      {showAddCustomNoteForm && (
        <form
          onSubmit={handleCreateCustomMistakeNote}
          className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              Add a Personal Mistake Note for Lecture {String(lecture.lectureNumber).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setShowAddCustomNoteForm(false)}
              className="text-xs text-[#57534E] hover:text-[#1C1917]"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={customNoteWord}
              onChange={(e) => setCustomNoteWord(e.target.value)}
              placeholder="Target Word or Rule (e.g., Knight / Pneumonia)"
              required
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm"
            />
            <input
              type="text"
              value={customNoteWrong}
              onChange={(e) => setCustomNoteWrong(e.target.value)}
              placeholder="Common Error to Avoid (e.g., Night / Numonia)"
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={customNoteText}
              onChange={(e) => setCustomNoteText(e.target.value)}
              placeholder="Your personal memory trick or note (e.g., Silent K before N + silent GH)..."
              required
              className="flex-1 min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-xl bg-[#1C1917] dark:bg-[#F5F2EB] text-white dark:text-[#1C1917] text-xs font-semibold shrink-0"
            >
              Save Mistake Note
            </button>
          </div>
        </form>
      )}

      {displayedMistakes.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-center space-y-1.5">
          <div className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
            No mistake notes recorded for this view yet
          </div>
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            Any word you misspell in the Audio Dictation Bee or miss in the quizzes is automatically saved here with its rule explanation, or you can click “Add Mistake Note” above.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {displayedMistakes.map((item) => {
            const currentDraft =
              noteDrafts[item.id] !== undefined ? noteDrafts[item.id] : item.userNote || '';
            const drillAttempt = mistakeDrillInputs[item.id] || '';
            const badgeLabel = item.sourceType || item.category || 'spelling';

            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-ipa font-semibold uppercase px-2 py-0.5 rounded bg-[#9E2A2B]/10 text-[#9E2A2B] dark:text-[#F87171]">
                      {badgeLabel}
                    </span>
                    <span className="font-ipa text-[#57534E] dark:text-[#A8A29E]">
                      Lecture {String(item.lectureNumber).padStart(2, '0')}
                    </span>
                    <span>·</span>
                    <span className="text-[#57534E] dark:text-[#A8A29E]">
                      Mistake: <del className="text-[#9E2A2B] font-ipa">{item.userWrongAnswer}</del>
                    </span>
                    <span>→</span>
                    <span className="font-ipa font-semibold text-[#2D6A4F] dark:text-emerald-400">
                      Correct: {item.correctAnswer}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="font-ipa text-xs font-semibold text-[#2D6A4F] dark:text-emerald-400">
                      Re-Drill Streak: {item.consecutiveCorrect}/2
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speechService.speak(item.correctAnswer, { rate: preferredSpeechRate })
                      }
                      className="p-1.5 rounded-lg border border-[#E7E0D6] dark:border-[#2E2924] bg-white dark:bg-[#1F1C18] text-[#9E2A2B]"
                      title="Listen to correct answer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    {onRemoveMistake && (
                      <button
                        type="button"
                        onClick={() => onRemoveMistake(item.id)}
                        className="p-1.5 rounded-lg text-[#57534E] hover:text-[#9E2A2B]"
                        title="Delete mistake note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                  {item.prompt}
                </div>

                <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <strong className="text-[#1C1917] dark:text-[#F5F2EB]">Rule Note: </strong>
                  {item.explanation}
                </div>

                {/* Personal Mistake Note Input / Editor */}
                <div className="pt-2 border-t border-[#E7E0D6] dark:border-[#2E2924] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={currentDraft}
                    onChange={(e) => {
                      setNoteDrafts((prev) => ({ ...prev, [item.id]: e.target.value }));
                      setSavedNoteIds((prev) => ({ ...prev, [item.id]: false }));
                    }}
                    placeholder="Write your personal mistake note or memory trick here..."
                    className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs text-[#1C1917] dark:text-[#F5F2EB]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (onUpdateMistakeNote) {
                        onUpdateMistakeNote(item.id, currentDraft.trim());
                        setSavedNoteIds((prev) => ({ ...prev, [item.id]: true }));
                      }
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#F5F2EB] text-white dark:text-[#1C1917] text-xs font-semibold shrink-0"
                  >
                    {savedNoteIds[item.id] ? '✓ Note Saved' : 'Save Note'}
                  </button>
                </div>

                {/* Quick Re-Drill Bar to Graduate Item */}
                {onPracticeMistake && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={drillAttempt}
                      onChange={(e) =>
                        setMistakeDrillInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder={`Re-type "${item.correctAnswer}" to practice...`}
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] font-ipa text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!drillAttempt.trim()) return;
                        const ok =
                          drillAttempt.trim().toLowerCase() ===
                          item.correctAnswer.trim().toLowerCase();
                        if (ok) {
                          speechService.playCorrectTone();
                        } else {
                          speechService.playWrongTone();
                        }
                        onPracticeMistake(item.id, ok);
                        setMistakeDrillInputs((prev) => ({ ...prev, [item.id]: '' }));
                      }}
                      className="min-h-[2.25rem] px-[0.75rem] py-[0.25rem] rounded-lg bg-[#2D6A4F] text-white text-xs font-semibold"
                    >
                      Verify Re-Drill
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // =========================================================================
  // PRINTABLE STUDY CHEAT SHEET MODAL / VIEW
  // =========================================================================
  if (showCheatSheet) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
          <button
            onClick={() => setShowCheatSheet(false)}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[#E7E0D6] dark:border-[#2E2924] bg-white dark:bg-[#1F1C18] text-xs font-semibold inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Interactive Lecture</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[#9E2A2B] text-white text-xs font-semibold hover:bg-[#872223] inline-flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Study Sheet as PDF</span>
            </button>
          </div>
        </div>

        <div className="bg-white text-[#1C1917] border border-[#E7E0D6] rounded-2xl p-6 sm:p-10 space-y-8 print:border-0 print:p-0">
          {/* Header */}
          <div className="border-b-2 border-[#1C1917] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-ipa uppercase tracking-wider text-[#9E2A2B] font-semibold">
                BhashaSetu Printable Study Cheat Sheet · Lecture {String(lecture.lectureNumber).padStart(2, '0')} ({lecture.level})
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">{lecture.title}</h1>
              <p className="font-nepali text-sm text-[#57534E] mt-0.5">{lecture.nepaliTitle}</p>
            </div>
            <div className="text-xs font-ipa text-[#57534E]">
              {lecture.category} · {lecture.moduleA_vocabulary.length} Core Words
            </div>
          </div>

          {/* Section 1: 12 Core Words Table */}
          <div>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#9E2A2B] mb-3">
              1. Core Vocabulary & Silent-Letter Phonics ({lecture.moduleA_vocabulary.length} Words)
            </h2>
            <div className="overflow-x-auto border border-[#E7E0D6] rounded-xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E7E0D6]">
                    <th className="py-2.5 px-3 font-semibold">Word (Silent in Red)</th>
                    <th className="py-2.5 px-3 font-semibold">IPA & Pos</th>
                    <th className="py-2.5 px-3 font-semibold">Silent Rule</th>
                    <th className="py-2.5 px-3 font-semibold">Nepali Meaning</th>
                    <th className="py-2.5 px-3 font-semibold">Example Sentence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E0D6]">
                  {lecture.moduleA_vocabulary.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3 font-bold text-sm">
                        {item.segments?.map((seg, i) =>
                          seg.silent ? (
                            <span
                              key={i}
                              className="text-[#9E2A2B] underline decoration-dotted font-extrabold"
                            >
                              {seg.text}
                            </span>
                          ) : (
                            <span key={i}>{seg.text}</span>
                          )
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-ipa text-xs">
                        {item.ipa} ({item.partOfSpeech})
                      </td>
                      <td className="py-2.5 px-3 text-xs text-[#9E2A2B]">
                        {item.silentLettersSummary}
                      </td>
                      <td className="py-2.5 px-3 font-nepali font-medium">{item.nepaliMeaning}</td>
                      <td className="py-2.5 px-3 text-xs italic">“{item.englishExample}”</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Spelling Formula & Key Examples */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E7E0D6] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                2. Orthographic Spelling Rule
              </div>
              <h3 className="text-base font-bold">{lecture.moduleC_spelling.ruleTitle}</h3>
              <div className="p-2.5 rounded-lg bg-white border border-[#E7E0D6] font-ipa text-xs font-semibold">
                {lecture.moduleC_spelling.formula}
              </div>
              <ul className="space-y-1 text-xs pt-1">
                {lecture.moduleC_spelling.examples.map((ex, i) => (
                  <li key={i}>
                    • <strong>{ex.baseWord}</strong> →{' '}
                    <span className="text-[#2D6A4F] font-semibold">{ex.correctSpelling}</span> (NOT{' '}
                    <span className="line-through text-[#9E2A2B]">{ex.commonWrongSpelling}</span>)
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3: Grammar Capstone Summary */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E7E0D6] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                3. Grammar & Syntax Capstone
              </div>
              <h3 className="text-base font-bold">{lecture.moduleD_grammar.topicTitle}</h3>
              <ul className="space-y-1 text-xs">
                {(englishGrammar
                  ? englishGrammar.keyTakeawaysEnglish
                  : lecture.moduleD_grammar.keyTakeawaysNepali
                ).map((pt, i) => (
                  <li key={i}>• {pt}</li>
                ))}
              </ul>
              {lecture.moduleD_grammar.syntaxComparisons[0] && (
                <div className="p-2.5 rounded-lg bg-white border border-[#E7E0D6] text-xs mt-2">
                  <div>
                    <strong>EN:</strong> “{lecture.moduleD_grammar.syntaxComparisons[0].englishFullSentence}”
                  </div>
                  <div className="font-nepali text-[#57534E] mt-0.5">
                    <strong>NP:</strong> “{lecture.moduleD_grammar.syntaxComparisons[0].nepaliFullSentence}”
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 4: Personal Lecture Notes Scratchpad (Printed on Study Sheet) */}
          {scratchpadDraft.trim() && (
            <div className="p-5 rounded-xl bg-[#FAF7F2] border border-[#E7E0D6] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                4. My Personal Nepali-English Lecture Notes
              </div>
              <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed font-nepali text-[#1C1917]">
                {scratchpadDraft}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (checkItems) {
    const passMark = Math.ceil(checkItems.length * 0.8);
    const right = checkAnswers?.filter((a) => a.right).length ?? 0;
    const passed = right >= passMark;
    return (
      <div className="main w-full max-w-[720px] mx-auto px-4 pt-4 md:pt-7 pb-28 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Back to the lesson" onClick={() => setCheckItems(null)} className="ibtn shrink-0">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <span className="eyebrow block">
              Lesson {lecture.lectureNumber} · {passMark} of {checkItems.length} to pass
            </span>
            <h1 className="serif m-0 text-xl md:text-[28px] leading-tight text-[#1C1917] dark:text-[#F5F2EB]">
              {lecture.isReview ? 'Part test' : 'Lesson check'}
            </h1>
          </div>
        </div>
        {checkAnswers === null ? (
          <QuizRunner
            key={checkRound}
            items={checkItems}
            showNepali={languageMode !== 'english-only'}
            onAnswer={recordCheckMistake}
            onDone={(answers) => {
              setCheckAnswers(answers);
              if (answers.filter((a) => a.right).length >= passMark) speechService.playCelebrationChime('milestone');
            }}
          />
        ) : (
          <QuizResult
            answers={checkAnswers}
            passMark={passMark}
            title={passed ? 'You passed!' : 'Not yet'}
            note={
              passed
                ? 'Anything you missed is saved in your mistake notebook.'
                : `You need ${passMark} right. The ones you missed are saved in your mistake notebook. Look at them, then try again.`
            }
            onRetry={startLessonCheck}
          >
            {passed ? (
              <button type="button" className="btn btn-p" onClick={finishWithCelebration}>
                Finish lesson <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button type="button" className="btn btn-g" onClick={() => { setCheckItems(null); goToModule(0); }}>
                Go over the words
              </button>
            )}
          </QuizResult>
        )}
      </div>
    );
  }

  if (showCompletionSummary) {
    const nextLesson = allLectures.find((l) => l.lectureNumber === lecture.lectureNumber + 1);
    const totalQuestions =
      spellingQuizzes.length +
      grammarExercises.length +
      dialogueQuestions.length +
      Object.keys(dictationResultsByWordId).length;
    const totalCorrect =
      spellingCorrectCount +
      grammarCorrectCount +
      dialogueCorrectCount +
      dictationCorrectCount;
    const accuracyPercent =
      totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 100;

    return (
      <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
        <div className="card p-6 sm:p-10 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#2D6A4F]/10 text-[#2D6A4F] dark:text-emerald-400 flex items-center justify-center mx-auto mb-5">
            <Award className="w-8 h-8" />
          </div>
          <p className="text-xs font-medium text-[#9E2A2B] dark:text-[#F87171] mb-2">
            Lesson {lecture.lectureNumber} finished
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F5F2EB] mb-2">
            {lecture.title}
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] mb-8">
            {lecture.canDo ? `Now you can ${lecture.canDo}` : 'You finished all five steps: vocabulary, speaking, spelling, grammar and dialogue.'}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-8">
            <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]">
              <div className="font-ipa text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {accuracyPercent}%
              </div>
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                Overall Accuracy
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]">
              <div className="font-ipa text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {spellingCorrectCount + dictationCorrectCount}/
                {spellingQuizzes.length + Object.keys(dictationResultsByWordId).length}
              </div>
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                Spelling & Dictation
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]">
              <div className="font-ipa text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {grammarCorrectCount}/{grammarExercises.length}
              </div>
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                Grammar Capstone
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]">
              <div className="font-ipa text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {dialogueCorrectCount}/{dialogueQuestions.length}
              </div>
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                Dialogue Quiz
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                setShowCompletionSummary(false);
                setActiveModule(0);
              }}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl border border-[#E7E0D6] dark:border-[#2E2924] text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB] hover:bg-[#FAF7F2] dark:hover:bg-[#2E2924]/50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Review Modules Again
            </button>
            {nextLesson && onSelectLecture && (
              <button type="button" onClick={() => onSelectLecture(nextLesson.id, 0)} className="btn btn-p w-full sm:w-auto sm:order-last">
                Next: lesson {nextLesson.lectureNumber}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onBackToDashboard}
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-[#9E2A2B] text-white text-sm font-medium hover:bg-[#872223] transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              Back to Syllabus Lectures
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const levelName = levelInfo(lecture.level).short;

  if (showIntroCover) {
    return (
      <div className="w-full max-w-[680px] mx-auto px-3.5 sm:px-6 py-4 sm:py-8 pb-24 animate-fade-up">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setShowIntroCover(false)}
            aria-label="Back to lecture"
            className="w-10 h-10 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Cover Card (PDF Pages 1 & 2) */}
        <section className="relative overflow-hidden rounded-[26px] bg-[#EFE9DD] dark:bg-[#231F1B] border border-[#E2DACB] dark:border-[#352F29] p-6 sm:p-8 mb-4">
          <span
            aria-hidden="true"
            className="font-nepali pointer-events-none select-none absolute -right-3 bottom-1 text-[82px] sm:text-[108px] font-bold text-[#1C1917]/[0.05] dark:text-white/[0.05] leading-none"
          >
            भाषासेतु
          </span>
          <div className="relative z-10">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E2A2B] dark:text-[#F87171] mb-2">
              LESSON {lecture.lectureNumber} · {lecture.level} {levelName.toUpperCase()}
            </div>
            <h1 className="serif text-[28px] sm:text-[36px] font-bold leading-[1.15] text-[#1C1917] dark:text-[#F5F2EB] m-0">
              {lecture.title}
            </h1>
            <p className="font-nepali text-[15px] sm:text-[17px] text-[#57534E] dark:text-[#A8A29E] mt-2 mb-5">
              {lecture.nepaliTitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-[#57534E] dark:text-[#A8A29E]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                ~{lecture.estimatedMinutes || 35} min
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                5 steps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="font-serif font-bold text-sm">T</span>
                {allStepOneWords.length} words
              </span>
            </div>
          </div>
        </section>

        {lecture.canDo && (
          <section className="card paper !p-4 mb-4 flex items-start gap-3">
            <span className="ico sm i-sage">
              <CheckCircle2 className="w-[18px] h-[18px]" />
            </span>
            <p className="m-0 text-sm sm:text-[15px] text-[#1C1917] dark:text-[#F5F2EB] pt-1">
              <strong>After this lesson you can</strong> {lecture.canDo}
            </p>
          </section>
        )}

        {warmUpItems.length > 0 && (
          <div className="mb-4">
            {warmUpState === 'offer' ? (
              <section className="card sand !p-4 flex items-center gap-3">
                <span className="ico sm i-ochre">
                  <RefreshCw className="w-[18px] h-[18px]" />
                </span>
                <span className="flex-1 min-w-0 text-sm">
                  <strong className="block text-[#1C1917] dark:text-[#F5F2EB]">Warm up first?</strong>
                  <span className="muted">Five questions from your last lessons</span>
                </span>
                <button type="button" className="btn btn-g btn-sm" onClick={() => setWarmUpState('running')}>
                  Start
                </button>
              </section>
            ) : warmUpState === 'running' ? (
              <QuizRunner
                items={warmUpItems}
                showNepali={languageMode !== 'english-only'}
                doneLabel="Done"
                onAnswer={recordCheckMistake}
                onDone={(answers) => {
                  setWarmUpAnswers(answers);
                  setWarmUpState('done');
                }}
              />
            ) : (
              <section className="card sand !p-4 text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Warm-up done: {warmUpAnswers.filter((a) => a.right).length} of {warmUpAnswers.length} right.
              </section>
            )}
          </div>
        )}

        {/* "You will learn to" Card */}
        <section className="rounded-[26px] bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] p-6 sm:p-7 mb-6 space-y-4">
          <h2 className="serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
            You will learn to
          </h2>
          <div className="space-y-3.5">
            {[
              {
                tone: 'bg-[#F8E7E3] text-[#9E2A2B] dark:bg-[#9E2A2B]/20 dark:text-[#F87171]',
                Icon: Volume2,
                text: `Say and understand ${lecture.moduleA_vocabulary.length} words: ${lecture.moduleA_vocabulary
                  .slice(0, 4)
                  .map((w) => (w.word === 'I' ? 'I' : w.word.toLowerCase()))
                  .join(', ')}…`,
              },
              {
                tone: 'bg-[#F6ECD9] text-[#A36316] dark:bg-amber-950/40 dark:text-amber-300',
                Icon: PenTool,
                text: isFirstOriginal ? 'Know when to drop or keep the silent -e' : `Spell with this rule: ${lecture.moduleC_spelling.ruleTitle}`,
              },
              {
                tone: 'bg-[#E2EFE8] text-[#2D6A4F] dark:bg-emerald-950/40 dark:text-emerald-300',
                Icon: Shuffle,
                text: `Use this grammar: ${lecture.moduleD_grammar.topicTitle}`,
              },
              {
                tone: 'bg-[#F8E7E3] text-[#9E2A2B] dark:bg-[#9E2A2B]/20 dark:text-[#F87171]',
                Icon: MessageSquare,
                text: `Take part in a real conversation: ${lecture.moduleE_dialogue?.title || 'the dialogue'}`,
              },
            ].map((goal, idx) => {
              const GoalIcon = goal.Icon;
              return (
                <div key={idx} className="flex items-start gap-3.5">
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${goal.tone}`}>
                    <GoalIcon className="w-4 h-4" />
                  </span>
                  <p className="text-sm sm:text-[15px] text-[#1C1917] dark:text-[#F5F2EB] leading-snug pt-1.5 m-0">
                    {goal.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={() => setShowIntroCover(false)}
          className="w-full min-h-[54px] rounded-2xl bg-[#9E2A2B] hover:bg-[#872223] text-white font-semibold text-base flex items-center justify-center gap-2.5 shadow-sm transition-colors"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start lesson</span>
        </button>
        <div className="mt-3 text-center text-xs text-[#6E685F] dark:text-[#A8A29E]">
          Works offline
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[82rem] mx-auto px-[0.625rem] sm:px-[1rem] lg:px-[1.5rem] py-[0.875rem] sm:py-[1.25rem] pb-24">
      {/* Top Action Bar */}
      <div className="mb-4 sm:mb-5">
        {(() => {
          const uniqueDoneSteps = new Set(completedSteps);
          const lectureProgressPercent = isCompleted
            ? 100
            : Math.min(100, Math.round((uniqueDoneSteps.size / 5) * 100));
          const ringLen = 2 * Math.PI * 14;
          return (
            <header className="flex items-center gap-2.5 md:gap-3.5 mb-3 md:mb-4">
              <button
                type="button"
                onClick={onBackToDashboard}
                aria-label="Back to all lectures"
                title="Back to all lectures"
                className="ibtn !rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#9E2A2B] dark:text-[#F87171] truncate">
                  LESSON {lecture.lectureNumber} · {lecture.level} {levelName.toUpperCase()}
                  {isCompleted && <span className="text-[#2D6A4F] dark:text-emerald-400"> · COMPLETED</span>}
                </div>
                <h1 className="serif m-0 text-[18px] md:text-[26px] font-bold leading-[1.18] text-[#1C1917] dark:text-[#F5F2EB] truncate">
                  {lecture.title}
                </h1>
                <p className="hidden md:block m-0 text-xs sm:text-sm text-[#6E685F] dark:text-[#A8A29E] truncate font-nepali">
                  {lecture.nepaliTitle}
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowIntroCover(true)}
                  className="btn btn-g btn-sm"
                  title="View lecture overview"
                >
                  <BookOpen className="w-4 h-4" />
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setShowMistakeNotesDrawer((prev) => !prev)}
                  aria-pressed={showMistakeNotesDrawer}
                  className={`btn btn-g btn-sm ${showMistakeNotesDrawer ? '!border-[#9E2A2B] !text-[#9E2A2B]' : ''}`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  Mistakes ({lectureMistakes.length})
                </button>
                <button type="button" onClick={() => setShowCheatSheet(true)} className="btn btn-g btn-sm">
                  <Printer className="w-4 h-4" />
                  Cheat sheet
                </button>
              </div>

              <svg
                width="44"
                height="44"
                viewBox="0 0 36 36"
                role="img"
                aria-label={`Lecture progress ${lectureProgressPercent}%`}
                className="shrink-0"
              >
                <circle cx="18" cy="18" r="14" fill="none" strokeWidth="3.5" className="stroke-[#EFE9DD] dark:stroke-[#2E2924]" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#9E2A2B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={`${(lectureProgressPercent / 100) * ringLen} ${ringLen}`}
                  transform="rotate(-90 18 18)"
                  style={{ transition: 'stroke-dasharray .4s' }}
                />
                <text x="18" y="21" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-[#1C1917] dark:fill-[#F5F2EB]">
                  {lectureProgressPercent}%
                </text>
              </svg>

              <button
                type="button"
                onClick={() => setShowMobileOverflowMenu(true)}
                aria-label="Notes, mistakes and cheat sheet"
                aria-haspopup="dialog"
                className="ibtn !rounded-full lg:hidden"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </header>
          );
        })()}

        {/* Phone menu: bottom sheet */}
        {showMobileOverflowMenu && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Lecture tools"
            onMouseDown={backdropDismiss(() => setShowMobileOverflowMenu(false))}
            className={`fixed inset-0 z-50 flex flex-col justify-end items-center ${MODAL_BACKDROP_CLASS} animate-fade-up`}
          >
            <div className="w-full max-w-[560px] bg-white dark:bg-[#1A1714] rounded-t-[26px] px-[18px] pt-2.5 pb-7 flex flex-col gap-1">
              <span aria-hidden="true" className="w-10 h-[5px] rounded-full bg-[#DFD7C8] dark:bg-[#3A332D] self-center mb-1" />
              {[
                {
                  key: 'overview',
                  tone: 'i-crim',
                  Icon: BookOpen,
                  title: 'Lecture overview',
                  sub: 'See learning goals & summary card',
                  onClick: () => setShowIntroCover(true),
                },
                {
                  key: 'notes',
                  tone: 'i-ochre',
                  Icon: FileText,
                  title: 'My lecture notes',
                  sub: scratchpadDraft.trim() ? 'Saved · personal scratchpad for this lecture' : 'Personal scratchpad for this lecture',
                  onClick: () => setShowScratchpadDrawer((prev) => !prev),
                },
                {
                  key: 'mist',
                  tone: 'i-crim',
                  Icon: AlertTriangle,
                  title: 'Mistake notes',
                  sub: `${lectureMistakes.length} to re-drill · add your own`,
                  onClick: () => setShowMistakeNotesDrawer((prev) => !prev),
                },
                {
                  key: 'cheat',
                  tone: 'i-sage',
                  Icon: Printer,
                  title: 'Study cheat sheet',
                  sub: 'Printable one-page summary',
                  onClick: () => setShowCheatSheet(true),
                },
              ].map(({ key, tone, Icon, title, sub, onClick }, i) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onClick();
                    setShowMobileOverflowMenu(false);
                  }}
                  className={`flex items-center gap-3.5 min-h-[60px] text-left ${i > 0 ? 'border-t border-[#EFE9DD] dark:border-[#2E2924]' : ''}`}
                >
                  <span className={`ico sm ${tone}`}>
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <strong className="block text-[15px] text-[#1C1917] dark:text-[#F5F2EB]">{title}</strong>
                    <span className="muted block text-xs">{sub}</span>
                  </span>
                  <ChevronRight className="w-[18px] h-[18px] muted" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mobile/Tablet Scratchpad Drawer */}
        {showScratchpadDrawer && (
          <div className="mb-5 card p-5 space-y-3 xl:hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                My lecture notes
              </div>
              <button
                type="button"
                onClick={() => setShowScratchpadDrawer(false)}
                className="p-1.5 rounded-lg text-[#57534E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={3}
              value={scratchpadDraft}
              onChange={(e) => {
                const val = e.target.value;
                setScratchpadDraft(val);
                if (onUpdateLectureNote) {
                  onUpdateLectureNote(lecture.id, val);
                  setScratchpadSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                }
              }}
              placeholder="Write your personal notes for this lecture here..."
              className="w-full p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm text-[#1C1917] dark:text-[#F5F2EB] focus:outline-none focus:border-[#9E2A2B]"
            />
          </div>
        )}

        {/* Collapsible Mistake Notes Drawer */}
        {showMistakeNotesDrawer && (
          <div className="mb-5">{renderMistakeNotesSection()}</div>
        )}

        {/* 5-Step Stepper matching PDF: circular icon + label + STEP 1..5 */}
        {(() => {
          const doneCount = MODULE_TABS.filter(
            (t) => isCompleted || completedSteps.includes(t.step)
          ).length;
          return (
            <nav
              aria-label="Lecture steps"
              className="relative grid grid-cols-5 pb-4 sm:pb-5 border-b border-[#E7E0D6] dark:border-[#2E2924]"
            >
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-[1.25rem] sm:top-[1.375rem] h-[2px] bg-[#E6E0D4] dark:bg-[#2E2924]"
              />
              <div
                aria-hidden="true"
                className="absolute left-[10%] top-[1.25rem] sm:top-[1.375rem] h-[2px] bg-[#2D6A4F] transition-all duration-500"
                style={{ width: `${(Math.min(4, Math.max(activeModule, doneCount)) / 4) * 80}%` }}
              />
              {MODULE_TABS.map((tab) => {
                const isActive = activeModule === tab.step;
                const isStepDone = isCompleted || completedSteps.includes(tab.step) || tab.step < activeModule;
                const TabIcon = tab.Icon;
                return (
                  <button
                    key={tab.step}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => {
                      speechService.triggerHaptic('light');
                      goToModule(tab.step);
                    }}
                    className="group relative flex flex-col items-center gap-1 px-0.5 text-center"
                  >
                    <span
                      className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? 'bg-[#9E2A2B] text-white shadow-[0_0_0_5px_#F8E7E3] dark:shadow-[0_0_0_5px_rgba(158,42,43,0.3)]'
                          : isStepDone
                          ? 'bg-[#2D6A4F] text-white'
                          : 'bg-white dark:bg-[#1F1C18] border border-[#DFD7C8] dark:border-[#3A332D] text-[#6E685F] dark:text-[#A8A29E] group-hover:border-[#9E2A2B] group-hover:text-[#9E2A2B]'
                      }`}
                    >
                      {isStepDone && !isActive ? (
                        <Check className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.75} />
                      ) : tab.step === 0 && !isStepDone ? (
                        <span className="font-serif font-bold text-base">T</span>
                      ) : (
                        <TabIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      )}
                    </span>
                    <span
                      className={`text-[11px] sm:text-xs font-bold leading-tight mt-0.5 ${
                        isActive
                          ? 'text-[#9E2A2B] dark:text-[#F87171]'
                          : 'text-[#1C1917] dark:text-[#F5F2EB]'
                      }`}
                    >
                      {tab.shortLabel}
                    </span>
                    <span className="hidden sm:block text-[10px] font-bold uppercase tracking-[0.08em] text-[#8C857B] dark:text-[#A8A29E]">
                      STEP {tab.step + 1}
                    </span>
                  </button>
                );
              })}
            </nav>
          );
        })()}
      </div>

      {/* Main Layout: Step Content + 330px Sticky Right Rail on XL screens */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_330px] xl:gap-7 xl:items-start">
      <div className="min-w-0 flex flex-col">
      {/* ===================================================================== */}
      {/* MODULE A (STEP 1): SWIPEABLE VOCABULARY & PHONICS FLASHCARD           */}
      {/* ===================================================================== */}
      {activeModule === 0 && (() => {
        const totalWords = allStepOneWords.length;
        const safeIdx = Math.min(Math.max(0, currentVocabIdx), Math.max(0, totalWords - 1));
        const item = allStepOneWords[safeIdx] || allStepOneWords[0];
        const prevItem = safeIdx > 0 ? allStepOneWords[safeIdx - 1] : null;
        const nextItem = safeIdx < totalWords - 1 ? allStepOneWords[safeIdx + 1] : null;
        const isSaved = item ? savedWordIds.includes(item.id) : false;
        const isWordMastered = item ? masteredWordIds.includes(item.id) : false;
        const isNormalSpeaking = item ? speakingId === `${item.id}-normal` : false;
        const isSlowSpeaking = item ? speakingId === `${item.id}-slow` : false;
        const isSentenceSpeaking = item ? speakingId === `${item.id}-sentence` : false;
        const isMasked = item ? selfTestMaskWords && !unmaskedWordIds[item.id] : false;
        const masteredInLectureCount = allStepOneWords.filter((w) => masteredWordIds.includes(w.id)).length;

        const vocabSwipe = makeSwipeHandlers(
          () => setCurrentVocabIdx((i) => Math.min(totalWords - 1, i + 1)),
          () => setCurrentVocabIdx((i) => Math.max(0, i - 1))
        );

        return (
          <div className="space-y-5 animate-fade-up">
            {/* Step Header Row */}
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                Vocabulary &amp; phonics
              </h2>
              <span className="text-xs font-medium text-[#6E685F] dark:text-[#A8A29E]">
                {lecture.lectureNumber}.1
              </span>
            </div>

            {/* Progress Bar + Word Counter */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-[#EFE9DD] dark:bg-[#2E2924] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#9E2A2B] transition-all duration-300"
                  style={{ width: `${totalWords > 0 ? ((safeIdx + 1) / totalWords) * 100 : 0}%` }}
                />
              </div>
              <span className="font-ipa text-xs font-bold text-[#6E685F] dark:text-[#A8A29E] shrink-0">
                {safeIdx + 1} / {totalWords}
              </span>
            </div>

            {/* Swipe Hint + Self-test Toggle */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#6E685F] dark:text-[#A8A29E] inline-flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5" />
                Swipe the card for next / previous
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelfTestMaskWords((prev) => !prev);
                  setUnmaskedWordIds({});
                }}
                className={`min-h-[34px] px-3.5 py-1 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  selfTestMaskWords
                    ? 'border-[#9E2A2B] bg-[#9E2A2B] text-white'
                    : 'border-[#E7E0D6] dark:border-[#2E2924] bg-white dark:bg-[#1F1C18] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                }`}
              >
                {selfTestMaskWords ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>Self-test</span>
              </button>
            </div>

            {/* Single Swipeable Flashcard (PDF Pages 1 & 2) */}
            {item && (
              <article
                {...vocabSwipe}
                className="card p-5 sm:p-7 space-y-5 select-none cursor-grab active:cursor-grabbing transition-shadow hover:shadow-md"
              >
                {/* Top Meta Row: #01 · Noun + Bookmark */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#6E685F] dark:text-[#A8A29E]">
                    <span className="font-ipa font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                      #{String(safeIdx + 1).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F5F1E8] dark:bg-[#2A2520] text-[#57534E] dark:text-[#D6CFC4] font-medium">
                      {item.partOfSpeech}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveWord(item.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark word'}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                      isSaved
                        ? 'border-[#9E2A2B]/40 bg-[#F8E7E3] text-[#9E2A2B] dark:bg-[#9E2A2B]/20 dark:text-[#F87171]'
                        : 'border-[#E7E0D6] dark:border-[#2E2924] text-[#6E685F] hover:text-[#9E2A2B]'
                    }`}
                  >
                    {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                {/* Headword with Silent Letters in Crimson Dotted Underline */}
                <div>
                  {isMasked ? (
                    <button
                      type="button"
                      onClick={() => setUnmaskedWordIds((prev) => ({ ...prev, [item.id]: true }))}
                      className="px-4 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-dashed border-[#9E2A2B] text-sm font-semibold text-[#9E2A2B] dark:text-[#F87171]"
                    >
                      Tap to reveal word
                    </button>
                  ) : (
                    <h3 className="serif text-[40px] sm:text-[52px] font-bold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      {item.segments && item.segments.length > 0
                        ? item.segments.map((seg, idx) =>
                            seg.silent ? (
                              <span
                                key={idx}
                                title="Silent letter (not pronounced)"
                                className="text-[#9E2A2B] dark:text-[#F87171] underline decoration-dotted decoration-2 underline-offset-8"
                              >
                                {seg.text}
                              </span>
                            ) : (
                              <span key={idx}>{seg.text}</span>
                            )
                          )
                        : item.word}
                    </h3>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 mt-2.5">
                    <span className="font-ipa text-sm sm:text-base text-[#6E685F] dark:text-[#A8A29E]">
                      {item.ipa}
                    </span>
                    {item.silentLettersSummary && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F8E7E3] dark:bg-[#9E2A2B]/25 text-[#9E2A2B] dark:text-[#F87171] text-xs font-semibold">
                        {item.silentLettersSummary}
                      </span>
                    )}
                  </div>
                </div>

                {/* Audio Speed Buttons: 1.0x Natural + 0.65x Careful */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.word, `${item.id}-normal`, preferredSpeechRate)}
                    className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition-all ${
                      isNormalSpeaking
                        ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                        : 'bg-white dark:bg-[#141210] border-[#DFD7C8] dark:border-[#3A332D] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>1.0× Natural</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.word, `${item.id}-slow`, 0.65)}
                    className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition-all ${
                      isSlowSpeaking
                        ? 'bg-[#D97706] text-white border-[#D97706]'
                        : 'bg-white dark:bg-[#141210] border-[#DFD7C8] dark:border-[#3A332D] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#D97706]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>0.65× Careful</span>
                  </button>
                </div>

                {/* Nepali Meaning Box */}
                {languageMode !== 'english-only' && (
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F6F2E9] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]">
                    <span className="font-nepali text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      {item.nepaliMeaning}
                    </span>
                    {item.nepaliTransliteration && (
                      <span className="font-nepali text-xs sm:text-sm text-[#6E685F] dark:text-[#A8A29E] ml-2">
                        (उच्चारण: {item.nepaliTransliteration})
                      </span>
                    )}
                  </div>
                )}

                {/* Warm Gold PHONICS TIP Box */}
                <div className="p-4 rounded-2xl bg-[#FAF0DC] dark:bg-amber-950/30 border border-[#EED9B3] dark:border-amber-800/50 space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#9A5B13] dark:text-amber-400">
                    PHONICS TIP
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C3A10] dark:text-amber-100 leading-relaxed m-0">
                    {ENGLISH_USAGE_TIPS[item.id] && !isFullNepali
                      ? ENGLISH_USAGE_TIPS[item.id]
                      : item.usageTipNepali}
                  </p>
                </div>

                {/* EXAMPLE Sentence Box */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                      EXAMPLE
                    </div>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      “{item.englishExample}”
                    </p>
                    {languageMode !== 'english-only' && (
                      <p className="font-nepali text-xs sm:text-sm text-[#6E685F] dark:text-[#A8A29E] m-0">
                        {item.nepaliExampleTranslation}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.englishExample, `${item.id}-sentence`, preferredSpeechRate)}
                    aria-label="Listen to example sentence"
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isSentenceSpeaking
                        ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                        : 'border-[#E7E0D6] dark:border-[#2E2924] text-[#57534E] hover:border-[#9E2A2B]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Card Bottom Action Bar: ✓ Mastered | < PREV | NEXT: Word > */}
                <div className="pt-3 border-t border-[#EFE9DD] dark:border-[#2E2924] flex flex-wrap items-center justify-between gap-2">
                  {onToggleMasteredWord ? (
                    <button
                      type="button"
                      onClick={() => onToggleMasteredWord(item.id)}
                      className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        isWordMastered
                          ? 'bg-[#E2EFE8] text-[#1F5C3D] border border-[#B8D8C7] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-[#57534E] dark:text-[#A8A29E] hover:border-[#2D6A4F]'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>{isWordMastered ? 'Mastered' : 'Mark mastered'}</span>
                    </button>
                  ) : <span />}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!prevItem}
                      onClick={() => setCurrentVocabIdx((i) => Math.max(0, i - 1))}
                      className="min-h-[40px] px-3.5 py-2 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-bold uppercase tracking-wider text-[#6E685F] dark:text-[#A8A29E] disabled:opacity-40 inline-flex items-center gap-1 hover:border-[#1C1917]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>PREV</span>
                    </button>
                    <button
                      type="button"
                      disabled={!nextItem}
                      onClick={() => setCurrentVocabIdx((i) => Math.min(totalWords - 1, i + 1))}
                      className="min-h-[40px] px-4 py-2 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-40 inline-flex items-center gap-1.5 hover:border-[#9E2A2B]"
                    >
                      <span>NEXT{nextItem ? `: ${nextItem.word}` : ''}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Section Word Bank Horizontal Pills Card (PDF Pages 1 & 2) */}
            <div className="card p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="serif text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                    Section word bank
                  </h3>
                  <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                    Tap any word to jump to its card · {lecture.moduleA_vocabulary.length} words in this lesson{showMoreWords ? `, ${sectionBankWords.length} extra` : ''}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E2EFE8] dark:bg-emerald-950/50 text-[#1F5C3D] dark:text-emerald-300 text-xs font-bold shrink-0">
                  {masteredInLectureCount} mastered
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {visibleStepOneWords.map((w, idx) => {
                  const isCurrent = idx === safeIdx;
                  const isDone = masteredWordIds.includes(w.id);
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setCurrentVocabIdx(idx)}
                      className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 border transition-all ${
                        isCurrent
                          ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                          : isDone
                          ? 'bg-[#E2EFE8]/60 dark:bg-emerald-950/30 border-[#B8D8C7] dark:border-emerald-800 text-[#1F5C3D] dark:text-emerald-300'
                          : 'bg-[#FAF7F2] dark:bg-[#141210] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" />}
                      <span>{w.word}</span>
                    </button>
                  );
                })}
              </div>

              {sectionBankWords.length > 0 && (
                <button
                  type="button"
                  aria-pressed={showMoreWords}
                  onClick={() => {
                    setShowMoreWords((v) => !v);
                    setCurrentVocabIdx(0);
                    setVisibleVocabCount(showMoreWords ? 12 : 24);
                  }}
                  className="btn btn-g btn-sm mr-2"
                >
                  <Layers className="w-4 h-4" />
                  {showMoreWords ? 'Only this lesson’s words' : `More words (${sectionBankWords.length})`}
                </button>
              )}

              {visibleVocabCount < totalWords && (
                <button
                  type="button"
                  onClick={() => setVisibleVocabCount((prev) => prev + 10)}
                  className="min-h-[38px] px-4 py-1.5 rounded-full border border-[#DFD7C8] dark:border-[#3A332D] bg-white dark:bg-[#1F1C18] text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B] inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Load {Math.min(10, totalWords - visibleVocabCount)} more words</span>
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* ===================================================================== */}
      {/* MODULE B (STEP 2): SWIPEABLE PRONUNCIATION LAB & VOICE CHECK          */}
      {/* ===================================================================== */}
      {activeModule === 1 && ((lecture.soundSymbols?.length || 0) > 0 || lecture.phoneticsUnit) && (
        <div className="flex flex-col gap-4 mb-5">
          {lecture.soundSymbols && lecture.soundSymbols.length > 0 && <LessonSoundCards key={lecture.id} symbols={lecture.soundSymbols} />}
          {lecture.phoneticsUnit && onOpenPhonetics && <PhoneticsLink unit={lecture.phoneticsUnit} onOpen={onOpenPhonetics} />}
        </div>
      )}
      {activeModule === 2 && lecture.readWords && lecture.readWords.length > 0 && (
        <div className="mb-5">
          <SoundItOut key={lecture.id} words={lecture.readWords} />
        </div>
      )}
      {activeModule === 1 && (() => {
        const pronList = lecture.moduleB_pronunciation;
        const totalPron = pronList.length;
        const safePronIdx = Math.min(Math.max(0, currentPronIdx), Math.max(0, totalPron - 1));
        const item = pronList[safePronIdx] || pronList[0];
        const nextPronItem = safePronIdx < totalPron - 1 ? pronList[safePronIdx + 1] : null;
        const isListening = item ? listeningWordId === item.id : false;
        const micResult = item ? micResults[item.id] : undefined;
        const englishRule = item ? ENGLISH_PRONUNCIATION_RULES[item.id] : undefined;
        const matchingVocab = item
          ? allStepOneWords.find((v) => v.word.toLowerCase() === item.word.toLowerCase())
          : undefined;

        const pronSwipe = makeSwipeHandlers(
          () => setCurrentPronIdx((i) => Math.min(totalPron - 1, i + 1)),
          () => setCurrentPronIdx((i) => Math.max(0, i - 1))
        );

        return (
          <div className="space-y-5 animate-fade-up">
            {/* Step Header */}
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                Pronunciation lab
              </h2>
              <span className="text-xs font-medium text-[#6E685F] dark:text-[#A8A29E]">
                {lecture.lectureNumber}.2
              </span>
            </div>

            {/* Word Selector Pills + Swipe Hint */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {pronList.map((p, idx) => {
                  const active = idx === safePronIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setCurrentPronIdx(idx);
                        setVoiceSelfCheckResult(null);
                        setVoiceSelfCheckText('');
                      }}
                      className={`min-h-[36px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                        active
                          ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                          : 'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                      }`}
                    >
                      {p.word}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#6E685F] dark:text-[#A8A29E] inline-flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5" />
                Swipe the card for the next word
              </span>
            </div>

            {micError && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{micError}</span>
              </div>
            )}

            {/* Swipeable 2-Column Pronunciation Card (PDF Pages 3 & 4) */}
            {item && (
              <div
                {...pronSwipe}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch select-none cursor-grab active:cursor-grabbing"
              >
                {/* Left Dark Espresso Card: SAY THIS WORD */}
                <section className="lg:col-span-5 relative overflow-hidden rounded-[24px] bg-[#1C1917] text-[#F5F2EB] p-6 sm:p-7 flex flex-col items-center justify-between gap-4 text-center">
                  <div
                    aria-hidden="true"
                    className="absolute w-[240px] h-[240px] rounded-full border border-white/10 -top-[110px] -right-[80px] pointer-events-none"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C77B]">
                    SAY THIS WORD
                  </span>

                  <div>
                    <h3 className="serif m-0 text-[44px] sm:text-[52px] font-bold leading-[1.08]">
                      {matchingVocab?.segments && matchingVocab.segments.length > 0
                        ? matchingVocab.segments.map((seg, idx) =>
                            seg.silent ? (
                              <span
                                key={idx}
                                className="text-[#F87171] underline decoration-dotted decoration-2 underline-offset-8"
                              >
                                {seg.text}
                              </span>
                            ) : (
                              <span key={idx}>{seg.text}</span>
                            )
                          )
                        : item.word}
                    </h3>
                    <div className="font-ipa text-xs sm:text-sm text-[#C9C1B4] mt-2">
                      {item.ipa} · {item.syllables.length} {item.syllables.length === 1 ? 'syllable' : 'syllables'}
                    </div>
                  </div>

                  {/* Speed Selector Pills: 0.5x | 0.75x | 1.0x */}
                  <div className="inline-flex items-center p-1 rounded-full bg-[#2A2520] border border-white/10">
                    {([0.5, 0.75, 1] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => {
                          setPronCardSpeed(spd);
                          handleSpeak(item.word, `${item.id}-spd-${spd}`, spd);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                          pronCardSpeed === spd
                            ? 'bg-[#9E2A2B] text-white'
                            : 'text-[#C9C1B4] hover:text-white'
                        }`}
                      >
                        {spd === 1 ? '1.0×' : `${spd}×`}
                      </button>
                    ))}
                  </div>

                  {/* Normal + Slow 0.6x Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 w-full">
                    <button
                      type="button"
                      onClick={() => handleSpeak(item.word, `${item.id}-pron-norm`, pronCardSpeed)}
                      className="min-h-[46px] rounded-full bg-[#F5F2EB] text-[#1C1917] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-white transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Normal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak(item.word, `${item.id}-pron-slow`, 0.6)}
                      className="min-h-[46px] rounded-full bg-[#2E2924] text-[#F5F2EB] border border-white/10 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-[#3A332C] transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Slow 0.6×</span>
                    </button>
                  </div>
                </section>

                {/* Right Light Card: TAP SYLLABLES + SOUNDS LIKE / AVOID + RULE */}
                <section className="lg:col-span-7 card p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B] mb-2.5">
                      TAP SYLLABLES · CAPS = STRESS
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {item.syllables.map((syl, sIdx) => {
                        const isStressed = sIdx === item.stressedSyllableIndex;
                        return (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => handleSpeak(item.word, `${item.id}-syl-${sIdx}`, 0.65)}
                            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold border transition-transform active:scale-95 ${
                              isStressed
                                ? 'bg-[#9E2A2B] border-[#9E2A2B] text-white'
                                : 'bg-[#FAF7F2] dark:bg-[#141210] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB]'
                            }`}
                          >
                            {isStressed ? syl.toUpperCase() : syl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2-Col SOUNDS LIKE vs AVOID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#EFE9DD] dark:border-[#2E2924]">
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                        SOUNDS LIKE
                      </div>
                      <div className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] mt-0.5">
                        “{item.simplifiedPhonetic}”
                      </div>
                      {languageMode !== 'english-only' && (
                        <div className="font-nepali text-xs text-[#6E685F] dark:text-[#A8A29E] mt-0.5">
                          {item.nepaliPhoneticHint}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                        AVOID
                      </div>
                      <div className="text-sm font-semibold text-[#9E2A2B] dark:text-[#F87171] line-through mt-1">
                        {item.commonMispronunciation}
                      </div>
                    </div>
                  </div>

                  {/* Warm Gold Rule Box */}
                  <div className="p-4 rounded-2xl bg-[#FAF0DC] dark:bg-amber-950/30 border border-[#EED9B3] dark:border-amber-800/50 space-y-1">
                    <div className="text-xs font-bold text-[#7C470E] dark:text-amber-300">
                      Rule: {item.ruleTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C3A10] dark:text-amber-100 leading-relaxed m-0">
                      {englishRule && !isFullNepali ? englishRule : item.ruleExplanationNepali}
                    </p>
                  </div>
                </section>
              </div>
            )}

            {/* Pagination Dots + NEXT Word Link */}
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="w-16" />
              <div className="flex items-center gap-1.5">
                {pronList.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Go to word ${idx + 1}`}
                    onClick={() => setCurrentPronIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === safePronIdx
                        ? 'w-6 bg-[#9E2A2B]'
                        : 'w-2 bg-[#DFD7C8] dark:bg-[#3A332D]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                disabled={!nextPronItem}
                onClick={() => setCurrentPronIdx((i) => Math.min(totalPron - 1, i + 1))}
                className="text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-30 inline-flex items-center gap-1 hover:text-[#9E2A2B]"
              >
                <span>NEXT {nextPronItem ? nextPronItem.word : ''}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* VOICE CHECK Card (PDF Pages 3 & 4) */}
            {item && (
              <section className="card p-6 sm:p-8 flex flex-col items-center text-center space-y-3">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8C857B]">
                  VOICE CHECK
                </div>
                <button
                  type="button"
                  onClick={() => handleMicPractice(item)}
                  disabled={isListening}
                  aria-label={`Tap and say ${item.word}`}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white shadow-[0_0_0_8px_#F8E7E3] dark:shadow-[0_0_0_8px_rgba(158,42,43,0.25)] transition-transform active:scale-95 ${
                    isListening ? 'bg-[#D97706] animate-pulse' : 'bg-[#9E2A2B] hover:bg-[#872223]'
                  }`}
                >
                  <Mic className="w-7 h-7 sm:w-8 sm:h-8" />
                </button>
                <div className="serif text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] pt-1">
                  {isListening ? 'Listening... speak now' : `Tap and say “${item.word}”`}
                </div>

                {micResult && (
                  <div
                    className={`max-w-md w-full p-3.5 rounded-2xl border text-xs sm:text-sm ${
                      micResult.passed
                        ? 'bg-[#E2EFE8] dark:bg-emerald-950/40 border-[#B8D8C7] text-[#1F5C3D] dark:text-emerald-200'
                        : 'bg-[#FAF0DC] dark:bg-amber-950/40 border-[#EED9B3] text-[#7C470E] dark:text-amber-200'
                    }`}
                  >
                    <div className="font-bold mb-0.5">
                      {micResult.passed ? '✓ Clear pronunciation!' : 'Keep practicing'} ({micResult.score}% match)
                    </div>
                    <div>{isFullNepali ? micResult.feedbackNepali : micResult.feedbackEnglish}</div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowVoiceTextFallback((prev) => !prev)}
                  className="text-xs text-[#6E685F] dark:text-[#A8A29E] underline underline-offset-4 hover:text-[#9E2A2B]"
                >
                  No mic? Type what you said for a self-check.
                </button>

                {showVoiceTextFallback && (
                  <div className="w-full max-w-sm pt-2 flex flex-col sm:flex-row items-center gap-2">
                    <input
                      type="text"
                      value={voiceSelfCheckText}
                      onChange={(e) => setVoiceSelfCheckText(e.target.value)}
                      placeholder={`Type how you pronounced "${item.word}"...`}
                      className="w-full min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm text-center"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const cleaned = voiceSelfCheckText.trim().toLowerCase();
                        const target = item.word.toLowerCase();
                        const phonetic = item.simplifiedPhonetic.toLowerCase();
                        if (!cleaned) return;
                        if (cleaned === target || cleaned === phonetic) {
                          setVoiceSelfCheckResult(`✓ Great! "${item.word}" sounds like "${item.simplifiedPhonetic}".`);
                        } else {
                          setVoiceSelfCheckResult(`Tip: Aim for "${item.simplifiedPhonetic}" (${item.ipa}) — avoid "${item.commonMispronunciation}".`);
                        }
                      }}
                      className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#9E2A2B] text-white text-xs font-semibold shrink-0"
                    >
                      Check
                    </button>
                  </div>
                )}
                {voiceSelfCheckResult && (
                  <p className="text-xs text-[#2D6A4F] dark:text-emerald-400 font-medium m-0">
                    {voiceSelfCheckResult}
                  </p>
                )}
              </section>
            )}
          </div>
        );
      })()}


      {/* ===================================================================== */}
      {/* MODULE C (STEP 3): SPELLING RULES, DICTATION BEE & PATTERN BANK       */}
      {/* ===================================================================== */}
      {activeModule === 2 && (() => {
        const dictationTotal = lecture.moduleA_vocabulary.length;
        const safeDictIdx = Math.min(Math.max(0, dictationWordIdx), Math.max(0, dictationTotal - 1));
        const prevDictIdx = safeDictIdx > 0 ? safeDictIdx - 1 : null;
        const nextDictIdx = safeDictIdx < dictationTotal - 1 ? safeDictIdx + 1 : null;

        const dictationSwipe = makeSwipeHandlers(
          () => {
            if (nextDictIdx !== null) handleSelectDictationWord(nextDictIdx, true);
          },
          () => {
            if (prevDictIdx !== null) handleSelectDictationWord(prevDictIdx, true);
          }
        );

        const totalQuizzes = spellingQuizzes.length;
        const safeQuizIdx = Math.min(Math.max(0, currentSpellQuizIdx), Math.max(0, totalQuizzes - 1));
        const activeQuiz = spellingQuizzes[safeQuizIdx] || spellingQuizzes[0];

        const quizSwipe = makeSwipeHandlers(
          () => setCurrentSpellQuizIdx((i) => Math.min(totalQuizzes - 1, i + 1)),
          () => setCurrentSpellQuizIdx((i) => Math.max(0, i - 1))
        );

        const SILENT_PATTERNS = [
          {
            pattern: 'kn-',
            rule: 'Silent k before n',
            words: 'knight, knee, knock, know',
            sample: 'knight, knee, knock',
            nepaliHint: 'नेपाली उच्चारण: "k" उच्चारण हुँदैन — सिधै "n" बाट सुरु गर्नुहोस्।',
          },
          {
            pattern: 'wr-',
            rule: 'Silent w before r',
            words: 'wrist, write, wrong, wrap',
            sample: 'wrist, write, wrong',
            nepaliHint: 'नेपाली उच्चारण: "w" मौन हुन्छ — सिधै "r" बाट उच्चारण सुरु गर्नुहोस्।',
          },
          {
            pattern: '-mb',
            rule: 'Silent b after m',
            words: 'thumb, climb, comb, debt*',
            sample: 'thumb, climb, comb',
            nepaliHint: 'नेपाली उच्चारण: शब्दको अन्त्यमा m पछि आउने "b" मौन रहन्छ।',
          },
          {
            pattern: '-lm',
            rule: 'Silent l before m',
            words: 'calm, palm, almond, balm',
            sample: 'calm, palm, almond',
            nepaliHint: 'नेपाली उच्चारण: "m" को अगाडि आउने "l" उच्चारण हुँदैन (काम, पाम)।',
          },
          {
            pattern: '-ght',
            rule: 'Silent gh before t',
            words: 'knight, light, thought, daughter',
            sample: 'knight, light, thought',
            nepaliHint: 'नेपाली उच्चारण: "-ght" मा "gh" पूर्ण रूपमा मौन हुन्छ, केवल "t" सुनिन्छ।',
          },
          {
            pattern: '-gn',
            rule: 'Silent g before n',
            words: 'sign, foreign, design, align',
            sample: 'sign, foreign, design',
            nepaliHint: 'नेपाली उच्चारण: "n" भन्दा अगाडिको "g" मौन हुन्छ (साइन, फरेन)।',
          },
        ];

        const activePattern = SILENT_PATTERNS[selectedPatternIdx] || SILENT_PATTERNS[0];

        const attemptedDictCount = Object.keys(dictationResultsByWordId).length;
        const dictationAccuracyPct =
          attemptedDictCount > 0
            ? Math.round((dictationCorrectCount / attemptedDictCount) * 100)
            : null;

        return (
          <div className="space-y-5 animate-fade-up">
            {/* Step Header */}
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                Spelling &amp; dictation
              </h2>
              <span className="text-xs font-medium text-[#6E685F] dark:text-[#A8A29E]">
                {lecture.lectureNumber}.3
              </span>
            </div>

            {/* SPELLING RULE Master Card (PDF Pages 5 & 6) */}
            <section className="rounded-[24px] bg-[#EFE9DD] dark:bg-[#231F1B] border border-[#E2DACB] dark:border-[#352F29] p-5 sm:p-6 space-y-4">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#9E2A2B] dark:text-[#F87171]">
                  SPELLING RULE
                </div>
                <h3 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0 mt-1">
                  {isFirstOriginal ? 'The silent “-e” drop vs keep rule' : lecture.moduleC_spelling.ruleTitle}
                </h3>
                {languageMode !== 'english-only' && (
                  <p className="font-nepali text-xs sm:text-sm text-[#6E685F] dark:text-[#A8A29E] m-0 mt-1">
                    {isFirstOriginal
                      ? 'स्वर (-ing/-ed) थप्दा अन्तिमको मौन “-e” हट्छ; व्यञ्जन (-ly/-ful/-less) थप्दा रहन्छ।'
                      : lecture.moduleC_spelling.nepaliExplanation}
                  </p>
                )}
              </div>

              {!isFirstOriginal && (
                <div className="rounded-2xl bg-white dark:bg-[#1A1714] border border-[#E7E0D6] dark:border-[#2E2924] p-4">
                  <div className="font-ipa text-sm sm:text-base font-bold text-[#9E2A2B] dark:text-[#F87171]">
                    {lecture.moduleC_spelling.formula}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {lecture.moduleC_spelling.examples.map((ex, i) => {
                      const right = ex.correctSpelling || ex.resultWord || ex.baseWord;
                      return (
                        <button key={i} type="button" onClick={() => handleSpeak(right, `rule-${i}`, preferredSpeechRate)} className="pill">
                          <Volume2 className="w-3.5 h-3.5" />
                          {right}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {isFirstOriginal && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white dark:bg-[#1A1714] border border-[#E7E0D6] dark:border-[#2E2924] p-4 space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#9E2A2B] dark:text-[#F87171]">
                    DROP -e <span className="font-normal text-[#6E685F] dark:text-[#A8A29E] lowercase">before -ing, -ed, -able</span>
                  </div>
                  <div className="font-ipa text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    write → writing
                  </div>
                  <div className="font-ipa text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    argue → argument
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#1A1714] border border-[#E7E0D6] dark:border-[#2E2924] p-4 space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#2D6A4F] dark:text-emerald-400">
                    KEEP -e <span className="font-normal text-[#6E685F] dark:text-[#A8A29E] lowercase">before -ly, -ful, -less</span>
                  </div>
                  <div className="font-ipa text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    hope → hopeful
                  </div>
                  <div className="font-ipa text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    subtle → subtlety
                  </div>
                </div>
              </div>
              )}
            </section>

            {/* 2-Column Split Grid: Left = Audio Dictation Bee | Right = Quizzes + Pattern Bank + Common Slips */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT COLUMN: Audio Dictation Bee (Swipeable) */}
              {currentDictationWord && (
                <section
                  {...dictationSwipe}
                  className="lg:col-span-6 card p-5 sm:p-6 space-y-4 select-none"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Audio dictation bee
                      </h3>
                      <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                        Listen and type the exact spelling — silent letters included
                      </p>
                    </div>
                    <span className="font-ipa text-xs font-bold text-[#6E685F] dark:text-[#A8A29E] shrink-0">
                      Word {safeDictIdx + 1} of {dictationTotal}
                    </span>
                  </div>

                  {/* Progress Bar + Swipe Hint */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full bg-[#EFE9DD] dark:bg-[#2E2924] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#9E2A2B] transition-all duration-300"
                        style={{ width: `${dictationTotal > 0 ? ((safeDictIdx + 1) / dictationTotal) * 100 : 0}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-[#6E685F] dark:text-[#A8A29E] inline-flex items-center gap-1 shrink-0">
                      <ArrowRight className="w-3 h-3" />
                      Swipe for next word
                    </span>
                  </div>

                  {/* Audio Buttons Row: Hear word (Crimson) | Slow | Clue */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          currentDictationWord.word,
                          `dictation-${currentDictationWord.id}`,
                          preferredSpeechRate
                        )
                      }
                      className="min-h-[42px] px-4 py-2 rounded-full bg-[#9E2A2B] hover:bg-[#872223] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Hear word</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          currentDictationWord.word,
                          `dictation-slow-${currentDictationWord.id}`,
                          0.6
                        )
                      }
                      className="min-h-[42px] px-4 py-2 rounded-full bg-white dark:bg-[#141210] border border-[#DFD7C8] dark:border-[#3A332D] text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-1.5 hover:border-[#9E2A2B]"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Slow</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDictationShowHint((prev) => !prev)}
                      className={`min-h-[42px] px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        dictationShowHint
                          ? 'bg-[#FAF0DC] border-[#EED9B3] text-[#7C470E]'
                          : 'bg-white dark:bg-[#141210] border-[#DFD7C8] dark:border-[#3A332D] text-[#1C1917] dark:text-[#F5F2EB]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Clue</span>
                    </button>
                  </div>

                  {/* Clue Banner */}
                  <div className="p-3.5 rounded-2xl bg-[#F6F2E9] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                    <span>
                      Clue: <strong>{currentDictationWord.word.length} letters</strong>{currentDictationWord.segments?.some((x) => x.silent) ? ' · has a silent letter' : ''}
                    </span>
                    {dictationShowHint && (
                      <span className="ml-2 font-ipa font-bold text-[#9E2A2B] dark:text-[#F87171]">
                        (Starts with “{currentDictationWord.word.charAt(0).toLowerCase()}” · {currentDictationWord.nepaliMeaning})
                      </span>
                    )}
                  </div>

                  {/* Large Centered Input + Full-Width Crimson Check Button */}
                  <form onSubmit={handleCheckDictationSubmit} className="space-y-3">
                    <input
                      type="text"
                      value={dictationInput}
                      onChange={(e) => {
                        setDictationInput(e.target.value);
                        if (dictationChecked) setDictationChecked(false);
                      }}
                      placeholder="type the word..."
                      autoCapitalize="none"
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-white dark:bg-[#141210] border border-[#DFD7C8] dark:border-[#3A332D] serif text-xl sm:text-2xl text-center text-[#1C1917] dark:text-[#F5F2EB] focus:outline-none focus:border-[#9E2A2B]"
                    />
                    <button
                      type="submit"
                      disabled={!dictationInput.trim()}
                      className="w-full min-h-[48px] rounded-full bg-[#9E2A2B] hover:bg-[#872223] disabled:opacity-45 text-white font-semibold text-sm transition-colors"
                    >
                      Check spelling
                    </button>
                  </form>

                  {/* Feedback Box when Checked */}
                  {dictationChecked && (
                    <div
                      className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2 ${
                        dictationInput.trim().toLowerCase() ===
                        currentDictationWord.word.trim().toLowerCase()
                          ? 'bg-[#E2EFE8] dark:bg-emerald-950/40 border-[#B8D8C7] text-[#1F5C3D] dark:text-emerald-200'
                          : 'bg-[#F8E7E3] dark:bg-red-950/40 border-[#E6B8AF] text-[#9E2A2B] dark:text-red-200'
                      }`}
                    >
                      <div className="font-bold">
                        {dictationInput.trim().toLowerCase() ===
                        currentDictationWord.word.trim().toLowerCase()
                          ? `✓ Correct! "${currentDictationWord.word}"`
                          : `✗ Target spelling: "${currentDictationWord.word}" (${currentDictationWord.silentLettersSummary})`}
                      </div>
                      <p className="m-0 text-xs opacity-90">
                        {ENGLISH_USAGE_TIPS[currentDictationWord.id] && !isFullNepali
                          ? ENGLISH_USAGE_TIPS[currentDictationWord.id]
                          : currentDictationWord.usageTipNepali}
                      </p>
                    </div>
                  )}

                  {/* Footer Navigation: < PREV Word X | Word Y of Z | NEXT Word Z > */}
                  <div className="pt-3 border-t border-[#EFE9DD] dark:border-[#2E2924] flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      disabled={prevDictIdx === null}
                      onClick={() => prevDictIdx !== null && handleSelectDictationWord(prevDictIdx, true)}
                      className="min-h-[36px] px-3 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-bold text-[#6E685F] dark:text-[#A8A29E] disabled:opacity-35 inline-flex items-center gap-1 hover:border-[#9E2A2B]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>PREV {prevDictIdx !== null ? `Word ${prevDictIdx + 1}` : ''}</span>
                    </button>
                    <span className="font-ipa text-[#6E685F] dark:text-[#A8A29E]">
                      Word {safeDictIdx + 1} of {dictationTotal}
                    </span>
                    <button
                      type="button"
                      disabled={nextDictIdx === null}
                      onClick={() => nextDictIdx !== null && handleSelectDictationWord(nextDictIdx, true)}
                      className="min-h-[36px] px-3 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-bold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-35 inline-flex items-center gap-1 hover:border-[#9E2A2B]"
                    >
                      <span>NEXT {nextDictIdx !== null ? `Word ${nextDictIdx + 1}` : ''}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </section>
              )}

              {/* RIGHT COLUMN: Spelling Mini-Quizzes + Silent-Letter Pattern Bank + Common Slips */}
              <div className="lg:col-span-6 space-y-5">
                {/* 1. Paginated Spelling Mini-Quizzes Card */}
                {activeQuiz && (
                  <section {...quizSwipe} className="card p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Spelling mini-quizzes
                      </h3>
                      <div className="flex items-center gap-1.5">
                        {spellingQuizzes.map((q, idx) => (
                          <button
                            key={q.id}
                            type="button"
                            aria-label={`Quiz ${idx + 1}`}
                            onClick={() => setCurrentSpellQuizIdx(idx)}
                            className={`h-2 rounded-full transition-all ${
                              idx === safeQuizIdx
                                ? 'w-5 bg-[#9E2A2B]'
                                : 'w-2 bg-[#DFD7C8] dark:bg-[#3A332D]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3">
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                        QUESTION {safeQuizIdx + 1} OF {totalQuizzes}
                      </div>
                      <p className="serif text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        {activeQuiz.promptEnglish}
                      </p>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        {activeQuiz.options.map((opt) => {
                          const selected = spellingAnswers[activeQuiz.id];
                          const isThisSelected = selected === opt;
                          const isThisRight = opt === activeQuiz.correctAnswer;

                          let btnClass =
                            'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]';
                          if (selected) {
                            if (isThisRight) {
                              btnClass =
                                'bg-[#E2EFE8] dark:bg-emerald-950/50 border-[#2D6A4F] text-[#1F5C3D] dark:text-emerald-300 font-bold';
                            } else if (isThisSelected) {
                              btnClass =
                                'bg-[#F8E7E3] dark:bg-red-950/50 border-[#9E2A2B] text-[#9E2A2B] dark:text-red-300 line-through';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectSpellingAnswer(activeQuiz, opt)}
                              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-center transition-all ${btnClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {spellingAnswers[activeQuiz.id] && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-1 m-0">
                          {ENGLISH_QUIZ_EXPLANATIONS[activeQuiz.id] && !isFullNepali
                            ? ENGLISH_QUIZ_EXPLANATIONS[activeQuiz.id]
                            : activeQuiz.commonMistakeExplanationNepali}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        disabled={safeQuizIdx <= 0}
                        onClick={() => setCurrentSpellQuizIdx((i) => Math.max(0, i - 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#6E685F] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                      <span className="font-ipa text-[#6E685F]">
                        {safeQuizIdx + 1} / {totalQuizzes}
                      </span>
                      <button
                        type="button"
                        disabled={safeQuizIdx >= totalQuizzes - 1}
                        onClick={() => setCurrentSpellQuizIdx((i) => Math.min(totalQuizzes - 1, i + 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </section>
                )}

                {/* 2. Silent-letter Pattern Bank Card */}
                {(isOriginalLecture || lecture.phoneticsUnit === 9) && (
                <section className="card p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      Silent-letter pattern bank
                    </h3>
                    <span className="text-xs text-[#6E685F] dark:text-[#A8A29E]">
                      Tap a pattern
                    </span>
                  </div>

                  <div className="space-y-2">
                    {SILENT_PATTERNS.map((pat, idx) => {
                      const isSel = idx === selectedPatternIdx;
                      return (
                        <div
                          key={pat.pattern}
                          onClick={() => setSelectedPatternIdx(idx)}
                          className={`p-3 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                            isSel
                              ? 'bg-[#F8E7E3]/70 dark:bg-[#9E2A2B]/20 border-[#9E2A2B]'
                              : 'bg-[#FAF7F2] dark:bg-[#141210] border-[#E7E0D6] dark:border-[#2E2924] hover:border-[#9E2A2B]/50'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-ipa text-sm font-bold text-[#9E2A2B] dark:text-[#F87171] w-11 shrink-0">
                              {pat.pattern}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                                {pat.rule}
                              </div>
                              <div className="text-xs text-[#6E685F] dark:text-[#A8A29E] truncate">
                                {pat.words}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPatternIdx(idx);
                              handleSpeak(pat.sample, `pat-${pat.pattern}`, preferredSpeechRate);
                            }}
                            aria-label={`Listen to ${pat.pattern} words`}
                            className="w-8 h-8 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] shrink-0 hover:border-[#9E2A2B]"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {languageMode !== 'english-only' && activePattern && (
                    <div className="p-3.5 rounded-2xl bg-[#F6F2E9] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] font-nepali text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {activePattern.nepaliHint}
                    </div>
                  )}
                </section>
                )}

                {/* 3. Common Slips for Nepali Speakers Card */}
                <section className="card p-5 sm:p-6 space-y-3">
                  <div>
                    <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      Common slips for Nepali speakers
                    </h3>
                    <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                      Phonetic spelling habits from Devanagari — and the English fix
                    </p>
                  </div>

                  <div className="divide-y divide-[#EFE9DD] dark:divide-[#2E2924]">
                    {lecture.moduleC_spelling.examples.slice(0, 4).map((ex, idx) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 font-ipa">
                          <span className="text-[#9E2A2B] dark:text-[#F87171] line-through font-semibold">
                            {ex.commonWrongSpelling}
                          </span>
                          <span className="text-[#8C857B]">→</span>
                          <span className="text-[#1F5C3D] dark:text-emerald-400 font-bold">
                            {ex.correctSpelling}
                          </span>
                        </div>
                        <span className="text-xs text-[#6E685F] dark:text-[#A8A29E] text-right">
                          {ex.transformation}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            {/* Mobile Summary Cards at Bottom of Step 3 (PDF Page 6) */}
            <div className="space-y-3 xl:hidden">
              <div className="card p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="serif text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    Dictation accuracy
                  </div>
                  <div className="text-xs text-[#6E685F] dark:text-[#A8A29E]">
                    Based on the words you’ve checked so far
                  </div>
                </div>
                <span className="serif text-2xl sm:text-3xl font-bold text-[#1F5C3D] dark:text-emerald-400">
                  {dictationAccuracyPct === null ? '—' : `${dictationAccuracyPct}%`}
                </span>
              </div>

              <div className="card p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="serif text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    This lecture’s mistake notes
                  </div>
                  <div className="text-xs text-[#6E685F] dark:text-[#A8A29E]">
                    {lectureMistakes.length} items ready to re-drill
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMistakeNotesDrawer((prev) => !prev)}
                  className="min-h-[38px] px-4 py-1.5 rounded-full border border-[#DFD7C8] dark:border-[#3A332D] text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB]"
                >
                  {showMistakeNotesDrawer ? 'Hide' : 'Open'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ===================================================================== */}
      {/* MODULE D (STEP 4): GRAMMAR & SYNTAX (2-COLUMN SPLIT LAYOUT)           */}
      {/* ===================================================================== */}
      {activeModule === 3 && (() => {
        const comps = lecture.moduleD_grammar.syntaxComparisons;
        const activeComp =
          mapperMode === 'adverb' && comps.length > 1 ? comps[1] : comps[0];

        const activeBuilder = scrambledBuilders[0];
        const builderPlaced = activeBuilder
          ? builderPlacedIndices[activeBuilder.exercise.id] || []
          : [];
        const builderBuiltWords = activeBuilder
          ? builderPlaced.map((idx) => activeBuilder.scrambledTiles[idx]?.text || '')
          : [];
        const builderBuiltSentence = builderBuiltWords.join(' ').trim();
        const builderIsComplete =
          activeBuilder &&
          builderPlaced.length === activeBuilder.scrambledTiles.length &&
          activeBuilder.scrambledTiles.length > 0;
        const builderMatches =
          activeBuilder &&
          builderBuiltSentence.toLowerCase() === activeBuilder.targetSentence.toLowerCase();

        const totalGrammarEx = grammarExercises.length;
        const safeGrammarExIdx = Math.min(
          Math.max(0, currentGrammarQuizIdx),
          Math.max(0, totalGrammarEx - 1)
        );
        const activeGrammarEx = grammarExercises[safeGrammarExIdx] || grammarExercises[0];

        const grammarExSwipe = makeSwipeHandlers(
          () => setCurrentGrammarQuizIdx((i) => Math.min(totalGrammarEx - 1, i + 1)),
          () => setCurrentGrammarQuizIdx((i) => Math.max(0, i - 1))
        );

        // The verb-last order a Nepali speaker may use: English words in Nepali order
        const nepaliOrder = (comp: (typeof comps)[number]) => {
          const full = comp.nepaliFullSentence || comp.nepaliSentence || '';
          return [...comp.tokens].sort((a, b) => full.indexOf(a.nepaliText) - full.indexOf(b.nepaliText));
        };
        const wrongOrder = (comp: (typeof comps)[number]) => {
          const mark = /[?!.]$/.exec(comp.englishFullSentence || '')?.[0] || '.';
          const text = nepaliOrder(comp)
            .map((t) => t.englishText)
            .join(' ')
            .replace(/\b(She|He|We|They|You|It|My|Your|Our|The|This|That|There|Are|Is|Do|Does|Did|Can|What|Where|When|Who|How|Why|If|A|An)\b/g, (w) => w.toLowerCase());
          return `${text.charAt(0).toUpperCase()}${text.slice(1)}${mark}`;
        };
        const generatedSpots = comps.flatMap((comp, i) => {
          const right = comp.englishFullSentence || '';
          const wrong = wrongOrder(comp);
          const other = comps[(i + 1) % comps.length]?.englishFullSentence || '';
          if (!right || wrong.toLowerCase() === right.toLowerCase() || !other || other === right) return [];
          return [
            {
              id: `se-${lecture.id}-${i}`,
              prompt: 'Which sentence has the words in the wrong order?',
              options: i % 2 === 0 ? [right, wrong, other] : [other, right, wrong],
              correctAnswer: wrong,
              explanation: `This follows Nepali word order. In English we say: “${right}”`,
            },
          ];
        });

        const SPOT_ERRORS = !isFirstOriginal ? generatedSpots : [
          {
            id: 'se-1',
            prompt: 'Which sentence has a word-order mistake?',
            options: [
              'She calmly wrapped her wrist.',
              'She her wrist calmly wrapped.',
              'Calmly, she wrapped her wrist.',
            ],
            correctAnswer: 'She her wrist calmly wrapped.',
            explanation:
              'In English (S-V-O), the verb "wrapped" must come right after the subject "She", not at the end like Nepali S-O-V.',
          },
          {
            id: 'se-2',
            prompt: 'Which sentence places the manner adverb in the wrong spot?',
            options: [
              'He answered the question politely.',
              'He answered politely the question.',
              'He politely answered the question.',
            ],
            correctAnswer: 'He answered politely the question.',
            explanation:
              'Never split a verb and its direct object with a manner adverb — put "politely" after the object or before the verb.',
          },
          {
            id: 'se-3',
            prompt: 'Which sentence has a Nepali-style redundant preposition?',
            options: [
              'We discussed the new clinic schedule.',
              'We discussed about the new clinic schedule.',
              'We talked about the new clinic schedule.',
            ],
            correctAnswer: 'We discussed about the new clinic schedule.',
            explanation:
              'The English verb "discuss" already means "talk about", so it takes a direct object with no "about".',
          },
        ];

        const totalSpot = SPOT_ERRORS.length;
        const safeSpotIdx = Math.min(Math.max(0, currentSpotErrorIdx), Math.max(0, totalSpot - 1));
        const activeSpot = SPOT_ERRORS[safeSpotIdx];

        const spotSwipe = makeSwipeHandlers(
          () => setCurrentSpotErrorIdx((i) => Math.min(totalSpot - 1, i + 1)),
          () => setCurrentSpotErrorIdx((i) => Math.max(0, i - 1))
        );

        return (
          <div className="space-y-5 animate-fade-up">
            {/* Step Header */}
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                Grammar &amp; syntax
              </h2>
              <span className="text-xs font-medium text-[#6E685F] dark:text-[#A8A29E]">
                {lecture.lectureNumber}.4
              </span>
            </div>

            {/* 2-Column Split Grid (PDF Pages 7 & 8) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT COLUMN */}
              <div className="lg:col-span-6 space-y-5">
                {/* 1. ENGLISH SVO VS NEPALI SOV Card */}
                <section className="card p-5 sm:p-6 space-y-4">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#9E2A2B] dark:text-[#F87171]">
                    {isFirstOriginal ? 'ENGLISH SVO VS NEPALI SOV' : 'THE IDEA'}
                  </div>
                  <h3 className="serif text-xl sm:text-2xl font-bold leading-snug text-[#1C1917] dark:text-[#F5F2EB] m-0">
                    {isFirstOriginal ? 'Verb comes right after the subject; manner adverbs go last' : lecture.moduleD_grammar.topicTitle}
                  </h3>

                  {languageMode !== 'english-only' && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowNepaliGrammarExpl((prev) => !prev)}
                        className="min-h-[34px] px-3.5 py-1.5 rounded-full bg-[#F6F2E9] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-1.5"
                      >
                        <span>▸ व्याख्या (Nepali explanation)</span>
                      </button>
                      {showNepaliGrammarExpl && (
                        <p className="font-nepali text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] mt-2.5 p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] leading-relaxed">
                          {lecture.moduleD_grammar.explanationNepali}
                        </p>
                      )}
                    </div>
                  )}

                  <ul className="space-y-2.5 pt-1 m-0 list-none p-0">
                    {(!isFirstOriginal ? lecture.grammarPoints || lecture.moduleD_grammar.keyTakeawaysNepali : [
                      'English puts the verb immediately after the subject (S → V → O).',
                      'Manner adverbs (calmly, carefully) go after the object — never between verb and object.',
                      'Time expressions go either at the very end or at the very beginning.',
                    ]).map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                        <span className="w-5 h-5 rounded-full bg-[#E2EFE8] dark:bg-emerald-950/60 text-[#1F5C3D] dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 2. Sentence Structure Mapper Card */}
                {activeComp && (
                  <section className="card p-5 sm:p-6 space-y-4">
                    <div>
                      <h3 className="serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Sentence structure mapper
                      </h3>
                      <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                        Compare the order of the words in Nepali and in English
                      </p>
                    </div>

                    {/* Segmented Toggle: Action + object | + Manner adverb */}
                    <div className={`${comps.length > 1 ? 'grid' : 'hidden'} grid-cols-2 p-1 rounded-full bg-[#F5F1E8] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924]`}>
                      <button
                        type="button"
                        onClick={() => setMapperMode('action')}
                        className={`min-h-[36px] rounded-full text-xs font-bold transition-all ${
                          mapperMode === 'action'
                            ? 'bg-white dark:bg-[#1F1C18] text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                            : 'text-[#6E685F] dark:text-[#A8A29E]'
                        }`}
                      >
                        {isFirstOriginal ? 'Action + object' : 'Example 1'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapperMode('adverb')}
                        className={`min-h-[36px] rounded-full text-xs font-bold transition-all ${
                          mapperMode === 'adverb'
                            ? 'bg-white dark:bg-[#1F1C18] text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                            : 'text-[#6E685F] dark:text-[#A8A29E]'
                        }`}
                      >
                        {isFirstOriginal ? '+ Manner adverb' : 'Example 2'}
                      </button>
                    </div>

                    {/* NEPALI · SOV Blocks */}
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-2.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                        NEPALI ORDER
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {nepaliOrder(activeComp).map((tok, idx) => {
                          const style = ROLE_STYLES[tok.role] || ROLE_STYLES.Modifier;
                          return (
                            <div
                              key={`np-${idx}`}
                              className={`px-3 py-2 rounded-xl border ${style.border} ${style.bg}`}
                            >
                              <div className={`font-nepali text-xs sm:text-sm font-bold ${style.text}`}>
                                {tok.nepaliText}
                              </div>
                              <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#6E685F] dark:text-[#A8A29E]">
                                {tok.role}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Center Badge: VERB MOVES UP */}
                    <div className="flex justify-center -my-1">
                      <span className="px-3.5 py-1 rounded-full bg-[#FAF0DC] dark:bg-amber-950/50 border border-[#EED9B3] dark:border-amber-800 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C5313] dark:text-amber-300 inline-flex items-center gap-1.5">
                        <Shuffle className="w-3 h-3" />
                        <span>{isFirstOriginal ? 'VERB MOVES UP' : 'ORDER CHANGES'}</span>
                      </span>
                    </div>

                    {/* ENGLISH · SVO Blocks */}
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-2.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                        ENGLISH ORDER
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeComp.tokens.map((tok, idx) => {
                          const style = ROLE_STYLES[tok.role] || ROLE_STYLES.Modifier;
                          return (
                            <div
                              key={`en-${idx}`}
                              className={`px-3 py-2 rounded-xl border ${style.border} ${style.bg}`}
                            >
                              <div className={`text-xs sm:text-sm font-bold ${style.text}`}>
                                {tok.englishText}
                              </div>
                              <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#6E685F] dark:text-[#A8A29E]">
                                {tok.role}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Full-Width Listen Button */}
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          activeComp.englishFullSentence || '',
                          `mapper-${activeComp.id}`,
                          preferredSpeechRate
                        )
                      }
                      className="w-full min-h-[44px] px-4 py-2 rounded-full bg-white dark:bg-[#141210] border border-[#DFD7C8] dark:border-[#3A332D] text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center justify-center gap-2 hover:border-[#9E2A2B] transition-colors"
                    >
                      <Volume2 className="w-4 h-4 text-[#9E2A2B]" />
                      <span>{activeComp.englishFullSentence}</span>
                    </button>
                  </section>
                )}

                {/* 3. Where does the adverb go? Card */}
                {isFirstOriginal && (
                <section className="card p-5 sm:p-6 space-y-3.5">
                  <div>
                    <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      Where does the adverb go?
                    </h3>
                    <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                      Three natural positions in English — and what each one sounds like
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        pos: 'FRONT',
                        sentence: 'Calmly, the doctor explained the report.',
                        note: 'साहित्यिक वा जोड दिन — अल्पविराम (comma) पछि।',
                      },
                      {
                        pos: 'MID',
                        sentence: 'The doctor calmly explained the report.',
                        note: 'मुख्य क्रिया भन्दा ठीक अगाडि — औपचारिक लेखाइमा।',
                      },
                      {
                        pos: 'END',
                        sentence: 'The doctor explained the report calmly.',
                        note: 'दैनिक बोलचालमा सबैभन्दा स्वाभाविक स्थान।',
                      },
                    ].map((row) => (
                      <div
                        key={row.pos}
                        className="p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] flex items-start gap-3"
                      >
                        <span className="px-2.5 py-1 rounded-md bg-[#E2EFE8] dark:bg-emerald-950/60 text-[#1F5C3D] dark:text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0 mt-0.5">
                          {row.pos}
                        </span>
                        <div className="space-y-0.5">
                          <div className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                            {row.sentence}
                          </div>
                          {languageMode !== 'english-only' && (
                            <div className="font-nepali text-xs text-[#6E685F] dark:text-[#A8A29E]">
                              {row.note}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
                )}

                {/* 4. Nepali vs English at a glance Card */}
                {isOriginalLecture && (
                <section className="card p-5 sm:p-6 space-y-3">
                  <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                    Nepali vs English at a glance
                  </h3>
                  <div className="divide-y divide-[#EFE9DD] dark:divide-[#2E2924] text-xs sm:text-sm">
                    {[
                      {
                        np: 'क्रिया वाक्यको अन्त्यमा (S-O-V)',
                        en: 'Verb right after subject (S-V-O)',
                      },
                      {
                        np: 'नाम पछि नामयोगी (घर भित्र)',
                        en: 'Preposition before noun (inside the house)',
                      },
                      {
                        np: 'क्रियाविशेषण प्रायः क्रिया अगाडि',
                        en: 'Manner adverb after the object',
                      },
                    ].map((pair, idx) => (
                      <div key={idx} className="py-3 grid grid-cols-2 gap-3 items-center">
                        <span className="font-nepali text-[#6E685F] dark:text-[#A8A29E]">
                          {pair.np}
                        </span>
                        <span className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                          {pair.en}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
                )}
              </div>

              {/* RIGHT COLUMN */}
              <div className="lg:col-span-6 space-y-5">
                {/* 1. Sentence Builder Card */}
                {activeBuilder && (
                  <section className="card p-5 sm:p-6 space-y-4">
                    <div>
                      <h3 className="serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Sentence builder
                      </h3>
                      <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                        Tap the tiles in English order to say the Nepali sentence
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F6F2E9] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] font-nepali text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      {activeBuilder.exercise.nepaliPrompt}
                    </div>

                    {/* Dashed Drop Zone */}
                    <div className="min-h-[60px] p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border-2 border-dashed border-[#DFD7C8] dark:border-[#3A332D] flex flex-wrap items-center justify-center gap-2">
                      {builderPlaced.length === 0 ? (
                        <span className="text-xs text-[#8C857B]">
                          Tap the words in the right order
                        </span>
                      ) : (
                        builderPlaced.map((scrIdx, orderIdx) => {
                          const tile = activeBuilder.scrambledTiles[scrIdx];
                          if (!tile) return null;
                          return (
                            <button
                              key={`${scrIdx}-${orderIdx}`}
                              type="button"
                              onClick={() => handleToggleBuilderTile(activeBuilder.exercise.id, scrIdx)}
                              className="px-3.5 py-1.5 rounded-full bg-[#9E2A2B] text-white text-xs sm:text-sm font-semibold shadow-xs"
                            >
                              {tile.text}
                            </button>
                          );
                        })
                      )}
                    </div>

                    {/* Word Tiles Pool */}
                    <div className="flex flex-wrap items-center gap-2">
                      {activeBuilder.scrambledTiles.map((tile, scrIdx) => {
                        const used = builderPlaced.includes(scrIdx);
                        return (
                          <button
                            key={scrIdx}
                            type="button"
                            disabled={used}
                            onClick={() => handleToggleBuilderTile(activeBuilder.exercise.id, scrIdx)}
                            className={`min-h-[40px] px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all ${
                              used
                                ? 'opacity-30 border-[#E7E0D6] bg-transparent cursor-not-allowed'
                                : 'bg-white dark:bg-[#141210] border-[#DFD7C8] dark:border-[#3A332D] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                            }`}
                          >
                            {tile.text}
                          </button>
                        );
                      })}
                    </div>

                    {/* Builder Feedback when all tiles placed */}
                    {builderIsComplete && (
                      <div
                        className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold ${
                          builderMatches
                            ? 'bg-[#E2EFE8] dark:bg-emerald-950/40 border-[#B8D8C7] text-[#1F5C3D] dark:text-emerald-200'
                            : 'bg-[#FAF0DC] dark:bg-amber-950/40 border-[#EED9B3] text-[#7C470E] dark:text-amber-200'
                        }`}
                      >
                        {builderMatches
                          ? `✓ Spot on! "${activeBuilder.targetSentence}"`
                          : `Target English SVO order: "${activeBuilder.targetSentence}"`}
                      </div>
                    )}

                    {/* Action Buttons: < Undo | Reset | Hear answer */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={builderPlaced.length === 0}
                        onClick={() => {
                          if (builderPlaced.length === 0) return;
                          const lastIdx = builderPlaced[builderPlaced.length - 1];
                          handleToggleBuilderTile(activeBuilder.exercise.id, lastIdx);
                        }}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#6E685F] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Undo</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleResetBuilder(activeBuilder.exercise.id)}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#6E685F] inline-flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            activeBuilder.targetSentence,
                            `builder-${activeBuilder.exercise.id}`,
                            preferredSpeechRate
                          )
                        }
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-1.5 hover:border-[#9E2A2B]"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#9E2A2B]" />
                        <span>Hear answer</span>
                      </button>
                    </div>
                  </section>
                )}

                {/* 2. Capstone Exercises Card (Paginated 1 / 3) */}
                {activeGrammarEx && (
                  <section {...grammarExSwipe} className="card p-5 sm:p-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Capstone exercises
                      </h3>
                      <span className="font-ipa text-xs font-bold text-[#6E685F]">
                        {safeGrammarExIdx + 1} / {totalGrammarEx}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3">
                      <p className="serif text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        {activeGrammarEx.questionPrompt}
                      </p>

                      <div className="space-y-2">
                        {activeGrammarEx.options.map((opt) => {
                          const selected = grammarAnswers[activeGrammarEx.id];
                          const isThisSelected = selected === opt;
                          const isThisRight = opt === activeGrammarEx.correctAnswer;

                          let btnClass =
                            'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]';
                          if (selected) {
                            if (isThisRight) {
                              btnClass =
                                'bg-[#E2EFE8] dark:bg-emerald-950/50 border-[#2D6A4F] text-[#1F5C3D] dark:text-emerald-300 font-bold';
                            } else if (isThisSelected) {
                              btnClass =
                                'bg-[#F8E7E3] dark:bg-red-950/50 border-[#9E2A2B] text-[#9E2A2B] dark:text-red-300 line-through';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectGrammarAnswer(activeGrammarEx, opt)}
                              className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${btnClass}`}
                            >
                              <span>{opt}</span>
                              {selected && isThisRight && <Check className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {grammarAnswers[activeGrammarEx.id] && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-1 m-0">
                          {englishGrammar?.exerciseExplanationsEnglish[activeGrammarEx.id] && !isFullNepali
                            ? englishGrammar.exerciseExplanationsEnglish[activeGrammarEx.id]
                            : activeGrammarEx.explanationNepali}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        disabled={safeGrammarExIdx <= 0}
                        onClick={() => setCurrentGrammarQuizIdx((i) => Math.max(0, i - 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#6E685F] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        disabled={safeGrammarExIdx >= totalGrammarEx - 1}
                        onClick={() =>
                          setCurrentGrammarQuizIdx((i) => Math.min(totalGrammarEx - 1, i + 1))
                        }
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </section>
                )}

                {/* 3. Spot the Error Card (Paginated 1 / 3) */}
                {activeSpot && (
                  <section {...spotSwipe} className="card p-5 sm:p-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                          Spot the error
                        </h3>
                        <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                          Tap the sentence that sounds unnatural in English
                        </p>
                      </div>
                      <span className="font-ipa text-xs font-bold text-[#6E685F] shrink-0">
                        {safeSpotIdx + 1} / {totalSpot}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3">
                      <p className="serif text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        {activeSpot.prompt}
                      </p>

                      <div className="space-y-2">
                        {activeSpot.options.map((opt) => {
                          const selected = spotErrorAnswers[activeSpot.id];
                          const isThisSelected = selected === opt;
                          const isThisRight = opt === activeSpot.correctAnswer;

                          let btnClass =
                            'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]';
                          if (selected) {
                            if (isThisRight) {
                              btnClass =
                                'bg-[#E2EFE8] dark:bg-emerald-950/50 border-[#2D6A4F] text-[#1F5C3D] dark:text-emerald-300 font-bold';
                            } else if (isThisSelected) {
                              btnClass =
                                'bg-[#F8E7E3] dark:bg-red-950/50 border-[#9E2A2B] text-[#9E2A2B] dark:text-red-300';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setSpotErrorAnswers((prev) => ({ ...prev, [activeSpot.id]: opt }));
                                if (opt === activeSpot.correctAnswer) {
                                  speechService.playCorrectTone();
                                } else {
                                  speechService.playWrongTone();
                                }
                              }}
                              className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${btnClass}`}
                            >
                              <span>{opt}</span>
                              {selected && isThisRight && <Check className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {spotErrorAnswers[activeSpot.id] && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-1 m-0">
                          {activeSpot.explanation}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        disabled={safeSpotIdx <= 0}
                        onClick={() => setCurrentSpotErrorIdx((i) => Math.max(0, i - 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#6E685F] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        disabled={safeSpotIdx >= totalSpot - 1}
                        onClick={() => setCurrentSpotErrorIdx((i) => Math.min(totalSpot - 1, i + 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ===================================================================== */}
      {/* MODULE E (STEP 5): REAL-LIFE DIALOGUE (2-COLUMN SPLIT LAYOUT)         */}
      {/* ===================================================================== */}
      {activeModule === 4 && lecture.readWrite && (
        <div className="mt-5 order-last">
          <ReadAndWrite key={lecture.id} {...lecture.readWrite} />
        </div>
      )}
      {activeModule === 4 && (() => {
        const dlg = lecture.moduleE_dialogue;
        const lines = dlg?.lines || [];
        const totalLines = lines.length || 6;
        const curLineIdx = activeDialogueLineIdx !== null ? activeDialogueLineIdx : 1;

        const totalCompQ = dialogueQuestions.length;
        const safeCompIdx = Math.min(Math.max(0, currentDialogueQuizIdx), Math.max(0, totalCompQ - 1));
        const activeCompQ = dialogueQuestions[safeCompIdx] || dialogueQuestions[0];

        const compSwipe = makeSwipeHandlers(
          () => setCurrentDialogueQuizIdx((i) => Math.min(totalCompQ - 1, i + 1)),
          () => setCurrentDialogueQuizIdx((i) => Math.max(0, i - 1))
        );

        const KEY_PHRASES = isFirstOriginal
          ? [
              { id: 'kp-1', en: 'Nothing looks broken', np: 'केही भाँचिएको देखिँदैन' },
              { id: 'kp-2', en: 'Without a doubt', np: 'निःसन्देह / पक्कै पनि' },
              { id: 'kp-3', en: 'Take a calm breath', np: 'शान्त सास फेर्नुहोस्' },
              { id: 'kp-4', en: 'Wrap it gently', np: 'यसलाई बिस्तारै बाँध्नुहोस्' },
              { id: 'kp-5', en: 'Sign at the reception desk', np: 'रिसेप्सनमा हस्ताक्षर गर्नुहोस्' },
            ]
          : [...lines]
              .sort((a, b) => a.english.length - b.english.length)
              .slice(0, 4)
              .map((l, i) => ({ id: `${lecture.id}-kp-${i}`, en: l.english, np: l.nepali }));

        // One line to practise: a full line with a word from this lesson in it
        const practiceLine =
          lines.find((l) => l.highlightedWords.length > 0 && l.english.length > 18 && l.english.length < 90) || lines[0];

        const savedPhraseCount = Object.values(savedPhraseIds).filter(Boolean).length;

        const renderHighlightedDialogueText = (text: string, highlights: string[]) => {
          if (!highlights || highlights.length === 0) return text;
          const escaped = highlights
            .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .filter(Boolean);
          if (escaped.length === 0) return text;
          const regex = new RegExp(`(\\b(?:${escaped.join('|')})\\b)`, 'gi');
          const parts = text.split(regex);
          return parts.map((part, i) => {
            const isMatch = highlights.some((h) => h.toLowerCase() === part.toLowerCase());
            if (isMatch) {
              return (
                <strong
                  key={i}
                  className="text-[#9E2A2B] dark:text-[#F87171] font-bold underline decoration-dotted underline-offset-4"
                >
                  {part}
                </strong>
              );
            }
            return <span key={i}>{part}</span>;
          });
        };

        return (
          <div className="space-y-5 animate-fade-up">
            {/* Step Header */}
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                Real-life dialogue
              </h2>
              <span className="text-xs font-medium text-[#6E685F] dark:text-[#A8A29E]">
                {lecture.lectureNumber}.5
              </span>
            </div>

            {/* 2-Column Split Grid (PDF Pages 9 & 10) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT COLUMN: Dark Audio Player + Toggles + Alternating Chat Bubbles */}
              <div className="lg:col-span-7 space-y-4">
                {/* 1. Dark Espresso Audio Player Card */}
                <section className="rounded-[24px] bg-[#1C1917] text-[#F5F2EB] p-5 sm:p-6 space-y-4">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E9C77B]">
                      SCENE{!isFirstOriginal && dlg?.setting ? ` · ${dlg.setting}` : isFirstOriginal ? ' · CLINIC VISIT' : ''}
                    </div>
                    <h3 className="serif text-xl sm:text-2xl font-bold text-[#F5F2EB] m-0 mt-1">
                      {dlg?.title || 'At the community clinic'}
                    </h3>
                    {languageMode !== 'english-only' && (
                      <p className="font-nepali text-xs sm:text-sm text-[#C9C1B4] m-0 mt-0.5">
                        {dlg?.nepaliTitle || 'सामुदायिक क्लिनिकमा (डाक्टर र बिरामीबीच संवाद)'}
                      </p>
                    )}
                  </div>

                  {/* Player Controls Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDialogueLineIdx((prev) =>
                            prev !== null ? Math.max(0, prev - 1) : 0
                          )
                        }
                        aria-label="Previous line"
                        className="w-9 h-9 rounded-full bg-[#2A2520] border border-white/10 flex items-center justify-center text-[#F5F2EB] hover:bg-[#3A332C]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePlayFullDialogue(dialoguePlaybackRate)}
                        aria-label={isPlayingFullDialogue ? 'Stop dialogue' : 'Play dialogue'}
                        className="w-11 h-11 rounded-full bg-[#9E2A2B] hover:bg-[#872223] text-white flex items-center justify-center shadow-sm transition-colors"
                      >
                        {isPlayingFullDialogue ? (
                          <Square className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveDialogueLineIdx((prev) =>
                            prev !== null ? Math.min(totalLines - 1, prev + 1) : 1
                          )
                        }
                        aria-label="Next line"
                        className="w-9 h-9 rounded-full bg-[#2A2520] border border-white/10 flex items-center justify-center text-[#F5F2EB] hover:bg-[#3A332C]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex-1 min-w-[140px] space-y-1">
                      <div className="h-1.5 rounded-full bg-[#2E2924] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#E9C77B] transition-all duration-300"
                          style={{
                            width: `${totalLines > 0 ? ((curLineIdx + 1) / totalLines) * 100 : 33}%`,
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#C9C1B4]">
                        <span>
                          Line {curLineIdx + 1} of {totalLines}
                        </span>
                        <span>~1 min</span>
                      </div>
                    </div>

                    {/* Speed Pills: 0.5x | 0.75x | 1.0x */}
                    <div className="inline-flex items-center p-1 rounded-full bg-[#2A2520] border border-white/10">
                      {([0.5, 0.75, 1.0] as const).map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setDialoguePlaybackRate(spd)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                            dialoguePlaybackRate === spd
                              ? 'bg-[#9E2A2B] text-white'
                              : 'text-[#C9C1B4] hover:text-white'
                          }`}
                        >
                          {spd === 1 ? '1.0×' : `${spd}×`}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 2. Toggles Bar: नेपाली अर्थ + Role-play Aarav */}
                <div className="card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDialogueNepali((prev) => !prev)}
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]"
                  >
                    <span
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                        showDialogueNepali ? 'bg-[#9E2A2B] justify-end' : 'bg-[#DFD7C8] dark:bg-[#3A332D] justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                    </span>
                    <span className="font-nepali">नेपाली अर्थ</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={hideDialogueText}
                    onClick={() => {
                      setHideDialogueText((v) => !v);
                      setShowSceneWords({});
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]"
                  >
                    {hideDialogueText ? <EyeOff className="w-4 h-4 crim" /> : <Ear className="w-4 h-4 crim" />}
                    {hideDialogueText ? 'Show all text' : 'Listen without text'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRolePlaySpeaker((prev) => (prev === 'B' ? 'off' : 'B'))
                    }
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]"
                  >
                    <span
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                        rolePlaySpeaker !== 'off'
                          ? 'bg-[#9E2A2B] justify-end'
                          : 'bg-[#DFD7C8] dark:bg-[#3A332D] justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                    </span>
                    <span>Role-play {lines[1]?.speaker || 'Aarav'}</span>
                  </button>
                </div>

                {/* 3. Alternating Chat Bubbles (DG on Left, Aarav on Right) */}
                <div className="space-y-3.5">
                  {lines.map((line, idx) => {
                    const lineId = `dlg-${lecture.id}-${idx}`;
                    const isEven = idx % 2 === 0;
                    const speakerIdx = (idx % 2) as 0 | 1;
                    const isActive =
                      activeDialogueLineIdx === idx ||
                      speakingId === `${lineId}-norm` ||
                      speakingId === `${lineId}-slow` ||
                      (!isPlayingFullDialogue && activeDialogueLineIdx === null && idx === 1);
                    const initials = line.speaker
                      .split(/\s+/)
                      .map((w) => w.replace(/[^A-Za-z]/g, '').charAt(0))
                      .join('')
                      .slice(0, 2)
                      .toUpperCase();

                    return (
                      <div
                        key={lineId}
                        className={`flex items-start gap-2.5 ${
                          isEven ? 'justify-start' : 'justify-end'
                        }`}
                      >
                        {isEven && (
                          <span className="w-8 h-8 rounded-full bg-[#EFE9DD] dark:bg-[#2A2520] text-[#1C1917] dark:text-[#F5F2EB] text-xs font-bold flex items-center justify-center shrink-0 mt-1">
                            {initials || 'DG'}
                          </span>
                        )}

                        <div
                          className={`max-w-[88%] sm:max-w-[82%] rounded-[22px] p-4 sm:p-5 border transition-all space-y-2 ${
                            isActive
                              ? 'bg-[#FBF6F4] dark:bg-[#261B1A] border-[#9E2A2B] shadow-xs'
                              : isEven
                              ? 'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924]'
                              : 'bg-[#FAF7F2] dark:bg-[#141210] border-[#E7E0D6] dark:border-[#2E2924]'
                          }`}
                        >
                          <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8C857B]">
                            {line.speaker.toUpperCase()}{line.role ? ` · ${line.role.toUpperCase()}` : ''}
                          </div>

                          <p className="text-sm sm:text-[15px] text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed m-0">
                            {hideDialogueText && !showSceneWords[idx] ? (
                              <button type="button" onClick={() => setShowSceneWords((prev) => ({ ...prev, [idx]: true }))} className="crim font-bold underline underline-offset-4">
                                Show the words
                              </button>
                            ) : (
                              renderHighlightedDialogueText(line.english, line.highlightedWords)
                            )}
                          </p>

                          {showDialogueNepali && !(hideDialogueText && !showSceneWords[idx]) && (
                            <p className="font-nepali text-xs sm:text-sm text-[#6E685F] dark:text-[#A8A29E] m-0">
                              {line.nepali}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveDialogueLineIdx(idx);
                                handleSpeak(
                                  line.english,
                                  `${lineId}-norm`,
                                  preferredSpeechRate,
                                  speakerIdx
                                );
                              }}
                              className="min-h-[32px] px-3 py-1 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-1.5 hover:border-[#9E2A2B]"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-[#9E2A2B]" />
                              <span>Listen line</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setActiveDialogueLineIdx(idx);
                                handleSpeak(line.english, `${lineId}-slow`, 0.65, speakerIdx);
                              }}
                              className="min-h-[32px] px-3 py-1 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-xs font-semibold text-[#6E685F] dark:text-[#A8A29E] hover:border-[#9E2A2B]"
                            >
                              0.65×
                            </button>

                            {rolePlaySpeaker !== 'off' && (
                              <button
                                type="button"
                                onClick={() => handleDialogueLineMicPractice(idx, line.english)}
                                className="min-h-[32px] px-3 py-1 rounded-full bg-[#F8E7E3] text-[#9E2A2B] text-xs font-semibold inline-flex items-center gap-1"
                              >
                                <Mic className="w-3 h-3" />
                                <span>Speak</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {!isEven && (
                          <span className="w-8 h-8 rounded-full bg-[#F8E7E3] dark:bg-[#9E2A2B]/30 text-[#9E2A2B] dark:text-[#F87171] text-xs font-bold flex items-center justify-center shrink-0 mt-1">
                            {initials || 'A'}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN: Comprehension + Key Phrases to Keep + Say it like the doctor */}
              <div className="lg:col-span-5 space-y-5">
                {/* 1. Comprehension Card (Paginated 1 of 3) */}
                {activeCompQ && (
                  <section {...compSwipe} className="card p-5 sm:p-6 space-y-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        Comprehension
                      </h3>
                      <span className="font-ipa text-xs font-bold text-[#6E685F]">
                        Question {safeCompIdx + 1} of {totalCompQ}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3">
                      <p className="serif text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                        {activeCompQ.question}
                      </p>

                      <div className="space-y-2">
                        {activeCompQ.options.map((opt) => {
                          const selected = dialogueAnswers[activeCompQ.id];
                          const isThisSelected = selected === opt;
                          const isThisRight = opt === activeCompQ.correctAnswer;

                          let btnClass =
                            'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]';
                          if (selected) {
                            if (isThisRight) {
                              btnClass =
                                'bg-[#E2EFE8] dark:bg-emerald-950/50 border-[#2D6A4F] text-[#1F5C3D] dark:text-emerald-300 font-bold';
                            } else if (isThisSelected) {
                              btnClass =
                                'bg-[#F8E7E3] dark:bg-red-950/50 border-[#9E2A2B] text-[#9E2A2B] dark:text-red-300 line-through';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectDialogueAnswer(activeCompQ, opt)}
                              className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${btnClass}`}
                            >
                              <span>{opt}</span>
                              {selected && isThisRight && <Check className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {dialogueAnswers[activeCompQ.id] && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-1 m-0">
                          {activeCompQ.explanationEnglish}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        disabled={safeCompIdx <= 0}
                        onClick={() => setCurrentDialogueQuizIdx((i) => Math.max(0, i - 1))}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#6E685F] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        disabled={safeCompIdx >= totalCompQ - 1}
                        onClick={() =>
                          setCurrentDialogueQuizIdx((i) => Math.min(totalCompQ - 1, i + 1))
                        }
                        className="min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#E7E0D6] dark:border-[#2E2924] font-semibold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </section>
                )}

                {/* 2. Key Phrases to Keep Card */}
                <section className="card p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      Key phrases to keep
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#F8E7E3] dark:bg-[#9E2A2B]/25 text-[#9E2A2B] dark:text-[#F87171] text-xs font-bold">
                      {savedPhraseCount} saved
                    </span>
                  </div>

                  <div className="space-y-2">
                    {KEY_PHRASES.map((phr) => {
                      const saved = Boolean(savedPhraseIds[phr.id]);
                      return (
                        <div
                          key={phr.id}
                          className="p-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => handleSpeak(phr.en, `phr-${phr.id}`, preferredSpeechRate)}
                            className="text-left min-w-0 flex-1"
                          >
                            <div className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                              {phr.en}
                            </div>
                            {languageMode !== 'english-only' && (
                              <div className="font-nepali text-xs text-[#6E685F] dark:text-[#A8A29E] mt-0.5">
                                {phr.np}
                              </div>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setSavedPhraseIds((prev) => ({
                                ...prev,
                                [phr.id]: !prev[phr.id],
                              }))
                            }
                            aria-label="Save phrase"
                            className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              saved
                                ? 'bg-[#F8E7E3] border-[#9E2A2B]/40 text-[#9E2A2B] dark:bg-[#9E2A2B]/25 dark:text-[#F87171]'
                                : 'bg-white dark:bg-[#1F1C18] border-[#E7E0D6] dark:border-[#2E2924] text-[#6E685F] hover:border-[#9E2A2B]'
                            }`}
                          >
                            {saved ? (
                              <BookmarkCheck className="w-4 h-4" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 3. Say it like the doctor Card */}
                {isFirstOriginal ? (
                <section className="card p-5 sm:p-6 space-y-3.5">
                  <div>
                    <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">
                      Say it like the doctor
                    </h3>
                    <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">
                      Stress the bold words, keep the silent letters silent
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] space-y-3">
                    <p className="serif text-base sm:text-lg text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed m-0">
                      “Take a <strong className="text-[#9E2A2B] dark:text-[#F87171]">calm</strong> breath —{' '}
                      <strong className="text-[#9E2A2B] dark:text-[#F87171]">nothing</strong> looks{' '}
                      <strong className="text-[#9E2A2B] dark:text-[#F87171]">broken</strong>.”
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-ipa text-xs text-[#6E685F] dark:text-[#A8A29E]">
                        /kɑːm/ · silent “l”
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(
                              'Take a calm breath — nothing looks broken.',
                              'doctor-line-practice',
                              0.85
                            )
                          }
                          aria-label="Listen to doctor line"
                          className="w-9 h-9 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDialogueLineMicPractice(
                              0,
                              'Take a calm breath — nothing looks broken.'
                            )
                          }
                          aria-label="Practice speaking doctor line"
                          className="w-9 h-9 rounded-full bg-[#9E2A2B] text-white flex items-center justify-center hover:bg-[#872223]"
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
                ) : practiceLine ? (
                  <section className="card p-5 sm:p-6 space-y-3.5">
                    <div>
                      <h3 className="serif text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] m-0">Say it like {practiceLine.speaker}</h3>
                      <p className="text-xs text-[#6E685F] dark:text-[#A8A29E] m-0 mt-0.5">Listen, then copy the rhythm. The marked words are strong.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E7E0D6] dark:border-[#2E2924] flex items-center gap-3">
                      <p className="flex-1 serif text-base sm:text-lg text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed m-0">
                        “{renderHighlightedDialogueText(practiceLine.english, practiceLine.highlightedWords)}”
                      </p>
                      <button type="button" aria-label="Listen to the line" onClick={() => handleSpeak(practiceLine.english, 'line-practice', 0.85)} className="ico sm i-ink">
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button type="button" aria-label="Say the line" onClick={() => handleDialogueLineMicPractice(lines.indexOf(practiceLine), practiceLine.english)} className="w-10 h-10 shrink-0 rounded-full bg-[#9E2A2B] text-white flex items-center justify-center">
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>
                  </section>
                ) : null}
              </div>
            </div>
          </div>
        );
      })()}

      </div>

      {/* ===================================================================== */}
      {/* DESKTOP STICKY RIGHT RAIL (330px): Notes, Mistake Notes & Cheat Sheet */}
      {/* ===================================================================== */}
      <aside className="hidden xl:flex flex-col gap-4 sticky top-20 self-start" aria-label="Notes and tools">
        {/* 1. My lecture notes */}
        <section className="card !p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="serif text-base font-bold inline-flex gap-2 items-center text-[#1C1917] dark:text-[#F5F2EB] m-0">
              <span className="ico xs i-ochre">
                <FileText className="w-3.5 h-3.5" />
              </span>
              My lecture notes
            </h2>
            <span className="text-[11px] text-[#6E685F] dark:text-[#A8A29E]">
              {scratchpadDraft.trim().length} chars
            </span>
          </div>
          <textarea
            rows={4}
            aria-label="Lecture notes"
            value={scratchpadDraft}
            onChange={(e) => {
              const val = e.target.value;
              setScratchpadDraft(val);
              if (onUpdateLectureNote) {
                onUpdateLectureNote(lecture.id, val);
                setScratchpadSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
              }
            }}
            placeholder='Remember: in "knight", K and GH are silent. Nepali SOV → English SVO.'
            className="w-full text-xs sm:text-sm border border-[#DFD7C8] dark:border-[#3A332D] rounded-2xl p-3 bg-[#FAF8F4] dark:bg-[#141210] text-[#1C1917] dark:text-[#F5F2EB] resize-y focus:outline-none focus:border-[#9E2A2B]"
          />
          <span className="text-[11px] text-[#6E685F] dark:text-[#A8A29E] inline-flex gap-1.5 items-center">
            <Check className="w-3.5 h-3.5 text-[#2D6A4F]" />
            Auto-saved · printed on your study sheet
          </span>
        </section>

        {/* 2. Mistake notes with inline Drill & New mistake note form */}
        <section className="card !p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="serif text-base font-bold inline-flex gap-2 items-center text-[#1C1917] dark:text-[#F5F2EB] m-0">
              <span className="ico xs i-crim">
                <AlertTriangle className="w-3.5 h-3.5" />
              </span>
              Mistake notes
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F8E7E3] text-[#9E2A2B] dark:bg-[#9E2A2B]/25 dark:text-[#F87171] text-xs font-bold">
              {lectureMistakes.length}
            </span>
          </div>

          {lectureMistakes.length === 0 ? (
            <div className="p-3 rounded-2xl bg-[#E2EFE8]/60 dark:bg-emerald-950/30 border border-[#B8D8C7] dark:border-emerald-800 text-xs text-[#1F5C3D] dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>No mistakes logged yet — add your own below!</span>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-0.5">
              {lectureMistakes.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  className="border border-[#EFE9DD] dark:border-[#2E2924] rounded-2xl p-3 flex flex-col gap-2 bg-[#FAF7F2] dark:bg-[#141210]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="serif text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
                      {m.correctAnswer}
                    </strong>
                    <span className="font-ipa text-[10px] px-2 py-0.5 rounded-full bg-white dark:bg-[#1F1C18] border border-[#E7E0D6] dark:border-[#2E2924] text-[#6E685F] shrink-0">
                      {m.consecutiveCorrect}/3 correct
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E685F] dark:text-[#A8A29E] m-0 leading-snug">
                    {m.userNote || m.explanation}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={mistakeDrillInputs[m.id] || ''}
                      onChange={(e) =>
                        setMistakeDrillInputs((prev) => ({ ...prev, [m.id]: e.target.value }))
                      }
                      placeholder="Type it correctly..."
                      className="flex-1 min-w-0 min-h-[34px] px-2.5 py-1 rounded-xl bg-white dark:bg-[#1F1C18] border border-[#DFD7C8] dark:border-[#3A332D] text-xs text-[#1C1917] dark:text-[#F5F2EB]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const typed = (mistakeDrillInputs[m.id] || '').trim().toLowerCase();
                        const target = m.correctAnswer.trim().toLowerCase();
                        if (!typed) return;
                        const matched = typed === target;
                        if (matched) {
                          speechService.playCorrectTone();
                        } else {
                          speechService.playWrongTone();
                        }
                        if (onPracticeMistake) {
                          onPracticeMistake(m.id, matched);
                        }
                        setMistakeDrillInputs((prev) => ({ ...prev, [m.id]: '' }));
                      }}
                      className="min-h-[34px] px-3 py-1 rounded-xl bg-white dark:bg-[#1F1C18] border border-[#DFD7C8] dark:border-[#3A332D] text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B] inline-flex items-center gap-1 shrink-0"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Drill</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* New mistake note inline form */}
          <form
            onSubmit={handleCreateCustomMistakeNote}
            className="pt-2.5 border-t border-[#EFE9DD] dark:border-[#2E2924] space-y-2"
          >
            <div className="text-[11px] font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              New mistake note
            </div>
            <input
              type="text"
              value={customNoteWord}
              onChange={(e) => setCustomNoteWord(e.target.value)}
              placeholder="Word or phrase"
              className="w-full min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#DFD7C8] dark:border-[#3A332D] text-xs text-[#1C1917] dark:text-[#F5F2EB]"
            />
            <input
              type="text"
              value={customNoteText}
              onChange={(e) => setCustomNoteText(e.target.value)}
              placeholder="What went wrong?"
              className="w-full min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#DFD7C8] dark:border-[#3A332D] text-xs text-[#1C1917] dark:text-[#F5F2EB]"
            />
            <button
              type="submit"
              disabled={!customNoteWord.trim() || !customNoteText.trim()}
              className="w-full min-h-[38px] rounded-full bg-[#9E2A2B] hover:bg-[#872223] disabled:opacity-45 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save note</span>
            </button>
          </form>
        </section>

        {/* 3. Study cheat sheet dark card */}
        <section className="rounded-[22px] bg-[#1C1917] text-[#F5F2EB] p-4 flex flex-col gap-3">
          <h2 className="serif text-base font-bold inline-flex gap-2 items-center text-[#F5F2EB] m-0">
            <span className="w-6 h-6 rounded-lg bg-[#3A2F22] text-[#E9C77B] flex items-center justify-center">
              <Printer className="w-3.5 h-3.5" />
            </span>
            Study cheat sheet
          </h2>
          <div className="flex flex-col gap-1.5 text-xs leading-relaxed text-[#C9C1B4]">
            <span>
              <strong className="text-[#F5F2EB]">{allStepOneWords.length} words</strong> ·{' '}
              {allStepOneWords.slice(0, 5).map((v) => (v.word === 'I' ? 'I' : v.word.toLowerCase())).join(', ')}…
            </span>
            <span>
              <strong className="text-[#F5F2EB]">Spelling</strong> · {isFirstOriginal ? 'Drop -e before vowels, keep before consonants' : lecture.moduleC_spelling.ruleTitle}
            </span>
            <span>
              <strong className="text-[#F5F2EB]">Grammar</strong> · {isFirstOriginal ? 'English S-V-O + manner adverb at the end' : lecture.moduleD_grammar.topicTitle}
            </span>
            <span>
              <strong className="text-[#F5F2EB]">Your notes</strong> · {scratchpadDraft.trim() ? 'included' : 'none yet'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowCheatSheet(true)}
            className="w-full min-h-[40px] rounded-full bg-[#F5F2EB] text-[#1C1917] hover:bg-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / save PDF</span>
          </button>
        </section>
      </aside>
      </div>

      {/* ===================================================================== */}
      {/* UNIFIED STICKY BOTTOM ACTION BAR (Matches PDF Footer)                 */}
      {/* ===================================================================== */}
      <div className="sticky bottom-16 md:bottom-0 z-30 -mx-[0.625rem] sm:-mx-[1rem] lg:-mx-[1.5rem] mt-6 bg-white/95 dark:bg-[#1A1714]/95 backdrop-blur-md border-t border-[#EAE4D8] dark:border-[#2E2924] shadow-[0_-10px_24px_-18px_rgba(28,25,23,0.3)]">
        <div className="flex items-center justify-between gap-2.5 px-3.5 md:px-8 py-2.5 md:py-3 max-w-[1180px] mx-auto">
          <button
            type="button"
            aria-label="Previous step"
            disabled={activeModule === 0}
            onClick={() => {
              if (activeModule === 0) return;
              speechService.triggerHaptic('light');
              goToModule((activeModule - 1) as ModuleStep);
            }}
            className={`min-h-[44px] px-4 py-2 rounded-full border border-[#DFD7C8] dark:border-[#3A332D] bg-white dark:bg-[#1F1C18] text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-1.5 transition-colors ${
              activeModule === 0 ? 'opacity-40 cursor-default' : 'hover:border-[#9E2A2B]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex flex-col items-center gap-1 min-w-0">
            <span className="flex gap-1.5 items-center" aria-hidden="true">
              {MODULE_TABS.map((t) => {
                const done = isCompleted || completedSteps.includes(t.step) || t.step < activeModule;
                const cur = t.step === activeModule;
                return (
                  <span
                    key={t.step}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      cur
                        ? 'w-6 bg-[#9E2A2B]'
                        : done
                        ? 'w-2 bg-[#2D6A4F]'
                        : 'w-2 bg-[#DFD7C8] dark:bg-[#3A332D]'
                    }`}
                  />
                );
              })}
            </span>
            <span className="text-[11px] text-[#6E685F] dark:text-[#A8A29E] font-medium truncate">
              Step {activeModule + 1} of 5
            </span>
          </div>

          {activeModule < 4 ? (
            <button
              type="button"
              onClick={() => {
                speechService.triggerHaptic('light');
                toast.success(`Step ${MODULE_TABS[activeModule].number} completed`, {
                  duration: 2000,
                });
                goToModule((activeModule + 1) as ModuleStep, true);
              }}
              className="min-h-[44px] px-5 py-2 rounded-full bg-[#9E2A2B] hover:bg-[#872223] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>Next: {MODULE_TABS[activeModule + 1].shortLabel}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (isCompleted) finishWithCelebration();
                else startLessonCheck();
              }}
              className="min-h-[44px] px-5 py-2 rounded-full bg-[#9E2A2B] hover:bg-[#872223] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>{isCompleted ? 'Finish lesson' : lecture.isReview ? 'Part test' : 'Lesson check'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

