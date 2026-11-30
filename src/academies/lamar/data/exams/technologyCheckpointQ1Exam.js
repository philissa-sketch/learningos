// ---------------------------------------------------------------------------
// Technology & CS Q1 2026-2027 CHECKPOINT Exam — Computer Literacy
//
// WHY THIS EXISTS (Nov 30, 2026)
// Technology Q1 carries 22 lessons. Every other quarter in this build carries
// 8 to 10. Its first exam therefore sat at item 23 of 43, so the first
// checkpoint in the course was more than halfway through it. On Nov 27 he had
// completed 7 Technology lessons at roughly 0.45 a week: 15 lessons, about 33
// weeks, from a single graded checkpoint. He would have finished the school
// year having sat no Technology exam at all.
//
// Aerospace and Social Studies both run ten lessons then an exam. This puts
// Technology on the same rhythm by adding a checkpoint after lesson 10,
// moving his next Technology checkpoint from 15 lessons away to 3.
//
// ITEMS ARE COPIED, NOT MOVED.
// The parent's assessment framework says a quarterly exam is CUMULATIVE over
// its quarter, and technologyQ1Exam.js says the same in its own header. Moving
// these 15 items out would have left the Q1 exam testing only lessons 11-22.
// So technologyQ1Exam is UNCHANGED at 32 items, and these 15 are duplicates of
// the ones there that test only lessons 1-10. The repeat is deliberate: her
// framework asks for spaced retrieval - revisiting concepts weeks later rather
// than only at the final exam - and this is exactly that.
//
// WEIGHT: 'coversLessons', not the quarter.
// An exam's weight is normally the number of ordinary lessons sat in its
// quarter (Aug 23, 2026 decision - an exam weighs what the quarter weighs).
// Applied here that would have made this checkpoint count 22, the same as the
// cumulative exam, and two exams would have been two thirds of the Technology
// Q1 grade. 'coversLessons' narrows it to the 10 lessons this actually tests,
// so it lands near 19% with the quarterly exam at 41%. The rule is the same
// rule, not a new one: an assessment counts for as much as the material it
// covers. Quarterly exams carry no coversLessons and are untouched.
//
// Format: 15 items, same shape as every other exam in this folder.
// ---------------------------------------------------------------------------

export const technologyCheckpointQ1Exam = {
  id: 'exam-technology-q1-checkpoint-2026-2027',
  subject: 'technology',
  tier: 1,
  quarter: 'Q1 2026-2027',
  title: 'Checkpoint Exam — Computer Literacy (Q1)',
  theme: 'Mid-quarter checkpoint covering Typing I & II, Digital Citizenship I & II, Google Workspace I & II, Microsoft Office I & II, and Internet Research I & II',
  isQuarterlyExam: true,
  coversLessons: [
      "tech7-typing",
      "tech7-typing-2",
      "tech7-digital-citizenship",
      "tech7-digital-citizenship-2",
      "tech7-google-workspace",
      "tech7-google-workspace-2",
      "tech7-microsoft-office",
      "tech7-microsoft-office-2",
      "tech7-internet-research",
      "tech7-internet-research-2"
  ],
  unlocksAfter: [
      "tech7-typing",
      "tech7-typing-2",
      "tech7-digital-citizenship",
      "tech7-digital-citizenship-2",
      "tech7-google-workspace",
      "tech7-google-workspace-2",
      "tech7-microsoft-office",
      "tech7-microsoft-office-2",
      "tech7-internet-research",
      "tech7-internet-research-2"
  ],
  questions: [
      {
          "id": "q1",
          "type": "choice",
          "prompt": "What is the row of keys called where fingers rest between keystrokes on a QWERTY keyboard?",
          "choices": [
              "The home row",
              "The number row",
              "The function row",
              "The space row"
          ],
          "answer": 0,
          "explanation": "The home row is where fingers rest and return to between keystrokes.",
          "choiceFeedback": [
              null,
              "The number row sits above the letters, not the resting row.",
              "The function row is at the top, unused for resting.",
              "There is no \"space row\" — the term is home row."
          ],
          "xp": 10
      },
      {
          "id": "q2",
          "type": "choice",
          "prompt": "What is a \"digital footprint\"?",
          "choices": [
              "The ongoing trail of data a person leaves through their online activity",
              "A password used to secure an account",
              "A type of computer virus",
              "The physical size of a computer"
          ],
          "answer": 0,
          "explanation": "A digital footprint is the record of a person's online activity.",
          "choiceFeedback": [
              null,
              "That describes a password, not a footprint.",
              "A digital footprint is not malware.",
              "It is about data, not physical size."
          ],
          "xp": 10
      },
      {
          "id": "q3",
          "type": "choice",
          "prompt": "Which Google Workspace app is used for creating documents, similar to Microsoft Word?",
          "choices": [
              "Google Docs",
              "Google Sheets",
              "Google Slides",
              "Google Forms"
          ],
          "answer": 0,
          "explanation": "Google Docs is the word-processing app in Google Workspace.",
          "choiceFeedback": [
              null,
              "Sheets is for spreadsheets.",
              "Slides is for presentations.",
              "Forms is for surveys/quizzes."
          ],
          "xp": 10
      },
      {
          "id": "q4",
          "type": "choice",
          "prompt": "In Microsoft Excel, what symbol must a formula begin with?",
          "choices": [
              "An equals sign (=)",
              "A dollar sign ($)",
              "A percent sign (%)",
              "An asterisk (*)"
          ],
          "answer": 0,
          "explanation": "Excel formulas begin with an equals sign to calculate rather than display text.",
          "choiceFeedback": [
              null,
              "$ locks a reference, it does not start a formula.",
              "% formats a number as percent.",
              "* means multiplication inside a formula, but = must come first."
          ],
          "xp": 10
      },
      {
          "id": "q5",
          "type": "choice",
          "prompt": "Which type of website domain often indicates a government or educational source?",
          "choices": [
              ".gov or .edu",
              ".com always",
              ".biz always",
              "Any domain works equally"
          ],
          "answer": 0,
          "explanation": ".gov and .edu domains are restricted to government and educational institutions.",
          "choiceFeedback": [
              null,
              ".com is open to nearly anyone.",
              ".biz is a general business domain.",
              ".gov and .edu specifically ARE restricted."
          ],
          "xp": 10
      },
      {
          "id": "q17",
          "type": "choice",
          "prompt": "What term describes behaving responsibly, safely, and respectfully while using technology and the internet?",
          "choices": [
              "Digital citizenship",
              "Digital footprint",
              "Digital literacy only",
              "Digital divide"
          ],
          "answer": 0,
          "explanation": "Digital citizenship describes responsible, safe, and respectful use of technology.",
          "choiceFeedback": [
              null,
              "A footprint is the trail of data, not the behavior itself.",
              "Literacy is about skills; citizenship is broader.",
              "The digital divide is about unequal access."
          ],
          "xp": 10
      },
      {
          "id": "q18",
          "type": "choice",
          "prompt": "Why is proper posture and correct search technique both examples of good technology habits taught this quarter?",
          "choices": [
              "Both reduce real risks (physical strain, wasted time) through better technique",
              "Neither has any real-world benefit",
              "They are unrelated to any real skill",
              "Only one of the two is a real skill"
          ],
          "answer": 0,
          "explanation": "Good posture reduces physical strain risk; good keyword search technique reduces wasted research time — both are real, practiced skills.",
          "choiceFeedback": [
              null,
              "Both have real, documented benefits.",
              "Both are real, practiced technology skills.",
              "Both are real skills taught this quarter."
          ],
          "xp": 10
      },
      {
          "id": "q24",
          "type": "choice",
          "prompt": "Touch typing means typing without looking at the ___.",
          "choices": [
              "Keyboard",
              "Screen",
              "Mouse",
              "Document"
          ],
          "answer": 0,
          "explanation": "Touch typing relies on muscle memory rather than looking at the keys.",
          "choiceFeedback": [
              null,
              "Typists should look at the screen to check their work.",
              "Unrelated to the mouse.",
              "Looking at the document/screen is normal."
          ],
          "xp": 10
      },
      {
          "id": "q25",
          "type": "choice",
          "prompt": "Why is proper posture recommended while typing for long periods?",
          "choices": [
              "It reduces strain and risk of repetitive stress injuries",
              "Posture has no effect on typing health",
              "Slouching always improves typing speed",
              "Posture only matters for handwriting"
          ],
          "answer": 0,
          "explanation": "Good posture reduces strain and the risk of repetitive stress injuries.",
          "choiceFeedback": [
              null,
              "Posture directly affects strain and injury risk.",
              "Slouching is unconnected to speed.",
              "Posture matters significantly for typing too."
          ],
          "xp": 10
      },
      {
          "id": "q26",
          "type": "choice",
          "prompt": "Why do typing experts often recommend prioritizing accuracy over raw speed when first learning to type?",
          "choices": [
              "Building accurate habits first makes it easier to increase speed safely later",
              "Speed always matters more than accuracy in every situation",
              "Accuracy has no long-term benefit",
              "Learning speed first is always better"
          ],
          "answer": 0,
          "explanation": "Accurate habits built early make it easier to safely increase speed later.",
          "choiceFeedback": [
              null,
              "This is backwards from typical expert guidance.",
              "Accuracy has a real documented long-term benefit.",
              "Contradicts the typical expert guidance."
          ],
          "xp": 10
      },
      {
          "id": "q27",
          "type": "choice",
          "prompt": "What is a \"privacy setting,\" commonly found on social media and other online platforms?",
          "choices": [
              "A control that lets users limit who can see their posts, information, or activity",
              "A setting that has no effect on who sees your content",
              "A feature that only exists on gaming platforms",
              "A tool that deletes your account permanently"
          ],
          "answer": 0,
          "explanation": "Privacy settings let users control who can see their posts, information, or activity.",
          "choiceFeedback": [
              null,
              "Privacy settings have a real, direct effect.",
              "Common across many platform types.",
              "Not the same as account deletion."
          ],
          "xp": 10
      },
      {
          "id": "q28",
          "type": "choice",
          "prompt": "What is a \"data breach,\" and why does it matter for personal privacy?",
          "choices": [
              "An incident where hackers steal user information from a company's systems, potentially exposing personal data",
              "A type of privacy setting that protects user data",
              "A normal, harmless part of using any online platform",
              "Something that only affects the company, never its users"
          ],
          "answer": 0,
          "explanation": "A data breach can expose personal information stored by a company.",
          "choiceFeedback": [
              null,
              "This describes the opposite — theft, not protection.",
              "A serious security incident, not harmless.",
              "Directly affects users whose data was exposed."
          ],
          "xp": 10
      },
      {
          "id": "q29",
          "type": "choice",
          "prompt": "What feature of Google Docs allows multiple people to edit the same document at the same time?",
          "choices": [
              "Real-time collaborative editing",
              "A feature that only allows one editor ever",
              "A feature exclusive to Microsoft Word",
              "A read-only viewing mode with no editing"
          ],
          "answer": 0,
          "explanation": "Real-time collaborative editing lets multiple people edit a Google Doc simultaneously.",
          "choiceFeedback": [
              null,
              "The opposite of real-time collaboration.",
              "This is a Google Docs feature.",
              "Real collaboration allows actual editing."
          ],
          "xp": 10
      },
      {
          "id": "q30",
          "type": "choice",
          "prompt": "What does the SUM function do, as in =SUM(A1:A10)?",
          "choices": [
              "Adds together all the values in the specified range of cells",
              "Multiplies all values in the range",
              "Deletes all values in the range",
              "Counts the number of cells only, ignoring their values"
          ],
          "answer": 0,
          "explanation": "The SUM function adds together all values in the specified cell range.",
          "choiceFeedback": [
              null,
              "SUM means addition, not multiplication.",
              "SUM calculates; it does not delete.",
              "SUM adds values; COUNT would count cells."
          ],
          "xp": 10
      },
      {
          "id": "q31",
          "type": "choice",
          "prompt": "What is \"lateral reading,\" a fact-checking technique?",
          "choices": [
              "Verifying a source's credibility by checking what other reliable sources say about it, in a new tab",
              "Reading a webpage from left to right only",
              "A technique with no practical research use",
              "Reading only the headlines of an article"
          ],
          "answer": 0,
          "explanation": "Lateral reading verifies a source by checking what other reliable sources say about it.",
          "choiceFeedback": [
              null,
              "\"Lateral\" refers to checking other tabs/sources, not reading direction.",
              "Lateral reading is a genuinely useful technique.",
              "Lateral reading involves checking outside sources, not just headlines."
          ],
          "xp": 10
      }
  ]
};
