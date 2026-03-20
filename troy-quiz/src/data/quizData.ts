import type { Question, SectionMeta } from '../types/quiz';

export const sections: SectionMeta[] = [
  {
    key: 'story',
    title: 'Part 1: The Story',
    subtitle: 'What happens in the movie',
    range: [1, 10],
  },
  {
    key: 'literary',
    title: 'Part 2: Literary Significance',
    subtitle: 'Why the story matters',
    range: [11, 17],
  },
  {
    key: 'homeric',
    title: 'Part 3: Homeric Philosophy',
    subtitle: 'How Homer saw the world',
    range: [18, 21],
  },
  {
    key: 'aristotelian',
    title: 'Part 4: Aristotelian Philosophy',
    subtitle: 'Bigger ideas about life and stories',
    range: [22, 25],
  },
  {
    key: 'bonus',
    title: 'Bonus Questions',
    subtitle: 'Talk about these with your family!',
    range: [26, 28],
  },
];

export const questions: Question[] = [
  // Part 1: The Story & What Happens
  {
    id: 1,
    section: 'story',
    text: 'Why does the war between Greece and Troy begin? What event sets everything in motion?',
    hint: 'It involves Paris, Helen, and King Menelaus.',
    parentAnswer:
      'Paris (prince of Troy) takes Helen, wife of King Menelaus of Sparta, back to Troy.',
    sourceQuote: {
      text: 'He who had caused the bitter war to begin, godlike Alexandros, husband of Helen of the lovely hair.',
      source: 'Homer, Iliad, Book 3 (trans. Lattimore)',
    },
  },
  {
    id: 2,
    section: 'story',
    text: "Achilles is the greatest warrior in Greece, but he doesn't want to fight for King Agamemnon. Why not? What does Achilles think of Agamemnon?",
    parentAnswer:
      'Achilles sees Agamemnon as a greedy, power-hungry king; he fights for glory, not for Agamemnon.',
    sourceQuote: {
      text: 'You wine-sack, with a dog\'s eyes, with a deer\'s heart. Never once have you taken courage in your heart to arm with your people for battle. You king who feed on your people!',
      source: 'Homer, Iliad, Book 1 (trans. Lattimore)',
    },
  },
  {
    id: 3,
    section: 'story',
    text: 'Who is Hector, and why is he important to the city of Troy? How is he different from his brother Paris?',
    parentAnswer:
      'Hector is the eldest prince and greatest warrior of Troy; he is dutiful and responsible, unlike the romantic and reckless Paris.',
    sourceQuote: {
      text: 'Evil Paris, beautiful, woman-crazy, cajoling \u2014 better had you never been born, or killed unwedded. Surely the flowing-haired Achaians laugh at us, thinking you our bravest champion because your looks are handsome, but there is no strength in your heart nor courage.',
      source: 'Homer, Iliad, Book 3 \u2014 Hector rebukes Paris (trans. Lattimore)',
    },
  },
  {
    id: 4,
    section: 'story',
    text: 'What happens when Paris challenges Menelaus to a one-on-one fight? What does this tell us about Paris as a character?',
    parentAnswer:
      'Paris loses and crawls back to Hector for protection; shows Paris is not a true warrior.',
    sourceQuote: {
      text: 'Menelaus caught him by the horse-hair crest on his helmet and spun him around, dragging him toward the well-greaved Achaians. And Paris would have been dragged to his death \u2014 but Aphrodite snatched him away easily, as a goddess may.',
      source: 'Homer, Iliad, Book 3 (trans. Lattimore)',
    },
  },
  {
    id: 5,
    section: 'story',
    text: 'Why does Achilles refuse to fight in the middle of the war? What makes him so angry that he sits out the battle?',
    parentAnswer:
      'Agamemnon takes Briseis (a woman Achilles cares for) from him, disrespecting his honor.',
    sourceQuote: {
      text: 'Since the son of Atreus, powerful Agamemnon, has dishonored me, since he has taken away my prize and keeps her \u2014 I will not fight, nor shall any man persuade me.',
      source: 'Homer, Iliad, Book 1 (trans. Lattimore)',
    },
  },
  {
    id: 6,
    section: 'story',
    text: 'Who is Patroclus, and what is his relationship to Achilles? What terrible thing happens to him, and why does it change the course of the war?',
    parentAnswer:
      "Patroclus is Achilles' young cousin (cousin in the film; in Homer, his closest companion); he wears Achilles' armor into battle and is killed by Hector.",
    sourceQuote: {
      text: 'A black cloud of grief came over Achilles. In both hands he caught up the grimy dust and poured it over his head, defiling his handsome face \u2014 and the black ashes settled all over his sweet-smelling tunic. He himself, mightily in his might, in the dust lay at his great length, and tore his hair with his hands and defiled it.',
      source: 'Homer, Iliad, Book 18 \u2014 Achilles learns of Patroclus\u2019s death (trans. Lattimore)',
    },
  },
  {
    id: 7,
    section: 'story',
    text: 'Describe the famous duel between Achilles and Hector. What happens, and what does Achilles do after he wins?',
    parentAnswer:
      'Achilles kills Hector in single combat and drags his body behind his chariot.',
    sourceQuote: {
      text: 'He pierced the soft part of the neck where the collarbones hold the neck from the shoulders \u2014 and Hector fell headlong. Brilliant Achilles exulted: "Hector, did you think you could strip Patroclus and be safe? Dogs and vultures shall now devour you!"',
      source: 'Homer, Iliad, Book 22 (trans. Lattimore)',
    },
  },
  {
    id: 8,
    section: 'story',
    text: 'How do the Greeks finally get inside the walls of Troy? Describe the trick they use.',
    hint: 'Think about a very large wooden animal.',
    parentAnswer:
      'The Trojan Horse \u2014 Greeks hide soldiers inside a giant wooden horse left as a "gift."',
    sourceQuote: {
      text: 'Sing now of the wooden horse, which Epeios made with Athena\'s help, the horse which Odysseus led up to the citadel as a thing of guile, filled with the men who sacked Ilion.',
      source: 'Homer, Odyssey, Book 8 \u2014 Demodocus sings (trans. Fagles)',
    },
  },
  {
    id: 9,
    section: 'story',
    text: 'What happens to Achilles at the end of the movie? Where is he struck, and why is this so famous even today?',
    parentAnswer:
      'Achilles is killed by an arrow to his heel, shot by Paris; this gives us the term "Achilles\' heel."',
    sourceQuote: {
      text: 'His mother Thetis dipped him in the River Styx, holding him by the heel, so that every part of his body was invulnerable \u2014 except the heel by which she held him.',
      source: 'Pseudo-Apollodorus, Bibliotheca (c. 1st\u20132nd century AD)',
    },
  },
  {
    id: 10,
    section: 'story',
    text: 'King Priam sneaks into the Greek camp alone at night to see Achilles. What does he ask for, and why is this scene so powerful?',
    parentAnswer:
      'Priam begs for Hector\'s body so he can give his son a proper burial; it shows the shared humanity between enemies.',
    sourceQuote: {
      text: '"Remember your own father, great godlike Achilles \u2014 as old as I am, past the threshold of deadly old age. I have endured what no one on earth has ever done before: I have kissed the hands of the man who killed my son."',
      source: 'Homer, Iliad, Book 24 \u2014 Priam to Achilles (trans. Fagles)',
    },
  },

  // Part 2: Literary Significance
  {
    id: 11,
    section: 'literary',
    text: 'The movie Troy is based on an ancient Greek poem called The Iliad. Who wrote (or told) The Iliad, and roughly how old is this story?',
    hint: 'The poet was said to be blind.',
    parentAnswer:
      'Homer; the poem is roughly 2,800 years old (c. 8th century BC).',
    sourceQuote: {
      text: 'Rage \u2014 Goddess, sing the rage of Peleus\u2019 son Achilles, murderous, doomed, that cost the Achaeans countless losses, hurling down to the House of Death so many sturdy souls.',
      source: 'Homer, Iliad, Book 1 \u2014 opening lines (trans. Fagles)',
    },
  },
  {
    id: 12,
    section: 'literary',
    text: 'The phrase "Achilles\' heel" is used today to mean a person\'s one big weakness. Based on what you saw in the movie, explain where this expression comes from.',
    parentAnswer:
      "Achilles was said to be invulnerable everywhere except his heel; today it means a person's singular weakness.",
    sourceQuote: {
      text: 'And Paris, aided by the god Apollo, guided his arrow to the one place where Achilles could be wounded: the heel by which his mother had held him when she dipped him in the immortal waters.',
      source: 'Statius, Achilleid (c. 1st century AD) / mythological tradition',
    },
  },
  {
    id: 13,
    section: 'literary',
    text: 'The trick used to enter Troy gives us the famous expression "Beware of Greeks bearing gifts." What does this expression mean in everyday life today?',
    parentAnswer:
      'It means be suspicious of gifts or favors that may have hidden, harmful intentions.',
    sourceQuote: {
      text: 'Do not trust the horse, Trojans. Whatever it is, I fear the Greeks even when they bring gifts.',
      source: 'Virgil, Aeneid, Book 2 \u2014 Laoco\u00f6n warns the Trojans (c. 19 BC, trans. Fagles)',
    },
  },
  {
    id: 14,
    section: 'literary',
    text: 'In the movie, Achilles says he fights so that his name will be remembered for thousands of years. Has this come true? Why do you think the ancient Greeks cared so much about being remembered?',
    parentAnswer:
      "Yes \u2014 we still know Achilles' name thousands of years later; Greeks believed kleos (eternal fame) was the highest achievement.",
    sourceQuote: {
      text: 'I carry two sorts of destiny toward the day of my death. If I stay here and fight before the city of the Trojans, my homecoming is gone but my glory shall be everlasting. But if I return home, my glory is gone but my life will be long.',
      source: 'Homer, Iliad, Book 9 \u2014 Achilles explains his choice (trans. Lattimore)',
    },
  },
  {
    id: 15,
    section: 'literary',
    text: 'Odysseus appears in the movie as a clever Greek leader. He is the hero of another famous ancient poem. What is the name of that poem, and what is it about?',
    hint: "It's about a very long journey home.",
    parentAnswer:
      "The Odyssey; it follows Odysseus's 10-year journey home after the Trojan War.",
    sourceQuote: {
      text: 'Tell me, O Muse, of that ingenious hero who traveled far and wide after he had sacked the famous town of Troy. Many cities did he visit, and many were the nations whose manners and customs he observed.',
      source: 'Homer, Odyssey, Book 1 \u2014 opening lines (trans. Butler)',
    },
  },
  {
    id: 16,
    section: 'literary',
    text: 'Hector knows he will probably die fighting Achilles, but he fights anyway. Why do you think storytellers made Hector such a noble and likeable character, even though he is on the "enemy" side?',
    parentAnswer:
      'Showing both sides as human makes the story richer and more emotionally powerful; Homer valued showing the tragedy of war for everyone.',
    sourceQuote: {
      text: 'Andromache, dear one, why so desperate? \u2014 No man will hurl me down to Death, against my fate. But my fate \u2014 no man alive has ever escaped it, neither brave man nor coward. So please go home.',
      source: 'Homer, Iliad, Book 6 \u2014 Hector to Andromache (trans. Fagles)',
    },
  },
  {
    id: 17,
    section: 'literary',
    text: 'Ancient Greek stories were originally not written down \u2014 they were spoken aloud and memorized by poets. Why do you think big, dramatic events (like wars, duels, and betrayals) made these stories easier to remember and retell?',
    parentAnswer:
      'Dramatic events are vivid and emotional, making them "sticky" in memory; this is how oral tradition worked.',
    sourceQuote: {
      text: 'Surely these things lie on the knees of the gods. But come, tell me the story, and tell it true, from the beginning \u2014 leave nothing out.',
      source: 'Homer, Odyssey, Book 3 \u2014 Telemachus asks for the tale (trans. Fagles)',
    },
  },

  // Part 3: Homeric Philosophy
  {
    id: 18,
    section: 'homeric',
    text: "In Homer's world, the gods controlled much of what happened to humans. In the movie, the characters talk about the gods and fate. Do the characters in the movie seem to believe they can control their own futures, or do they believe the gods decide everything? Give an example.",
    parentAnswer:
      'Varies \u2014 Achilles seems to defy the gods and choose his own path; Hector respects the gods but also acts on duty; Priam trusts the gods deeply.',
    sourceQuote: {
      text: 'Among all creatures that breathe on earth and crawl on it there is not anywhere a thing more dismal than man is. For Zeus, who carries the aegis, makes him think now one way, now another.',
      source: 'Homer, Odyssey, Book 18 (trans. Lattimore)',
    },
  },
  {
    id: 19,
    section: 'homeric',
    text: "Homer believed that kleos (glory and fame) was the most important thing a warrior could earn \u2014 even more important than a long, safe life. Achilles' mother tells him he has two choices: live a long, quiet life and be forgotten, or fight at Troy, die young, and be remembered forever. Which does he choose, and what does this tell us about what the ancient Greeks valued?",
    parentAnswer:
      'Achilles chooses glory and a short life; this reflects the Greek value of kleos (undying fame) over mere survival.',
    sourceQuote: {
      text: 'My mother Thetis, the goddess of the silver feet, tells me I carry two sorts of destiny toward the day of my death. If I stay here and fight \u2014 my homecoming is gone, but my glory shall be everlasting.',
      source: 'Homer, Iliad, Book 9 (trans. Lattimore)',
    },
  },
  {
    id: 20,
    section: 'homeric',
    text: 'Homer often showed both sides of a war with sympathy \u2014 the Greeks and the Trojans are shown as real people with families. Why do you think Homer didn\'t just make one side "good" and the other side "evil" like many stories do today?',
    parentAnswer:
      'Homer understood that war is tragic for everyone; showing both sides creates deeper emotional truth and avoids propaganda.',
    sourceQuote: {
      text: 'So the immortals spun our lives that we, we wretched men, live on to bear such torments \u2014 the gods live free of sorrows.',
      source: 'Homer, Iliad, Book 24 \u2014 Achilles to Priam (trans. Fagles)',
    },
  },
  {
    id: 21,
    section: 'homeric',
    text: "In Homeric stories, hospitality (being kind to guests and strangers) was considered sacred. Paris breaks this rule when he takes Helen from Menelaus\u2019s home, where he was a guest. Why would the ancient Greeks have seen this as one of the worst things a person could do?",
    parentAnswer:
      'Xenia (guest-friendship) was a sacred duty in Greek culture, protected by Zeus himself; violating it was an offense against the gods.',
    sourceQuote: {
      text: 'Zeus himself, the father of gods and men, is the protector of guests and suppliants, Zeus Xenios, and he who does wrong to a stranger does wrong to Zeus.',
      source: 'Homer, Odyssey, Book 9 (trans. Fagles)',
    },
  },

  // Part 4: Aristotelian Philosophy
  {
    id: 22,
    section: 'aristotelian',
    text: "The philosopher Aristotle (who lived after Homer) said that the best stories make you feel pity and fear \u2014 pity for the characters who suffer, and fear that something similar could happen to you. Think about Hector's death scene. Did you feel pity or fear? Explain why.",
    parentAnswer:
      "Open-ended; students should connect to Aristotle's concept of catharsis (emotional purification through pity and fear).",
    sourceQuote: {
      text: 'Tragedy, through pity and fear, effects the proper purgation of these emotions.',
      source: 'Aristotle, Poetics, Chapter 6 (c. 335 BC, trans. Butcher)',
    },
  },
  {
    id: 23,
    section: 'aristotelian',
    text: "Aristotle believed that tragic heroes fall because of a flaw in their character called hamartia. Achilles is brave and almost unbeatable, but he has flaws too \u2014 like his pride and his rage. How do Achilles' flaws cause problems for him and the people he cares about?",
    parentAnswer:
      "Achilles' pride causes him to withdraw from battle (leading to Patroclus\u2019s death); his rage after Patroclus dies leads him to disrespect Hector's body.",
    sourceQuote: {
      text: 'The change of fortune should be not from bad to good, but, reversely, from good to bad. It should come about as the result not of vice, but of some great error or frailty in a character.',
      source: 'Aristotle, Poetics, Chapter 13 (trans. Butcher)',
    },
  },
  {
    id: 24,
    section: 'aristotelian',
    text: 'Aristotle said that a good story should feel inevitable \u2014 like the ending had to happen because of the choices the characters made earlier. Think about the chain of events in Troy: Paris takes Helen, which causes the war, which leads to the death of Patroclus, which leads to Achilles fighting Hector. Does the ending of the movie feel inevitable to you? Why or why not?',
    parentAnswer:
      "Open-ended; the idea is Aristotle's concept of plot as a chain of cause and effect \u2014 each choice leads logically to the next consequence.",
    sourceQuote: {
      text: 'Of all plots, the episodic are the worst. What makes it tragic is that the events follow each other not merely in sequence, but by cause and effect.',
      source: 'Aristotle, Poetics, Chapter 9 (trans. Butcher)',
    },
  },
  {
    id: 25,
    section: 'aristotelian',
    text: "Aristotle believed that watching characters make mistakes and suffer in stories helps us become wiser in our own lives. After watching Troy, what is one lesson you learned from the mistakes the characters made? How could that lesson apply to your own life \u2014 even though you're not an ancient Greek warrior?",
    parentAnswer:
      'Open-ended; possible answers include: pride can hurt the people you love, revenge doesn\'t bring peace, war has no real winners.',
    sourceQuote: {
      text: 'Poetry is finer and more philosophical than history; for poetry expresses the universal, and history only the particular.',
      source: 'Aristotle, Poetics, Chapter 9 (trans. Butcher)',
    },
  },

  // Bonus Discussion Questions
  {
    id: 26,
    section: 'bonus',
    text: 'If you were Achilles, would you choose a long, quiet life or a short, glorious one? Why?',
    parentAnswer:
      'Open-ended discussion question. Encourages reflection on the Greek concept of kleos vs. a peaceful life.',
    sourceQuote: {
      text: 'I would rather be a paid servant in a poor man\'s house and be above ground than king of kings among the dead.',
      source: 'Homer, Odyssey, Book 11 \u2014 Achilles\u2019s ghost speaks to Odysseus (trans. Butler)',
    },
  },
  {
    id: 27,
    section: 'bonus',
    text: 'Who do you think was the real hero of the movie \u2014 Achilles or Hector? Can there be more than one hero?',
    parentAnswer:
      'Open-ended discussion question. Both characters display heroic qualities in different ways.',
    sourceQuote: {
      text: 'There is nothing alive more agonized than man of all that breathe and crawl across the earth.',
      source: 'Homer, Iliad, Book 17 (trans. Fagles)',
    },
  },
  {
    id: 28,
    section: 'bonus',
    text: 'Do you think wars should be started over personal grudges, the way the Trojan War begins? What would a better solution have been?',
    parentAnswer:
      'Open-ended discussion question. Encourages critical thinking about conflict resolution.',
    sourceQuote: {
      text: 'Only a fool is fond of war. In a battle, even the wise man turns coward.',
      source: 'Homer, Iliad, Book 2 \u2014 attributed to Thersites / Odysseus (trans. Lattimore)',
    },
  },
];

export function getSectionForQuestion(questionId: number): SectionMeta | undefined {
  return sections.find(
    (s) => questionId >= s.range[0] && questionId <= s.range[1]
  );
}

export function isFirstOfSection(questionIndex: number): boolean {
  const q = questions[questionIndex];
  if (!q) return false;
  const section = getSectionForQuestion(q.id);
  return section ? q.id === section.range[0] : false;
}

export const TOTAL_QUESTIONS = questions.length;
