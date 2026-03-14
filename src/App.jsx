import { useState, useEffect, useRef } from "react";

const S={bg:'#080808',bg2:'#0d0d0d',bg3:'#141414',text:'#f0ede8',muted:'#3a3a3a',dim:'#1e1e1e',mid:'#555'};
const CAT={greetings:{label:'Greetings',color:'#c1272d'},work:{label:'Work',color:'#3a7bd5'},feelings:{label:'Feelings',color:'#27a06b'}};

// Speaker A = male (lower pitch), Speaker B = female (higher pitch)
// chain segs: jp = hiragana played via ja-JP TTS, romaji = displayed on screen

const LESSONS=[
{id:'g1',cat:'greetings',title:'Lesson 1 — Morning arrival',desc:'Greetings and first phrases at the office',
script:[
  {t:'narrate',en:'Listen to the following conversation.'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.82},
  {t:'jp',speaker:'B',jp:'はい。',romaji:'hai',en:'yes',rate:0.84},
  {t:'jp',speaker:'A',jp:'おはようございます。よろしくおねがいします。',romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today',rate:0.78},
  {t:'jp',speaker:'B',jp:'こちらこそよろしくおねがいします。',romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too',rate:0.78},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.78},
  {t:'jp',speaker:'B',jp:'そうですか。お上手ですね。',romaji:'sou desu ka. ojouzu desu ne',en:'is that so? you are very skilled',rate:0.78},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.76},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:'Now listen one more time.'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.82},
  {t:'jp',speaker:'B',jp:'はい。',romaji:'hai',en:'yes',rate:0.84},
  {t:'jp',speaker:'A',jp:'おはようございます。よろしくおねがいします。',romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today',rate:0.78},
  {t:'jp',speaker:'B',jp:'こちらこそよろしくおねがいします。',romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too',rate:0.78},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.78},
  {t:'jp',speaker:'B',jp:'そうですか。お上手ですね。',romaji:'sou desu ka. ojouzu desu ne',en:'is that so? you are very skilled',rate:0.78},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.76},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:"Now let's work on those phrases. Say: excuse me."},
  {t:'chain',en:'excuse me',
    segs:[
      {jp:'ん',romaji:'n'},
      {jp:'せん',romaji:'sen'},
      {jp:'ません',romaji:'ma-sen'},
      {jp:'みません',romaji:'mi-ma-sen'},
      {jp:'すみません',romaji:'su-mi-ma-sen'},
    ],jp:'すみません',romaji:'sumimasen'},
  {t:'pause',ms:5500,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'B',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'jp',speaker:'B',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Say: yes.'},
  {t:'pause',ms:4500,romaji:'hai',en:'yes'},
  {t:'jp',speaker:'B',jp:'はい。',romaji:'hai',en:'yes',rate:0.8},
  {t:'jp',speaker:'B',jp:'はい。',romaji:'hai',en:'yes',rate:0.8},
  {t:'narrate',en:"Now: good morning. Ohayou on its own means morning. Gozaimasu makes it formal and polite. Listen to the full phrase."},
  {t:'jp',speaker:'B',jp:'おはようございます。',romaji:'ohayou gozaimasu',en:'good morning',rate:0.7},
  {t:'chain',en:'good morning',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'ざいます',romaji:'za-i-ma-su'},
      {jp:'ございます',romaji:'go-za-i-ma-su'},
      {jp:'うございます',romaji:'u-go-za-i-ma-su'},
      {jp:'ようございます',romaji:'yo-u-go-za-i-ma-su'},
      {jp:'はようございます',romaji:'ha-yo-u-go-za-i-ma-su'},
      {jp:'おはようございます',romaji:'o-ha-yo-u-go-za-i-ma-su'},
    ],jp:'おはようございます',romaji:'ohayou gozaimasu'},
  {t:'pause',ms:5500,romaji:'ohayou gozaimasu',en:'good morning'},
  {t:'jp',speaker:'B',jp:'おはようございます。',romaji:'ohayou gozaimasu',en:'good morning',rate:0.74},
  {t:'jp',speaker:'B',jp:'おはようございます。',romaji:'ohayou gozaimasu',en:'good morning',rate:0.74},
  {t:'narrate',en:'Say: excuse me.'},
  {t:'pause',ms:5000,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'B',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Good morning.'},
  {t:'pause',ms:5000,romaji:'ohayou gozaimasu',en:'good morning'},
  {t:'jp',speaker:'B',jp:'おはようございます。',romaji:'ohayou gozaimasu',en:'good morning',rate:0.74},
  {t:'narrate',en:"Yoroshiku onegai shimasu. You say this every morning to every person at work. It means I look forward to working with you today. Listen carefully."},
  {t:'jp',speaker:'A',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I look forward to working with you today',rate:0.7},
  {t:'chain',en:'I look forward to working with you today',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'います',romaji:'i-ma-su'},
      {jp:'いします',romaji:'i-shi-ma-su'},
      {jp:'がいします',romaji:'ga-i-shi-ma-su'},
      {jp:'ねがいします',romaji:'ne-ga-i-shi-ma-su'},
      {jp:'おねがいします',romaji:'o-ne-ga-i-shi-ma-su'},
      {jp:'くおねがいします',romaji:'ku-o-ne-ga-i-shi-ma-su'},
      {jp:'しくおねがいします',romaji:'shi-ku-o-ne-ga-i-shi-ma-su'},
      {jp:'ろしくおねがいします',romaji:'ro-shi-ku-o-ne-ga-i-shi-ma-su'},
      {jp:'よろしくおねがいします',romaji:'yo-ro-shi-ku-o-ne-ga-i-shi-ma-su'},
    ],jp:'よろしくおねがいします',romaji:'yoroshiku onegai shimasu'},
  {t:'pause',ms:6500,romaji:'yoroshiku onegai shimasu',en:'I look forward to working with you today'},
  {t:'jp',speaker:'A',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I look forward to working with you today',rate:0.74},
  {t:'jp',speaker:'A',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I look forward to working with you today',rate:0.74},
  {t:'narrate',en:'Good morning. I look forward to working with you today.'},
  {t:'pause',ms:8000,romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today'},
  {t:'jp',speaker:'A',jp:'おはようございます。よろしくおねがいします。',romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today',rate:0.74},
  {t:'narrate',en:"Kochira koso means likewise or on my part too. It is how you respond. Listen."},
  {t:'jp',speaker:'B',jp:'こちらこそ。',romaji:'kochira koso',en:'likewise — on my part too',rate:0.7},
  {t:'chain',en:'likewise — on my part too',
    segs:[
      {jp:'そ',romaji:'so'},
      {jp:'こそ',romaji:'ko-so'},
      {jp:'らこそ',romaji:'ra-ko-so'},
      {jp:'ちらこそ',romaji:'chi-ra-ko-so'},
      {jp:'こちらこそ',romaji:'ko-chi-ra-ko-so'},
    ],jp:'こちらこそ',romaji:'kochira koso'},
  {t:'pause',ms:5500,romaji:'kochira koso',en:'likewise — on my part too'},
  {t:'jp',speaker:'B',jp:'こちらこそ。',romaji:'kochira koso',en:'likewise',rate:0.74},
  {t:'narrate',en:"Likewise, I look forward to it too."},
  {t:'pause',ms:8000,romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too'},
  {t:'jp',speaker:'B',jp:'こちらこそよろしくおねがいします。',romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too',rate:0.72},
  {t:'jp',speaker:'B',jp:'こちらこそよろしくおねがいします。',romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too',rate:0.72},
  {t:'narrate',en:"Now: nihongo ga sukoshi wakarimasu. I understand a little Japanese. Sukoshi means a little. Wakarimasu means I understand. Listen."},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.7},
  {t:'chain',en:'I understand a little Japanese',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'ります',romaji:'ri-ma-su'},
      {jp:'かります',romaji:'ka-ri-ma-su'},
      {jp:'わかります',romaji:'wa-ka-ri-ma-su'},
      {jp:'しわかります',romaji:'shi-wa-ka-ri-ma-su'},
      {jp:'こしわかります',romaji:'ko-shi-wa-ka-ri-ma-su'},
      {jp:'すこしわかります',romaji:'su-ko-shi-wa-ka-ri-ma-su'},
    ],jp:'少しわかります',romaji:'sukoshi wakarimasu'},
  {t:'pause',ms:6000,romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese'},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.74},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.74},
  {t:'narrate',en:"Sou desu ka — is that so. You will hear this constantly. It shows you are engaged and listening. Say: is that so."},
  {t:'chain',en:'is that so',
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ですか',romaji:'de-su-ka'},
      {jp:'うですか',romaji:'u-de-su-ka'},
      {jp:'そうですか',romaji:'so-u-de-su-ka'},
    ],jp:'そうですか',romaji:'sou desu ka'},
  {t:'pause',ms:5000,romaji:'sou desu ka',en:'is that so'},
  {t:'jp',speaker:'B',jp:'そうですか。',romaji:'sou desu ka',en:'is that so',rate:0.74},
  {t:'jp',speaker:'B',jp:'そうですか。',romaji:'sou desu ka',en:'is that so',rate:0.74},
  {t:'narrate',en:"Jouzu means skilled. When someone compliments you in Japanese culture you are expected to deny it modestly. So when they say ojouzu desu ne — you are so skilled — you respond: iie jouzu ja arimasen — no I am not skilled. Listen."},
  {t:'jp',speaker:'B',jp:'お上手ですね。',romaji:'ojouzu desu ne',en:'you are so skilled',rate:0.74},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。',romaji:'iie, jouzu ja arimasen',en:'no, I am not skilled',rate:0.72},
  {t:'chain',en:'no, I am not skilled',
    segs:[
      {jp:'ん',romaji:'n'},
      {jp:'せん',romaji:'se-n'},
      {jp:'ません',romaji:'ma-se-n'},
      {jp:'りません',romaji:'ri-ma-se-n'},
      {jp:'ありません',romaji:'a-ri-ma-se-n'},
      {jp:'じゃありません',romaji:'ja-a-ri-ma-se-n'},
      {jp:'ずじゃありません',romaji:'zu-ja-a-ri-ma-se-n'},
      {jp:'うじゃありません',romaji:'u-ja-a-ri-ma-se-n'},
      {jp:'じょうずじゃありません',romaji:'jo-u-zu-ja-a-ri-ma-se-n'},
    ],jp:'上手じゃありません',romaji:'jouzu ja arimasen'},
  {t:'pause',ms:6500,romaji:'iie, jouzu ja arimasen',en:'no, I am not skilled'},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。',romaji:'iie, jouzu ja arimasen',en:'no, I am not skilled',rate:0.74},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。',romaji:'iie, jouzu ja arimasen',en:'no, I am not skilled',rate:0.74},
  {t:'narrate',en:"Now add: arigatou gozaimasu. Thank you. Listen."},
  {t:'chain',en:'thank you',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'います',romaji:'i-ma-su'},
      {jp:'ございます',romaji:'go-za-i-ma-su'},
      {jp:'うございます',romaji:'u-go-za-i-ma-su'},
      {jp:'とうございます',romaji:'to-u-go-za-i-ma-su'},
      {jp:'がとうございます',romaji:'ga-to-u-go-za-i-ma-su'},
      {jp:'ありがとうございます',romaji:'a-ri-ga-to-u-go-za-i-ma-su'},
    ],jp:'ありがとうございます',romaji:'arigatou gozaimasu'},
  {t:'pause',ms:6500,romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you'},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.72},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.72},
  {t:'narrate',en:'Excuse me.'},
  {t:'pause',ms:5000,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Good morning. I look forward to working with you today.'},
  {t:'pause',ms:8000,romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today'},
  {t:'jp',speaker:'A',jp:'おはようございます。よろしくおねがいします。',romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today',rate:0.72},
  {t:'narrate',en:'I understand a little Japanese.'},
  {t:'pause',ms:6000,romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese'},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.74},
  {t:'narrate',en:'Is that so.'},
  {t:'pause',ms:5000,romaji:'sou desu ka',en:'is that so'},
  {t:'jp',speaker:'B',jp:'そうですか。',romaji:'sou desu ka',en:'is that so',rate:0.74},
  {t:'narrate',en:'No, I am not skilled. Thank you.'},
  {t:'pause',ms:7000,romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you'},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.72},
  {t:'narrate',en:"Now let's rebuild the full conversation from memory. You say every line. Excuse me."},
  {t:'pause',ms:5000,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Yes.'},
  {t:'pause',ms:4000,romaji:'hai',en:'yes'},
  {t:'jp',speaker:'B',jp:'はい。',romaji:'hai',en:'yes',rate:0.8},
  {t:'narrate',en:'Good morning. I look forward to working with you today.'},
  {t:'pause',ms:8000,romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today'},
  {t:'jp',speaker:'A',jp:'おはようございます。よろしくおねがいします。',romaji:'ohayou gozaimasu. yoroshiku onegai shimasu',en:'good morning. I look forward to working with you today',rate:0.72},
  {t:'narrate',en:'Likewise, I look forward to it too.'},
  {t:'pause',ms:8000,romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too'},
  {t:'jp',speaker:'B',jp:'こちらこそよろしくおねがいします。',romaji:'kochira koso yoroshiku onegai shimasu',en:'likewise, I look forward to it too',rate:0.72},
  {t:'narrate',en:'I understand a little Japanese.'},
  {t:'pause',ms:6000,romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese'},
  {t:'jp',speaker:'A',jp:'日本語が少しわかります。',romaji:'nihongo ga sukoshi wakarimasu',en:'I understand a little Japanese',rate:0.74},
  {t:'narrate',en:'Is that so? You are so skilled.'},
  {t:'pause',ms:6500,romaji:'sou desu ka. ojouzu desu ne',en:'is that so? you are so skilled'},
  {t:'jp',speaker:'B',jp:'そうですか。お上手ですね。',romaji:'sou desu ka. ojouzu desu ne',en:'is that so? you are so skilled',rate:0.72},
  {t:'narrate',en:'No, I am not skilled. Thank you.'},
  {t:'pause',ms:8000,romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you'},
  {t:'jp',speaker:'A',jp:'いいえ、上手じゃありません。ありがとうございます。',romaji:'iie, jouzu ja arimasen. arigatou gozaimasu',en:'no, I am not skilled. thank you',rate:0.72},
  {t:'narrate',en:'Excellent work. That is the end of lesson one.'},
]},
{id:'w1',cat:'work',title:'Lesson 2 — Asking for help',desc:'Making polite requests at work',
script:[
  {t:'narrate',en:'Listen to the following conversation.'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.82},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.8},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.76},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.82},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.78},
  {t:'jp',speaker:'B',jp:'わかりました。よろしくおねがいします。',romaji:'wakarimashita. yoroshiku onegai shimasu',en:'understood. I look forward to working with you',rate:0.78},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:'Now listen one more time.'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.82},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.8},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.76},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.82},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.78},
  {t:'jp',speaker:'B',jp:'わかりました。よろしくおねがいします。',romaji:'wakarimashita. yoroshiku onegai shimasu',en:'understood. I look forward to working with you',rate:0.78},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:"Now let's work on those phrases. Say: excuse me."},
  {t:'chain',en:'excuse me',
    segs:[
      {jp:'ん',romaji:'n'},
      {jp:'せん',romaji:'se-n'},
      {jp:'ません',romaji:'ma-se-n'},
      {jp:'みません',romaji:'mi-ma-se-n'},
      {jp:'すみません',romaji:'su-mi-ma-se-n'},
    ],jp:'すみません',romaji:'sumimasen'},
  {t:'pause',ms:5500,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Yes, what is it.'},
  {t:'chain',en:'yes, what is it',
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ですか',romaji:'de-su-ka'},
      {jp:'んですか',romaji:'n-de-su-ka'},
      {jp:'なんですか',romaji:'na-n-de-su-ka'},
      {jp:'はい、なんですか',romaji:'ha-i, na-n-de-su-ka'},
    ],jp:'はい、なんですか',romaji:'hai, nan desu ka'},
  {t:'pause',ms:5500,romaji:'hai, nan desu ka',en:'yes, what is it'},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.74},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.74},
  {t:'narrate',en:'Excuse me.'},
  {t:'pause',ms:5000,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Yes, what is it.'},
  {t:'pause',ms:5000,romaji:'hai, nan desu ka',en:'yes, what is it'},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.74},
  {t:'narrate',en:"Tetsudatte itadakemasu ka. Could you please help me. Itadakemasu means could I receive. You are saying: could I receive your help. Very polite. Listen carefully."},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.66},
  {t:'chain',en:'could you please help me',
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ますか',romaji:'ma-su-ka'},
      {jp:'けますか',romaji:'ke-ma-su-ka'},
      {jp:'だけますか',romaji:'da-ke-ma-su-ka'},
      {jp:'ただけますか',romaji:'ta-da-ke-ma-su-ka'},
      {jp:'いただけますか',romaji:'i-ta-da-ke-ma-su-ka'},
      {jp:'ていただけますか',romaji:'te-i-ta-da-ke-ma-su-ka'},
      {jp:'っていただけますか',romaji:'t-te-i-ta-da-ke-ma-su-ka'},
      {jp:'だっていただけますか',romaji:'da-t-te-i-ta-da-ke-ma-su-ka'},
      {jp:'手伝っていただけますか',romaji:'te-tsu-da-t-te-i-ta-da-ke-ma-su-ka'},
    ],jp:'手伝っていただけますか',romaji:'tetsudatte itadakemasu ka'},
  {t:'pause',ms:7000,romaji:'tetsudatte itadakemasu ka',en:'could you please help me'},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.72},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.72},
  {t:'narrate',en:'Of course. Mochiron desu.'},
  {t:'chain',en:'of course',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'です',romaji:'de-su'},
      {jp:'んです',romaji:'n-de-su'},
      {jp:'ろんです',romaji:'ro-n-de-su'},
      {jp:'もちろんです',romaji:'mo-chi-ro-n-de-su'},
    ],jp:'もちろんです',romaji:'mochiron desu'},
  {t:'pause',ms:5000,romaji:'mochiron desu',en:'of course'},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.74},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.74},
  {t:'narrate',en:"Tasukarimasu literally means you have saved me. Use it when someone really helps you — it sounds warm and genuine. Listen."},
  {t:'jp',speaker:'A',jp:'助かります。',romaji:'tasukarimasu',en:'you are a huge help',rate:0.7},
  {t:'chain',en:'you are a huge help',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'ります',romaji:'ri-ma-su'},
      {jp:'かります',romaji:'ka-ri-ma-su'},
      {jp:'すかります',romaji:'su-ka-ri-ma-su'},
      {jp:'たすかります',romaji:'ta-su-ka-ri-ma-su'},
    ],jp:'助かります',romaji:'tasukarimasu'},
  {t:'pause',ms:6000,romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help'},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.72},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.72},
  {t:'narrate',en:"Wakarimashita means I understand or got it. Every time someone gives you an instruction at work you say wakarimashita. Listen."},
  {t:'jp',speaker:'B',jp:'わかりました。',romaji:'wakarimashita',en:'understood — got it',rate:0.7},
  {t:'chain',en:'understood — got it',
    segs:[
      {jp:'た',romaji:'ta'},
      {jp:'した',romaji:'shi-ta'},
      {jp:'ました',romaji:'ma-shi-ta'},
      {jp:'りました',romaji:'ri-ma-shi-ta'},
      {jp:'かりました',romaji:'ka-ri-ma-shi-ta'},
      {jp:'わかりました',romaji:'wa-ka-ri-ma-shi-ta'},
    ],jp:'わかりました',romaji:'wakarimashita'},
  {t:'pause',ms:5500,romaji:'wakarimashita',en:'understood — got it'},
  {t:'jp',speaker:'B',jp:'わかりました。',romaji:'wakarimashita',en:'understood — got it',rate:0.74},
  {t:'jp',speaker:'B',jp:'わかりました。',romaji:'wakarimashita',en:'understood — got it',rate:0.74},
  {t:'narrate',en:'Could you please help me?'},
  {t:'pause',ms:7000,romaji:'tetsudatte itadakemasu ka',en:'could you please help me'},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.72},
  {t:'narrate',en:'Of course.'},
  {t:'pause',ms:5000,romaji:'mochiron desu',en:'of course'},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.74},
  {t:'narrate',en:'Understood.'},
  {t:'pause',ms:5000,romaji:'wakarimashita',en:'understood'},
  {t:'jp',speaker:'B',jp:'わかりました。',romaji:'wakarimashita',en:'understood',rate:0.74},
  {t:'narrate',en:'Thank you. You are a huge help.'},
  {t:'pause',ms:6000,romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help'},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.72},
  {t:'narrate',en:"Now let's rebuild the full conversation. Excuse me."},
  {t:'pause',ms:5000,romaji:'sumimasen',en:'excuse me'},
  {t:'jp',speaker:'A',jp:'すみません。',romaji:'sumimasen',en:'excuse me',rate:0.74},
  {t:'narrate',en:'Yes, what is it.'},
  {t:'pause',ms:5500,romaji:'hai, nan desu ka',en:'yes, what is it'},
  {t:'jp',speaker:'B',jp:'はい、なんですか？',romaji:'hai, nan desu ka',en:'yes, what is it',rate:0.74},
  {t:'narrate',en:'Could you please help me?'},
  {t:'pause',ms:7000,romaji:'tetsudatte itadakemasu ka',en:'could you please help me'},
  {t:'jp',speaker:'A',jp:'手伝っていただけますか？',romaji:'tetsudatte itadakemasu ka',en:'could you please help me',rate:0.72},
  {t:'narrate',en:'Of course.'},
  {t:'pause',ms:5000,romaji:'mochiron desu',en:'of course'},
  {t:'jp',speaker:'B',jp:'もちろんです。',romaji:'mochiron desu',en:'of course',rate:0.74},
  {t:'narrate',en:'Thank you. You are a huge help.'},
  {t:'pause',ms:6000,romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help'},
  {t:'jp',speaker:'A',jp:'ありがとうございます。助かります。',romaji:'arigatou gozaimasu. tasukarimasu',en:'thank you. you are a huge help',rate:0.72},
  {t:'narrate',en:'Understood. I look forward to working with you.'},
  {t:'pause',ms:7500,romaji:'wakarimashita. yoroshiku onegai shimasu',en:'understood. I look forward to working with you'},
  {t:'jp',speaker:'B',jp:'わかりました。よろしくおねがいします。',romaji:'wakarimashita. yoroshiku onegai shimasu',en:'understood. I look forward to working with you',rate:0.72},
  {t:'narrate',en:'Excellent work. That is the end of lesson two.'},
]},

{id:'w2',cat:'work',title:'Lesson 3 — Meetings',desc:'Starting meetings and checking progress',
script:[
  {t:'narrate',en:'Listen to the following conversation.'},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.78},
  {t:'jp',speaker:'B',jp:'はい。今日の予定は何ですか？',romaji:'hai. kyou no yotei wa nan desu ka',en:"yes. what is today's schedule",rate:0.78},
  {t:'jp',speaker:'A',jp:'まず、進捗を確認しましょう。',romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress",rate:0.76},
  {t:'jp',speaker:'B',jp:'わかりました。順調です。',romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly',rate:0.78},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.78},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.8},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:'Now listen one more time.'},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.78},
  {t:'jp',speaker:'B',jp:'はい。今日の予定は何ですか？',romaji:'hai. kyou no yotei wa nan desu ka',en:"yes. what is today's schedule",rate:0.78},
  {t:'jp',speaker:'A',jp:'まず、進捗を確認しましょう。',romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress",rate:0.76},
  {t:'jp',speaker:'B',jp:'わかりました。順調です。',romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly',rate:0.78},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.78},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.8},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:"Now let's work on those phrases. Kaigi means meeting. Hajimemashou means let's begin. Together: let's start the meeting. Listen."},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.7},
  {t:'chain',en:"let's start the meeting",
    segs:[
      {jp:'う',romaji:'u'},
      {jp:'しょう',romaji:'shou'},
      {jp:'ましょう',romaji:'ma-shou'},
      {jp:'めましょう',romaji:'me-ma-shou'},
      {jp:'じめましょう',romaji:'ji-me-ma-shou'},
      {jp:'はじめましょう',romaji:'ha-ji-me-ma-shou'},
    ],jp:'始めましょう',romaji:'hajimemashou'},
  {t:'pause',ms:6500,romaji:'kaigi wo hajimemashou',en:"let's start the meeting"},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.74},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.74},
  {t:'narrate',en:"Kyou means today. Yotei means schedule or plan. What is today's schedule. Listen."},
  {t:'jp',speaker:'B',jp:'今日の予定は何ですか？',romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule",rate:0.7},
  {t:'chain',en:"what is today's schedule",
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ですか',romaji:'de-su-ka'},
      {jp:'んですか',romaji:'n-de-su-ka'},
      {jp:'なんですか',romaji:'na-n-de-su-ka'},
      {jp:'はなんですか',romaji:'wa-na-n-de-su-ka'},
      {jp:'よていはなんですか',romaji:'yo-te-i-wa-na-n-de-su-ka'},
    ],jp:'予定は何ですか',romaji:'yotei wa nan desu ka'},
  {t:'pause',ms:7000,romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule"},
  {t:'jp',speaker:'B',jp:'今日の予定は何ですか？',romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule",rate:0.74},
  {t:'jp',speaker:'B',jp:'今日の予定は何ですか？',romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule",rate:0.74},
  {t:'narrate',en:"Let's start the meeting."},
  {t:'pause',ms:6500,romaji:'kaigi wo hajimemashou',en:"let's start the meeting"},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.74},
  {t:'narrate',en:"What is today's schedule."},
  {t:'pause',ms:7000,romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule"},
  {t:'jp',speaker:'B',jp:'今日の予定は何ですか？',romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule",rate:0.74},
  {t:'narrate',en:"Mazu means first. Shinchoku means progress. Kakunin means to confirm or check. Let's check the progress. Listen."},
  {t:'jp',speaker:'A',jp:'進捗を確認しましょう。',romaji:'shinchoku wo kakunin shimashou',en:"let's check the progress",rate:0.7},
  {t:'chain',en:"let's check the progress",
    segs:[
      {jp:'う',romaji:'u'},
      {jp:'しょう',romaji:'shou'},
      {jp:'ましょう',romaji:'ma-shou'},
      {jp:'しましょう',romaji:'shi-ma-shou'},
      {jp:'にんしましょう',romaji:'ni-n-shi-ma-shou'},
      {jp:'くにんしましょう',romaji:'ku-ni-n-shi-ma-shou'},
      {jp:'かくにんしましょう',romaji:'ka-ku-ni-n-shi-ma-shou'},
    ],jp:'確認しましょう',romaji:'kakunin shimashou'},
  {t:'pause',ms:7500,romaji:'shinchoku wo kakunin shimashou',en:"let's check the progress"},
  {t:'jp',speaker:'A',jp:'進捗を確認しましょう。',romaji:'shinchoku wo kakunin shimashou',en:"let's check the progress",rate:0.74},
  {t:'jp',speaker:'A',jp:'進捗を確認しましょう。',romaji:'shinchoku wo kakunin shimashou',en:"let's check the progress",rate:0.74},
  {t:'narrate',en:"First, let's check the progress."},
  {t:'pause',ms:7500,romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress"},
  {t:'jp',speaker:'A',jp:'まず、進捗を確認しましょう。',romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress",rate:0.74},
  {t:'narrate',en:"Junchou means smooth or on track. This is how you report good progress. It is going smoothly. Listen."},
  {t:'jp',speaker:'B',jp:'順調です。',romaji:'junchou desu',en:'it is going smoothly',rate:0.7},
  {t:'chain',en:'it is going smoothly',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'です',romaji:'de-su'},
      {jp:'うです',romaji:'u-de-su'},
      {jp:'ちょうです',romaji:'cho-u-de-su'},
      {jp:'じゅんちょうです',romaji:'ju-n-cho-u-de-su'},
    ],jp:'順調です',romaji:'junchou desu'},
  {t:'pause',ms:5500,romaji:'junchou desu',en:'it is going smoothly'},
  {t:'jp',speaker:'B',jp:'順調です。',romaji:'junchou desu',en:'it is going smoothly',rate:0.74},
  {t:'jp',speaker:'B',jp:'順調です。',romaji:'junchou desu',en:'it is going smoothly',rate:0.74},
  {t:'narrate',en:"Nanika means something or anything. Mondai means problem. Are there any problems. Listen."},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.7},
  {t:'chain',en:'are there any problems',
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ますか',romaji:'ma-su-ka'},
      {jp:'りますか',romaji:'ri-ma-su-ka'},
      {jp:'ありますか',romaji:'a-ri-ma-su-ka'},
      {jp:'はありますか',romaji:'wa-a-ri-ma-su-ka'},
      {jp:'もんだいはありますか',romaji:'mo-n-da-i-wa-a-ri-ma-su-ka'},
    ],jp:'問題はありますか',romaji:'mondai wa arimasu ka'},
  {t:'pause',ms:7000,romaji:'nanika mondai wa arimasu ka',en:'are there any problems'},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.74},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.74},
  {t:'narrate',en:"Daijoubu means okay or fine. You will use this word constantly. No, it is fine. Listen."},
  {t:'jp',speaker:'B',jp:'大丈夫です。',romaji:'daijoubu desu',en:'it is fine',rate:0.7},
  {t:'chain',en:'it is fine',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'です',romaji:'de-su'},
      {jp:'ぶです',romaji:'bu-de-su'},
      {jp:'うぶです',romaji:'u-bu-de-su'},
      {jp:'じょうぶです',romaji:'jo-u-bu-de-su'},
      {jp:'だいじょうぶです',romaji:'da-i-jo-u-bu-de-su'},
    ],jp:'大丈夫です',romaji:'daijoubu desu'},
  {t:'pause',ms:5500,romaji:'iie, daijoubu desu',en:'no, it is fine'},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.74},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.74},
  {t:'narrate',en:"Understood. It is going smoothly."},
  {t:'pause',ms:6500,romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly'},
  {t:'jp',speaker:'B',jp:'わかりました。順調です。',romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly',rate:0.74},
  {t:'narrate',en:"Are there any problems."},
  {t:'pause',ms:7000,romaji:'nanika mondai wa arimasu ka',en:'are there any problems'},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.74},
  {t:'narrate',en:"No, it is fine."},
  {t:'pause',ms:5500,romaji:'iie, daijoubu desu',en:'no, it is fine'},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.74},
  {t:'narrate',en:"Now let's rebuild the full conversation. Let's start the meeting."},
  {t:'pause',ms:6500,romaji:'kaigi wo hajimemashou',en:"let's start the meeting"},
  {t:'jp',speaker:'A',jp:'会議を始めましょう。',romaji:'kaigi wo hajimemashou',en:"let's start the meeting",rate:0.74},
  {t:'narrate',en:"What is today's schedule."},
  {t:'pause',ms:7000,romaji:'kyou no yotei wa nan desu ka',en:"what is today's schedule"},
  {t:'jp',speaker:'B',jp:'はい。今日の予定は何ですか？',romaji:'hai. kyou no yotei wa nan desu ka',en:"yes. what is today's schedule",rate:0.74},
  {t:'narrate',en:"First, let's check the progress."},
  {t:'pause',ms:7500,romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress"},
  {t:'jp',speaker:'A',jp:'まず、進捗を確認しましょう。',romaji:'mazu, shinchoku wo kakunin shimashou',en:"first, let's check the progress",rate:0.74},
  {t:'narrate',en:'Understood. It is going smoothly.'},
  {t:'pause',ms:6500,romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly'},
  {t:'jp',speaker:'B',jp:'わかりました。順調です。',romaji:'wakarimashita. junchou desu',en:'understood. it is going smoothly',rate:0.74},
  {t:'narrate',en:'Are there any problems.'},
  {t:'pause',ms:7000,romaji:'nanika mondai wa arimasu ka',en:'are there any problems'},
  {t:'jp',speaker:'A',jp:'何か問題はありますか？',romaji:'nanika mondai wa arimasu ka',en:'are there any problems',rate:0.74},
  {t:'narrate',en:'No, it is fine.'},
  {t:'pause',ms:5500,romaji:'iie, daijoubu desu',en:'no, it is fine'},
  {t:'jp',speaker:'B',jp:'いいえ、大丈夫です。',romaji:'iie, daijoubu desu',en:'no, it is fine',rate:0.74},
  {t:'narrate',en:'Excellent work. That is the end of lesson three.'},
]},

{id:'w3',cat:'work',title:'Lesson 4 — Status updates',desc:'Reporting progress and deadlines to your team',
script:[
  {t:'narrate',en:'Listen to the following conversation.'},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.76},
  {t:'jp',speaker:'A',jp:'はい。もうすぐ終わります。',romaji:'hai. mousugu owarimasu',en:'yes. it will be done soon',rate:0.78},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.78},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.76},
  {t:'jp',speaker:'B',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I am counting on you',rate:0.78},
  {t:'jp',speaker:'A',jp:'はい、がんばります。',romaji:'hai, ganbarimasu',en:'yes, I will do my best',rate:0.8},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:'Now listen one more time.'},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.76},
  {t:'jp',speaker:'A',jp:'はい。もうすぐ終わります。',romaji:'hai. mousugu owarimasu',en:'yes. it will be done soon',rate:0.78},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.78},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.76},
  {t:'jp',speaker:'B',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I am counting on you',rate:0.78},
  {t:'jp',speaker:'A',jp:'はい、がんばります。',romaji:'hai, ganbarimasu',en:'yes, I will do my best',rate:0.8},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:"Ima means now. Joukyou means situation or status. Oshiete kudasai means please tell me. This is how your boss asks for a status update. Please tell me the current situation. Listen."},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.7},
  {t:'chain',en:'please tell me the current situation',
    segs:[
      {jp:'い',romaji:'i'},
      {jp:'さい',romaji:'sa-i'},
      {jp:'ださ い',romaji:'da-sa-i'},
      {jp:'ください',romaji:'ku-da-sa-i'},
      {jp:'てください',romaji:'te-ku-da-sa-i'},
      {jp:'えてください',romaji:'e-te-ku-da-sa-i'},
      {jp:'しえてください',romaji:'shi-e-te-ku-da-sa-i'},
      {jp:'おしえてください',romaji:'o-shi-e-te-ku-da-sa-i'},
    ],jp:'教えてください',romaji:'oshiete kudasai'},
  {t:'pause',ms:8000,romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation'},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.74},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.74},
  {t:'narrate',en:"Mousugu means soon or almost. Owarimasu means it will finish. It will be done soon. This is your go-to answer when something is almost ready. Listen."},
  {t:'jp',speaker:'A',jp:'もうすぐ終わります。',romaji:'mousugu owarimasu',en:'it will be done soon',rate:0.7},
  {t:'chain',en:'it will be done soon',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'ります',romaji:'ri-ma-su'},
      {jp:'わります',romaji:'wa-ri-ma-su'},
      {jp:'おわります',romaji:'o-wa-ri-ma-su'},
    ],jp:'終わります',romaji:'owarimasu'},
  {t:'pause',ms:6000,romaji:'mousugu owarimasu',en:'it will be done soon'},
  {t:'jp',speaker:'A',jp:'もうすぐ終わります。',romaji:'mousugu owarimasu',en:'it will be done soon',rate:0.74},
  {t:'jp',speaker:'A',jp:'もうすぐ終わります。',romaji:'mousugu owarimasu',en:'it will be done soon',rate:0.74},
  {t:'narrate',en:'Please tell me the current situation.'},
  {t:'pause',ms:8000,romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation'},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.74},
  {t:'narrate',en:'It will be done soon.'},
  {t:'pause',ms:6000,romaji:'mousugu owarimasu',en:'it will be done soon'},
  {t:'jp',speaker:'A',jp:'もうすぐ終わります。',romaji:'mousugu owarimasu',en:'it will be done soon',rate:0.74},
  {t:'narrate',en:"Itsu means when. Made ni means by. Dekimasu means can do. When can you have it done by. Listen."},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.7},
  {t:'chain',en:'when can you have it done by',
    segs:[
      {jp:'か',romaji:'ka'},
      {jp:'すか',romaji:'su-ka'},
      {jp:'ますか',romaji:'ma-su-ka'},
      {jp:'きますか',romaji:'ki-ma-su-ka'},
      {jp:'できますか',romaji:'de-ki-ma-su-ka'},
      {jp:'にできますか',romaji:'ni-de-ki-ma-su-ka'},
      {jp:'までにできますか',romaji:'ma-de-ni-de-ki-ma-su-ka'},
      {jp:'いつまでにできますか',romaji:'i-tsu-ma-de-ni-de-ki-ma-su-ka'},
    ],jp:'いつまでにできますか',romaji:'itsu made ni dekimasu ka'},
  {t:'pause',ms:7500,romaji:'itsu made ni dekimasu ka',en:'when can you have it done by'},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.74},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.74},
  {t:'narrate',en:"Kyoujuu means by the end of today. Dekiru to omoimasu means I think I can do it. Omoimasu means I think. I think I can finish it by the end of today. Listen."},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.7},
  {t:'chain',en:'I think I can finish it by the end of today',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'います',romaji:'i-ma-su'},
      {jp:'もいます',romaji:'mo-i-ma-su'},
      {jp:'おもいます',romaji:'o-mo-i-ma-su'},
      {jp:'とおもいます',romaji:'to-o-mo-i-ma-su'},
      {jp:'できるとおもいます',romaji:'de-ki-ru-to-o-mo-i-ma-su'},
    ],jp:'できると思います',romaji:'dekiru to omoimasu'},
  {t:'pause',ms:8500,romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today'},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.74},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.74},
  {t:'narrate',en:"Ganbarimasu means I will do my best or I will try hard. You say this in response to any request or challenge at work. It shows commitment. Listen."},
  {t:'jp',speaker:'A',jp:'がんばります。',romaji:'ganbarimasu',en:'I will do my best',rate:0.7},
  {t:'chain',en:'I will do my best',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'ります',romaji:'ri-ma-su'},
      {jp:'ばります',romaji:'ba-ri-ma-su'},
      {jp:'んばります',romaji:'n-ba-ri-ma-su'},
      {jp:'がんばります',romaji:'ga-n-ba-ri-ma-su'},
    ],jp:'がんばります',romaji:'ganbarimasu'},
  {t:'pause',ms:5500,romaji:'hai, ganbarimasu',en:'yes, I will do my best'},
  {t:'jp',speaker:'A',jp:'はい、がんばります。',romaji:'hai, ganbarimasu',en:'yes, I will do my best',rate:0.74},
  {t:'jp',speaker:'A',jp:'はい、がんばります。',romaji:'hai, ganbarimasu',en:'yes, I will do my best',rate:0.74},
  {t:'narrate',en:'When can you have it done by.'},
  {t:'pause',ms:7500,romaji:'itsu made ni dekimasu ka',en:'when can you have it done by'},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.74},
  {t:'narrate',en:'I think I can finish it by the end of today.'},
  {t:'pause',ms:8500,romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today'},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.74},
  {t:'narrate',en:'I will do my best.'},
  {t:'pause',ms:5500,romaji:'ganbarimasu',en:'I will do my best'},
  {t:'jp',speaker:'A',jp:'がんばります。',romaji:'ganbarimasu',en:'I will do my best',rate:0.74},
  {t:'narrate',en:"Now let's rebuild the full conversation. Please tell me the current situation."},
  {t:'pause',ms:8000,romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation'},
  {t:'jp',speaker:'B',jp:'今の状況を教えてください。',romaji:'ima no joukyou wo oshiete kudasai',en:'please tell me the current situation',rate:0.74},
  {t:'narrate',en:'Yes. It will be done soon.'},
  {t:'pause',ms:6000,romaji:'hai. mousugu owarimasu',en:'yes. it will be done soon'},
  {t:'jp',speaker:'A',jp:'はい。もうすぐ終わります。',romaji:'hai. mousugu owarimasu',en:'yes. it will be done soon',rate:0.74},
  {t:'narrate',en:'When can you have it done by.'},
  {t:'pause',ms:7500,romaji:'itsu made ni dekimasu ka',en:'when can you have it done by'},
  {t:'jp',speaker:'B',jp:'いつまでにできますか？',romaji:'itsu made ni dekimasu ka',en:'when can you have it done by',rate:0.74},
  {t:'narrate',en:'I think I can finish it by the end of today.'},
  {t:'pause',ms:8500,romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today'},
  {t:'jp',speaker:'A',jp:'今日中にできると思います。',romaji:'kyoujuu ni dekiru to omoimasu',en:'I think I can finish it by the end of today',rate:0.74},
  {t:'narrate',en:'I am counting on you.'},
  {t:'pause',ms:6500,romaji:'yoroshiku onegai shimasu',en:'I am counting on you'},
  {t:'jp',speaker:'B',jp:'よろしくおねがいします。',romaji:'yoroshiku onegai shimasu',en:'I am counting on you',rate:0.74},
  {t:'narrate',en:'Yes, I will do my best.'},
  {t:'pause',ms:5500,romaji:'hai, ganbarimasu',en:'yes, I will do my best'},
  {t:'jp',speaker:'A',jp:'はい、がんばります。',romaji:'hai, ganbarimasu',en:'yes, I will do my best',rate:0.74},
  {t:'narrate',en:'Excellent work. That is the end of lesson four.'},
]},

{id:'g2',cat:'greetings',title:'Lesson 5 — End of day',desc:'Leaving the office and saying goodbye',
script:[
  {t:'narrate',en:'Listen to the following conversation.'},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.78},
  {t:'jp',speaker:'B',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.78},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.76},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.78},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.8},
  {t:'jp',speaker:'A',jp:'ありがとうございます。また明日。',romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow',rate:0.78},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:'Now listen one more time.'},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.78},
  {t:'jp',speaker:'B',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.78},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.76},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.78},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.8},
  {t:'jp',speaker:'A',jp:'ありがとうございます。また明日。',romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow',rate:0.78},
  {t:'pause',ms:900,romaji:'',en:''},
  {t:'narrate',en:"Otsukaresama desu is the most important phrase in any Japanese workplace. You say it to everyone all day long. It literally means you must be tired — but it really means thank you for your hard work. Listen."},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.7},
  {t:'chain',en:'thank you for your hard work',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'です',romaji:'de-su'},
      {jp:'まです',romaji:'ma-de-su'},
      {jp:'さまです',romaji:'sa-ma-de-su'},
      {jp:'れさまです',romaji:'re-sa-ma-de-su'},
      {jp:'かれさまです',romaji:'ka-re-sa-ma-de-su'},
      {jp:'つかれさまです',romaji:'tsu-ka-re-sa-ma-de-su'},
      {jp:'おつかれさまです',romaji:'o-tsu-ka-re-sa-ma-de-su'},
    ],jp:'お疲れ様です',romaji:'otsukaresama desu'},
  {t:'pause',ms:6500,romaji:'otsukaresama desu',en:'thank you for your hard work'},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.74},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.74},
  {t:'narrate',en:"Osaki ni shitsurei shimasu. This is what you say when you leave before others. Osaki ni means before you. Shitsurei shimasu means excuse me for being rude. In Japanese culture leaving before your coworkers feels rude — so this phrase softens it. You will say this every single day. Listen."},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.7},
  {t:'chain',en:'excuse me for leaving before you',
    segs:[
      {jp:'す',romaji:'su'},
      {jp:'ます',romaji:'ma-su'},
      {jp:'います',romaji:'i-ma-su'},
      {jp:'します',romaji:'shi-ma-su'},
      {jp:'いします',romaji:'i-shi-ma-su'},
      {jp:'れいします',romaji:'re-i-shi-ma-su'},
      {jp:'つれいします',romaji:'tsu-re-i-shi-ma-su'},
      {jp:'しつれいします',romaji:'shi-tsu-re-i-shi-ma-su'},
      {jp:'にしつれいします',romaji:'ni-shi-tsu-re-i-shi-ma-su'},
      {jp:'おさきにしつれいします',romaji:'o-sa-ki-ni-shi-tsu-re-i-shi-ma-su'},
    ],jp:'お先に失礼します',romaji:'osaki ni shitsurei shimasu'},
  {t:'pause',ms:7500,romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you'},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.74},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.74},
  {t:'narrate',en:'Thank you for your hard work.'},
  {t:'pause',ms:6500,romaji:'otsukaresama desu',en:'thank you for your hard work'},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.74},
  {t:'narrate',en:'Excuse me for leaving before you.'},
  {t:'pause',ms:7500,romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you'},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.74},
  {t:'narrate',en:"Notice the response uses deshita instead of desu. Deshita is past tense — because the work day is over. Otsukaresama deshita means thank you for your hard work today. You hear this when someone is leaving. Listen."},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.7},
  {t:'chain',en:'thank you for your hard work today',
    segs:[
      {jp:'た',romaji:'ta'},
      {jp:'した',romaji:'shi-ta'},
      {jp:'でした',romaji:'de-shi-ta'},
      {jp:'まてした',romaji:'ma-de-shi-ta'},
      {jp:'さまでした',romaji:'sa-ma-de-shi-ta'},
      {jp:'れさまでした',romaji:'re-sa-ma-de-shi-ta'},
      {jp:'かれさまでした',romaji:'ka-re-sa-ma-de-shi-ta'},
      {jp:'つかれさまでした',romaji:'tsu-ka-re-sa-ma-de-shi-ta'},
      {jp:'おつかれさまでした',romaji:'o-tsu-ka-re-sa-ma-de-shi-ta'},
    ],jp:'お疲れ様でした',romaji:'otsukaresama deshita'},
  {t:'pause',ms:7000,romaji:'otsukaresama deshita',en:'thank you for your hard work today'},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.74},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.74},
  {t:'narrate',en:"Ki wo tsukete means take care or be careful. Short and warm. Listen."},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.7},
  {t:'chain',en:'take care',
    segs:[
      {jp:'て',romaji:'te'},
      {jp:'けて',romaji:'ke-te'},
      {jp:'つけて',romaji:'tsu-ke-te'},
      {jp:'をつけて',romaji:'wo-tsu-ke-te'},
      {jp:'きをつけて',romaji:'ki-wo-tsu-ke-te'},
    ],jp:'気をつけて',romaji:'ki wo tsukete'},
  {t:'pause',ms:5000,romaji:'ki wo tsukete',en:'take care'},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.74},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.74},
  {t:'narrate',en:"Mata ashita means see you tomorrow. Mata means again. Ashita means tomorrow. Listen."},
  {t:'jp',speaker:'A',jp:'また明日。',romaji:'mata ashita',en:'see you tomorrow',rate:0.7},
  {t:'chain',en:'see you tomorrow',
    segs:[
      {jp:'た',romaji:'ta'},
      {jp:'した',romaji:'shi-ta'},
      {jp:'あした',romaji:'a-shi-ta'},
      {jp:'またあした',romaji:'ma-ta-a-shi-ta'},
    ],jp:'また明日',romaji:'mata ashita'},
  {t:'pause',ms:5000,romaji:'mata ashita',en:'see you tomorrow'},
  {t:'jp',speaker:'A',jp:'また明日。',romaji:'mata ashita',en:'see you tomorrow',rate:0.74},
  {t:'jp',speaker:'A',jp:'また明日。',romaji:'mata ashita',en:'see you tomorrow',rate:0.74},
  {t:'narrate',en:'Thank you. See you tomorrow.'},
  {t:'pause',ms:6500,romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow'},
  {t:'jp',speaker:'A',jp:'ありがとうございます。また明日。',romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow',rate:0.74},
  {t:'narrate',en:"Now let's rebuild the full conversation. Thank you for your hard work."},
  {t:'pause',ms:6500,romaji:'otsukaresama desu',en:'thank you for your hard work'},
  {t:'jp',speaker:'A',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.74},
  {t:'narrate',en:'Thank you for your hard work.'},
  {t:'pause',ms:6500,romaji:'otsukaresama desu',en:'thank you for your hard work'},
  {t:'jp',speaker:'B',jp:'お疲れ様です。',romaji:'otsukaresama desu',en:'thank you for your hard work',rate:0.74},
  {t:'narrate',en:'Excuse me for leaving before you.'},
  {t:'pause',ms:7500,romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you'},
  {t:'jp',speaker:'A',jp:'お先に失礼します。',romaji:'osaki ni shitsurei shimasu',en:'excuse me for leaving before you',rate:0.74},
  {t:'narrate',en:'Thank you for your hard work today.'},
  {t:'pause',ms:7000,romaji:'otsukaresama deshita',en:'thank you for your hard work today'},
  {t:'jp',speaker:'B',jp:'お疲れ様でした。',romaji:'otsukaresama deshita',en:'thank you for your hard work today',rate:0.74},
  {t:'narrate',en:'Take care.'},
  {t:'pause',ms:5000,romaji:'ki wo tsukete',en:'take care'},
  {t:'jp',speaker:'B',jp:'気をつけて。',romaji:'ki wo tsukete',en:'take care',rate:0.74},
  {t:'narrate',en:'Thank you. See you tomorrow.'},
  {t:'pause',ms:6500,romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow'},
  {t:'jp',speaker:'A',jp:'ありがとうございます。また明日。',romaji:'arigatou gozaimasu. mata ashita',en:'thank you. see you tomorrow',rate:0.74},
  {t:'narrate',en:'Excellent work. That is the end of lesson five.'},
]},
];

// ─── GOOGLE TTS ENGINE ────────────────────────────────────────────────────────
// Cache keyed by voice+rate+pitch+text so identical phrases are never fetched twice per session.
const ttsCache = new Map();

// ─── WEB AUDIO ENGINE ─────────────────────────────────────────────────────────
// Single AudioContext reused across all clips. Created on first user gesture.
let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function b64ToArrayBuffer(b64) {
  const bin = atob(b64);
  const buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return buf.buffer;
}

async function fetchTTS(text, voice, speakingRate, pitch) {
  const key = `${voice}|${speakingRate}|${pitch}|${text}`;
  if (ttsCache.has(key)) return ttsCache.get(key);

  // API key lives server-side in api/tts.js — never shipped to the browser
  const resp = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice, speakingRate, pitch }),
  });

  if (!resp.ok) throw new Error(`TTS ${resp.status}`);
  const { audioContent } = await resp.json();
  ttsCache.set(key, audioContent);
  return audioContent;
}

// ─── ENGINE ───────────────────────────────────────────
// Converts script entries into a flat playback queue.
// Each TTS item now carries { voice, speakingRate, pitch } instead of { lang, rate, pitch }.
function expand(script) {
  const q = [];
  for (const s of script) {
    if (s.t === 'narrate') {
      q.push({ tts: s.en, voice: 'en-US-Neural2-D', speakingRate: 0.86, pitch: 0, romaji: '', en: s.en, mode: 'narrate' });
      q.push({ wait: 400, romaji: '', en: s.en, mode: 'narrate' });
    } else if (s.t === 'jp') {
      // Speaker A = male ja-JP-Neural2-C pitch -2 | Speaker B = female ja-JP-Neural2-B pitch +1
      const voice = s.speaker === 'A' ? 'ja-JP-Neural2-C' : 'ja-JP-Neural2-B';
      const pitch = s.speaker === 'A' ? -2 : 1;
      q.push({ tts: s.jp, voice, speakingRate: s.rate || 0.76, pitch, romaji: s.romaji, en: s.en, mode: 'jp', speaker: s.speaker });
      q.push({ wait: 800, romaji: s.romaji, en: s.en, mode: 'jp' });
    } else if (s.t === 'pause') {
      q.push({ wait: s.ms, romaji: s.romaji, en: s.en, mode: 'speak' });
    } else if (s.t === 'chain') {
      // Chain segments: female voice, slow rate, neutral pitch for pronunciation drilling
      for (const seg of s.segs) {
        q.push({ tts: seg.jp, voice: 'ja-JP-Neural2-B', speakingRate: 0.6, pitch: 0, romaji: seg.romaji, en: s.en, mode: 'chain' });
        q.push({ wait: 750, romaji: seg.romaji, en: s.en, mode: 'chain' });
      }
      // Full word once at normal chain rate
      q.push({ tts: s.jp, voice: 'ja-JP-Neural2-B', speakingRate: 0.68, pitch: 0, romaji: s.romaji, en: s.en, mode: 'chain' });
      q.push({ wait: 700, romaji: s.romaji, en: s.en, mode: 'chain' });
    }
  }
  return q;
}

// ─── APP ──────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('home');
  const [lesson, setLesson] = useState(null);
  return screen === 'home'
    ? <Home lessons={LESSONS} onStart={l => { setLesson(l); setScreen('lesson'); }} />
    : <Player lesson={lesson} onBack={() => setScreen('home')} />;
}

function Home({ lessons, onStart }) {
  return (
    <div style={{ background: S.bg, minHeight: '100vh', padding: '28px 20px 40px' }}>
      <div style={{ marginBottom: '32px' }}>
        <div style={{ color: '#c1272d', fontSize: '10px', letterSpacing: '4px', marginBottom: '10px', fontFamily: 'monospace' }}>日本語 · WORKPLACE</div>
        <div style={{ fontSize: '36px', fontWeight: '300', letterSpacing: '2px', color: S.text, lineHeight: 1, fontFamily: 'monospace' }}>NIHONGO<br /><span style={{ color: S.muted }}>STUDIO</span></div>
      </div>
      {['greetings', 'work'].map(cat => {
        const ls = lessons.filter(l => l.cat === cat);
        if (!ls.length) return null;
        const col = CAT[cat].color;
        return (
          <div key={cat} style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '10px', color: col, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'monospace' }}>{CAT[cat].label}</div>
            {ls.map(l => (
              <button key={l.id} onClick={() => onStart(l)} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                width: '100%', padding: '16px 18px', marginBottom: '8px',
                background: S.bg2, border: `1px solid ${S.bg3}`, borderRadius: '4px',
                cursor: 'pointer', textAlign: 'left', transition: 'border-color 0.15s'
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = col}
                onMouseLeave={e => e.currentTarget.style.borderColor = S.bg3}>
                <div>
                  <div style={{ fontSize: '14px', color: S.text, marginBottom: '4px', fontFamily: 'monospace' }}>{l.title}</div>
                  <div style={{ fontSize: '11px', color: S.muted, fontFamily: 'monospace' }}>{l.desc}</div>
                </div>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="9" height="11" viewBox="0 0 9 11"><polygon points="0,0 9,5.5 0,11" fill="white" /></svg>
                </div>
              </button>
            ))}
          </div>
        );
      })}
      <div style={{ fontSize: '10px', color: S.dim, fontFamily: 'monospace', marginTop: '8px' }}>PIMSLEUR-METHOD · TWO SPEAKERS · BACK-CHAIN · SPACED REPETITION</div>
    </div>
  );
}

function Player({ lesson, onBack }) {
  const col = CAT[lesson.cat].color;
  const queue = useRef(expand(lesson.script));
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [disp, setDisp] = useState({ romaji: '', en: 'Press play to begin', mode: 'idle', speaker: null });
  const [done, setDone] = useState(false);
  const [prefetching, setPrefetching] = useState(true);
  const [loaded, setLoaded] = useState(0);
  const [total, setTotal] = useState(0);
  const sourceRef = useRef(null);

  // Prefetch ALL unique TTS clips before enabling playback to prevent silent skips
  useEffect(() => {
    const seen = new Set();
    const clips = queue.current.filter(s => {
      if (!s.tts) return false;
      const key = `${s.voice}|${s.speakingRate}|${s.pitch}|${s.tts}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (!clips.length) { setPrefetching(false); return; }
    setTotal(clips.length);
    let done = 0;
    const BATCH = 10;
    async function run() {
      for (let i = 0; i < clips.length; i += BATCH) {
        const batch = clips.slice(i, i + BATCH);
        await Promise.all(batch.map(s =>
          fetchTTS(s.tts, s.voice, s.speakingRate, s.pitch)
            .catch(() => null)
            .then(() => { done++; setLoaded(c => c + 1); })
        ));
      }
      setPrefetching(false);
    }
    run();
  }, []);

  useEffect(() => {
    if (idx < queue.current.length) {
      const s = queue.current[idx];
      setDisp({ romaji: s.romaji || '', en: s.en || '', mode: s.mode || '', speaker: s.speaker || null });
    }
  }, [idx]);

  useEffect(() => {
    if (!playing) return;
    if (idx >= queue.current.length) {
      setPlaying(false); setDone(true);
      setDisp({ romaji: '', en: 'Lesson complete', mode: 'done', speaker: null });
      return;
    }
    const s = queue.current[idx];

    if (s.tts) {
      let active = true;
      (async () => {
        try {
          const base64 = await fetchTTS(s.tts, s.voice, s.speakingRate, s.pitch);
          if (!active) return;
          const ctx = getCtx();
          const audioBuf = await ctx.decodeAudioData(b64ToArrayBuffer(base64));
          if (!active) return;
          const src = ctx.createBufferSource();
          src.buffer = audioBuf;
          src.connect(ctx.destination);
          sourceRef.current = src;
          src.onended = () => { if (active) setIdx(i => i + 1); };
          src.start();
        } catch {
          if (active) setIdx(i => i + 1);
        }
      })();
      return () => {
        active = false;
        if (sourceRef.current) { try { sourceRef.current.stop(); } catch { /* already stopped */ } sourceRef.current = null; }
      };
    }

    if (s.wait != null) {
      const t = setTimeout(() => setIdx(i => i + 1), s.wait);
      return () => clearTimeout(t);
    }
  }, [playing, idx]);

  function stopAudio() {
    if (sourceRef.current) { try { sourceRef.current.stop(); } catch { /* already stopped */ } sourceRef.current = null; }
  }

  function togglePlay() {
    if (done) { setIdx(0); setDone(false); setDisp({ romaji: '', en: 'Press play to begin', mode: 'idle', speaker: null }); return; }
    if (playing) { stopAudio(); setPlaying(false); }
    else { getCtx(); setPlaying(true); } // getCtx() during click gesture unlocks AudioContext
  }

  const progress = queue.current.length > 0 ? Math.min(idx / queue.current.length, 1) : 0;
  const isSpeak = disp.mode === 'speak' && playing;
  const isNarrate = disp.mode === 'narrate';
  const isChain = disp.mode === 'chain';
  const speakerLabel = disp.speaker === 'A' ? 'Speaker A — male' : disp.speaker === 'B' ? 'Speaker B — female' : null;

  if (prefetching) {
    return (
      <div style={{ background: S.bg, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', padding: '40px 20px' }}>
        <div style={{ fontSize: '10px', color: col, letterSpacing: '3px', fontFamily: 'monospace' }}>LOADING AUDIO</div>
        <div style={{ width: '200px', height: '2px', background: S.bg3, borderRadius: '1px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: total ? `${(loaded / total) * 100}%` : '0%', background: col, transition: 'width 0.3s' }} />
        </div>
        <div style={{ fontSize: '10px', color: S.muted, fontFamily: 'monospace' }}>{loaded} / {total}</div>
      </div>
    );
  }

  return (
    <div style={{ background: S.bg, minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '20px 20px 40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
        <button onClick={() => { stopAudio(); onBack(); }} style={{ fontSize: '11px', color: S.muted, background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '2px', padding: '0', fontFamily: 'monospace' }}>← EXIT</button>
        <div style={{ flex: 1, height: '2px', background: S.bg3, borderRadius: '1px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress * 100}%`, background: col, transition: 'width 0.4s' }} />
        </div>
      </div>
      <div style={{ fontSize: '10px', color: col, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '4px', fontFamily: 'monospace' }}>{CAT[lesson.cat].label}</div>
      <div style={{ fontSize: '15px', color: S.text, fontFamily: 'monospace' }}>{lesson.title}</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', padding: '20px 0', minHeight: '360px' }}>
        {speakerLabel && !isNarrate && (
          <div style={{ fontSize: '10px', color: S.muted, letterSpacing: '2px', fontFamily: 'monospace' }}>{speakerLabel}</div>
        )}
        {isSpeak && (
          <div style={{ fontSize: '10px', color: col, letterSpacing: '4px', fontFamily: 'monospace' }}>— your turn —</div>
        )}
        {isNarrate ? (
          <div style={{ fontSize: '14px', color: S.mid, textAlign: 'center', lineHeight: 1.9, maxWidth: '320px', fontFamily: 'monospace', fontStyle: 'italic', minHeight: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{disp.en}</div>
        ) : (
          <div style={{ textAlign: 'center', minHeight: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%' }}>
            {disp.romaji && (
              <div style={{
                fontSize: 'clamp(16px,3.5vw,26px)',
                color: isSpeak ? col : isChain ? col + 'bb' : S.text,
                lineHeight: 1.5, letterSpacing: '2px', textAlign: 'center',
                fontFamily: 'monospace', padding: '0 12px',
              }}>{disp.romaji}</div>
            )}
            {disp.en && (
              <div style={{ fontSize: '13px', color: S.muted, textAlign: 'center', fontFamily: 'monospace', lineHeight: 1.5 }}>{disp.en}</div>
            )}
          </div>
        )}
        <button onClick={togglePlay} style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: done ? S.bg2 : playing ? 'transparent' : col,
          border: playing ? `2px solid ${col}` : 'none',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', marginTop: '20px', flexShrink: 0
        }}>
          {done
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={col} strokeWidth="2"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.31" /></svg>
            : playing
              ? <svg width="18" height="18" viewBox="0 0 24 24" fill={col}><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21" /></svg>
          }
        </button>
        <div style={{ fontSize: '11px', color: S.dim, fontFamily: 'monospace' }}>{done ? 'tap to restart' : playing ? 'tap to pause' : 'tap to play'}</div>
      </div>
    </div>
  );
}
